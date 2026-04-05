#version 300 es
precision highp float;

in vec3 v_normal;
in vec3 v_worldPos;
in vec2 v_uv;

out vec4 fragColor;

uniform vec4 u_uiBoxes[4];
uniform float u_progress;

uniform sampler2D u_tex;
uniform int u_hasTex;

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

void main() {
    if (getUIDistance(gl_FragCoord.xy) < -5.0) discard;

    vec3 n = normalize(v_normal);
    vec3 viewDir = normalize(vec3(0.0, 0.0, 5.0) - v_worldPos);
    
    vec4 baseColor = vec4(mix(vec3(0.1, 0.8, 1.0), vec3(1.0, 0.2, 0.5), u_progress), 1.0);
    
    if (u_hasTex == 1) {
        baseColor = texture(u_tex, v_uv);
    }
    
    vec3 color = baseColor.rgb * (0.4 + 0.6 * max(dot(n, viewDir), 0.0));
    color += vec3(1.0) * pow(max(dot(n, viewDir), 0.0), 32.0); 

    fragColor = vec4(color, baseColor.a);
}
