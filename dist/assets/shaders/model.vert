#version 300 es
layout(location = 0) in vec3 a_position;
layout(location = 1) in vec3 a_normal;
layout(location = 2) in vec2 a_uv;

uniform mat4 u_mvpMatrix;
uniform mat4 u_modelMatrix;

out vec3 v_normal;
out vec3 v_worldPos;
out vec2 v_uv;

void main() {
    v_worldPos = vec3(u_modelMatrix * vec4(a_position, 1.0));
    v_normal = mat3(u_modelMatrix) * a_normal; 
    v_uv = a_uv;
    gl_Position = u_mvpMatrix * vec4(a_position, 1.0);
}
