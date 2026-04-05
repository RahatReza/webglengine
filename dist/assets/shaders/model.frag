#version 300 es
precision highp float;

out vec4 fragColor;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse; // Now receiving Raw Radians (Yaw, Pitch)
uniform float u_progress;
uniform vec4 u_uiBoxes[4];

#define MAX_STEPS 85
#define SURF_DIST 0.002
#define MAX_DIST 50.0

// --- VR ENGINE MATH ---
mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
}

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
    float f = 0.0, amp = 0.5;
    for(int i = 0; i < 5; i++) {
        f += amp * noise(p);
        p *= 2.2; p *= rot(0.7);
        amp *= 0.5;
    }
    return f;
}

// --- LIGHTING: 4D CAUSTICS ---
float caustics(vec2 p) {
    float t = u_time * 0.8;
    vec2 p1 = p * 1.5;
    for(int i=0; i<3; i++) {
        p1 = p1.yx * rot(t * 0.1) + p1 * 1.1;
        p += sin(p1 + t);
    }
    return length(p) * 0.12;
}

// --- SDF RIVERBED & STONES ---
float map(vec3 p) {
    float d = p.y + 0.6 + noise(p.xz * 0.4) * 0.2;
    vec2 grid = floor(p.xz * 1.5);
    vec2 local = fract(p.xz * 1.5) - 0.5;
    float h = hash(grid);
    if(h > 0.35) {
        vec3 stoneP = vec3(local.x * 0.7, -0.55 + h * 0.1, local.y * 0.7);
        stoneP.y *= 1.4;
        float stone = length(stoneP) - (0.15 + h * 0.2);
        float k = 0.2;
        float h_mix = clamp(0.5 + 0.5 * (d - stone) / k, 0.0, 1.0);
        d = mix(d, stone, h_mix) - k * h_mix * (1.0 - h_mix);
    }
    return d;
}

// --- ATMOSPHERE: 360 SPHERICAL CANOPY ---
vec3 getEnvironment(vec3 rd) {
    // Light Source (The Sun)
    vec3 sunPos = normalize(vec3(0.5, 0.6, 0.7));
    float sunDot = max(dot(rd, sunPos), 0.0);
    
    // Forest Palette
    vec3 darkForest = vec3(0.01, 0.04, 0.02);
    vec3 midGreen = vec3(0.1, 0.2, 0.06);
    vec3 lightLeaf = vec3(0.4, 0.5, 0.1);
    vec3 skyBlue = vec3(0.6, 0.85, 0.95);
    
    // Foliage Mapping on a Sphere (prevents stretching when looking 360)
    float foliage = fbm(rd.xy * 10.0 + fbm(rd.xz * 6.0 + u_time * 0.1));
    float leaves = smoothstep(0.3, 0.7, foliage);
    
    vec3 col = mix(darkForest, midGreen, leaves);
    col = mix(col, lightLeaf, leaves * leaves);
    
    // Sun rays and sky transparency
    float skyMask = smoothstep(0.7, 0.95, foliage + rd.y * 0.3);
    col = mix(col, skyBlue, skyMask);
    
    // God Rays / Volumetric Flare
    col += vec3(1.0, 0.9, 0.7) * pow(sunDot, 12.0) * skyMask * 2.5;
    
    return col * smoothstep(-0.3, 0.4, rd.y); // Fade out at deep horizon
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
    
    // --- VR CAMERA LOGISTICS ---
    // ro = ray origin (moves along u_progress down the river)
    vec3 ro = vec3(0.0, 0.2, u_progress * 25.0 - u_time * 0.2);
    
    // rd = ray direction (Injected with Raw Radians from Epoch IV Gimbal)
    vec3 rd = normalize(vec3(uv.x, uv.y - 0.1, 1.2));
    
    // Apply Yaw (Left/Right)
    rd.xz *= rot(u_mouse.x);
    // Apply Pitch (Up/Down)
    rd.yz *= rot(u_mouse.y);

    vec3 col = vec3(0.0);
    
    // Ray Intersect Water Plane
    float tW = -(ro.y - (sin(ro.x*2.0+u_time)*0.01)) / rd.y;
    
    if(tW > 0.0 && tW < MAX_DIST) {
        vec3 pW = ro + rd * tW;
        
        // Detailed Water Ripples
        float ripples = sin(pW.x * 2.0 + u_time) * 0.015 + fbm(pW.xz * 5.0 - u_time) * 0.01;
        vec3 nW = normalize(vec3(ripples, 0.5, ripples)); // Simplified normal for 360 speed
        
        // 1. REFLECTION
        vec3 reflCol = getEnvironment(reflect(rd, nW));
        
        // 2. REFRACTION
        vec3 refrDir = refract(rd, nW, 0.85);
        float d = 0.0; vec3 p;
        for(int i = 0; i < 35; i++) {
            p = pW + refrDir * d;
            float dist = map(p);
            if(dist < SURF_DIST || d > 4.0) break;
            d += dist;
        }
        
        // Coloring Bed & Rocks
        vec3 bedCol = mix(vec3(0.1, 0.08, 0.06), vec3(0.2, 0.18, 0.15), fbm(p.xz * 12.0));
        float cau = caustics(p.xz + u_time * 0.1);
        float sunPatch = smoothstep(0.4, 0.8, fbm(p.xz * 3.0 - u_time * 0.1));
        bedCol += vec3(0.9, 0.85, 0.6) * cau * sunPatch * 0.8;
        
        // Water Tint (Beer's Law)
        vec3 waterColor = vec3(0.1, 0.45, 0.38);
        vec3 refrCol = mix(bedCol, waterColor, clamp(d * 0.7, 0.0, 1.0));
        
        // Fresnel
        float fresnel = pow(1.0 - max(dot(nW, -rd), 0.0), 5.0);
        col = mix(refrCol, reflCol, mix(0.02, 1.0, fresnel));
        
        // Sun Glisten on ripples
        vec3 sunD = normalize(vec3(0.5, 0.6, 0.7));
        col += vec3(1.0, 0.98, 0.8) * pow(max(dot(reflect(sunD, nW), -rd), 0.0), 256.0) * sunPatch;
        
        // Atmospheric Fog
        col = mix(col, vec3(0.01, 0.04, 0.02), smoothstep(12.0, MAX_DIST, tW));
    } else {
        col = getEnvironment(rd);
        col = mix(col, vec3(0.01, 0.04, 0.02), smoothstep(0.1, -0.1, rd.y));
    }

    // Pass 3: Post Processing
    col = smoothstep(-0.02, 1.02, col);
    col *= 1.0 - dot(uv, uv) * 0.45;
    fragColor = vec4(pow(col, vec3(1.0/2.2)), 1.0);
}