#version 300 es
precision highp float;

out vec4 fragColor;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_progress;
uniform vec4 u_uiBoxes[4];

#define MAX_STEPS 90
#define SURF_DIST 0.005
#define MAX_DIST 80.0

mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
}

float getUIDistance(vec2 coord) {
    float minDist = 9999.0;
    for(int i = 0; i < 4; i++) {
        vec4 b = u_uiBoxes[i];
        if(b.z > 0.0) { 
            vec2 center = b.xy + b.zw * 0.5;
            vec2 extents = b.zw * 0.5;
            vec2 d = abs(coord - center) - extents;
            float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
            minDist = min(minDist, dist);
        }
    }
    return minDist;
}

float sdBox(vec3 p, vec3 b) {
    vec3 q = abs(p) - b;
    return length(max(q,0.0)) + min(max(q.x,max(q.y,q.z)),0.0);
}

vec2 map(vec3 p) {
    vec2 res = vec2(p.y + 1.5, 1.0); // Floor

    float ceiling = -(p.y - 3.5);
    if (ceiling < res.x) res = vec2(ceiling, 1.0);

    vec3 q = p;
    // Infinite repeat along Z axis
    q.z = mod(q.z, 12.0) - 6.0;

    float stripLight = sdBox(q - vec3(0.0, 3.45, 0.0), vec3(0.1, 0.1, 6.0));
    if (stripLight < res.x) res = vec2(stripLight, 5.0);

    vec3 pillarPos = q;
    pillarPos.x = abs(pillarPos.x) - 5.0;
    float pillars = sdBox(pillarPos, vec3(0.2, 5.0, 0.3));
    if (pillars < res.x) res = vec2(pillars, 3.0);

    vec3 glassPos = q;
    glassPos.x = abs(glassPos.x) - 4.9;
    float glass = sdBox(glassPos, vec3(0.02, 5.0, 5.8));
    if (glass < res.x) res = vec2(glass, 2.0);

    vec3 artPos = q;
    float artSphere = length(artPos - vec3(0.0, -0.2, 0.0)) - 1.2;
    float artCut = sdBox(artPos - vec3(0.0, 0.5, 0.0), vec3(2.0, 0.1, 2.0));
    float artFinal = max(artSphere, -artCut); 
    if (artFinal < res.x) res = vec2(artFinal, 4.0);

    return res;
}

vec3 getNormal(vec3 p) {
    vec2 e = vec2(0.005, 0);
    return normalize(vec3(
        map(p + e.xyy).x - map(p - e.xyy).x,
        map(p + e.yxy).x - map(p - e.yxy).x,
        map(p + e.yyx).x - map(p - e.yyx).x
    ));
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
    float uiDist = getUIDistance(gl_FragCoord.xy);

    vec3 ro = vec3(0.0, 0.5, u_progress * 80.0);
    
    // 1. Initial Camera Vector (View Space)
    vec3 rd = normalize(vec3(uv.x, uv.y, 1.0));

    // CTO HOTFIX: Gravitational Lensing MUST occur in Screen/View Space BEFORE rotation.
    // This prevents the lens warp from ripping the SDF geometry apart when looking sideways.
    float warp = exp(-abs(uiDist) * 0.015) * 0.08;
    vec2 warpDir = normalize(gl_FragCoord.xy - u_resolution.xy * 0.5);
    if(uiDist > 0.0) {
        rd.xy += warpDir * warp;
        rd = normalize(rd);
    }

    // 2. Spherical Gimbal (Rotate to World Space)
    float yaw = u_mouse.x;
    float pitch = u_mouse.y;

    rd.yz *= rot(pitch); // Look up/down
    rd.xz *= rot(yaw);   // Look left/right

    // Raymarching Loop
    float d0 = 0.0;
    vec3 p;
    float matID = 0.0;
    
    for(int i = 0; i < MAX_STEPS; i++) {
        p = ro + rd * d0;
        vec2 dS = map(p);
        
        if(d0 > MAX_DIST || dS.x < SURF_DIST) {
            matID = dS.y;
            break;
        }
        d0 += dS.x;
    }

    vec3 col = vec3(0.0);

    if (d0 < MAX_DIST) {
        vec3 n = getNormal(p);
        vec3 lightDir = normalize(vec3(0.5, 0.8, -0.2)); 
        
        float shadow = 1.0;
        float sd = 0.1;
        for(int i = 0; i < 30; i++) {
            float h = map(p + lightDir * sd).x;
            if(h < 0.001) { shadow = 0.1; break; }
            shadow = min(shadow, 12.0 * h / sd);
            sd += h;
        }

        float dif = max(dot(n, lightDir), 0.0);
        float amb = 0.5 + 0.5 * dot(n, vec3(0.0, 1.0, 0.0));
        vec3 ref = reflect(rd, n);
        float spec = pow(max(dot(ref, lightDir), 0.0), 32.0);

        if (matID == 1.0) {
            col = vec3(0.35, 0.36, 0.38) * (dif * shadow + amb * 0.3);
            col += vec3(1.0) * spec * 0.2 * shadow;
        } else if (matID == 2.0) {
            float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 4.0);
            col = mix(vec3(0.02, 0.05, 0.08), vec3(0.8, 0.9, 1.0), fresnel);
            col += vec3(1.0) * spec * 2.0 * shadow;
        } else if (matID == 3.0) {
            col = vec3(0.05) * (dif * shadow + amb * 0.1);
            col += vec3(1.0) * spec * 0.4 * shadow;
        } else if (matID == 4.0) {
            col = vec3(0.9, 0.88, 0.85) * (dif * shadow + amb * 0.4);
            col += vec3(1.0) * spec * 0.5 * shadow;
        } else if (matID == 5.0) {
            col = vec3(1.0, 0.95, 0.9) * 2.5; 
        }

        // Smooth Depth Fog to prevent hard cuts at the clipping boundary
        float fog = smoothstep(30.0, MAX_DIST, d0);
        col = mix(col, vec3(0.05, 0.06, 0.08), fog);

        float occlusionFade = smoothstep(-2.0, -15.0, uiDist);
        col = mix(col, vec3(0.02, 0.02, 0.03), occlusionFade);
        
    } else {
        col = vec3(0.05, 0.06, 0.08); 
    }

    col = smoothstep(0.0, 1.1, col); 
    col = pow(col, vec3(0.4545)); 

    fragColor = vec4(col, 1.0);
}

