/**
 * @file WebGLWorker.js
 * @description Epoch IV: Perfectly Synchronized 360-Degree Dual-Pass Matrix.
 */
import { Math3D } from './Math3D.js';
import { GLBParser } from './GLBParser.js';

let canvas, gl, progRaymarch, progModel;
let locRaymarch = {}, locModel = {};
let bgQuadBuffer, modelData = null;

let time = 0, canvasWidth = 800, canvasHeight = 600;
let syncData = new Float32Array(20);

// Initialize look angles at 0 Radians
let mouseCurrent = { x: 0.0, y: 0.0 };

const matModelRoot = Math3D.createMat4();
const matView = Math3D.createMat4();
const matProj = Math3D.createMat4();
const matTempProjView = Math3D.createMat4();
const matTemp = Math3D.createMat4();
const matMVP = Math3D.createMat4();

self.onmessage = async (e) => {
    const { type, payload } = e.data;
    if (type === 'init') {
        canvas = payload.canvas;
        gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: "high-performance" });
        
        progRaymarch = _compileProgram(payload.vertSource, payload.fragSource);
        const [mVert, mFrag] = await Promise.all([
            fetch('../../assets/shaders/model.vert').then(r => r.text()),
            fetch('../../assets/shaders/model.frag').then(r => r.text())
        ]);
        progModel = _compileProgram(mVert, mFrag);

        _setupGeometry();
        _mapUniforms();

        try { modelData = await GLBParser.loadModel(gl, '../../assets/models/Shoe.glb'); } 
        catch (err) { console.warn('[WebGLWorker] 3D Model load bypassed.', err); }
        
        _renderLoop();
    } 
    else if (type === 'resize') {
        canvasWidth = payload.width; canvasHeight = payload.height;
        if (canvas) { canvas.width = canvasWidth; canvas.height = canvasHeight; }
        if (gl) gl.viewport(0, 0, canvasWidth, canvasHeight);
    } 
    else if (type === 'sync') syncData.set(payload);
};

function _compileProgram(vCode, fCode) {
    const vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, vCode); gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, fCode); gl.compileShader(fs);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    return prog;
}

function _setupGeometry() {
    bgQuadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bgQuadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
}

function _mapUniforms() {
    locRaymarch.time = gl.getUniformLocation(progRaymarch, "u_time");
    locRaymarch.resolution = gl.getUniformLocation(progRaymarch, "u_resolution");
    locRaymarch.progress = gl.getUniformLocation(progRaymarch, "u_progress");
    locRaymarch.mouse = gl.getUniformLocation(progRaymarch, "u_mouse");
    locRaymarch.uiBoxes = gl.getUniformLocation(progRaymarch, "u_uiBoxes");

    locModel.mvpMatrix = gl.getUniformLocation(progModel, "u_mvpMatrix");
    locModel.modelMatrix = gl.getUniformLocation(progModel, "u_modelMatrix");
    locModel.progress = gl.getUniformLocation(progModel, "u_progress");
    locModel.uiBoxes = gl.getUniformLocation(progModel, "u_uiBoxes");
    locModel.uTex = gl.getUniformLocation(progModel, "u_tex");
    locModel.uHasTex = gl.getUniformLocation(progModel, "u_hasTex");
}

function _renderLoop() {
    const progress = syncData[0], timeScale = syncData[1], targetX = syncData[2], targetY = syncData[3], uiBoxes = syncData.subarray(4, 20);
    
    time += 0.01 * timeScale;
    
    // Smooth Lerping applied directly to the Radians
    mouseCurrent.x += (targetX - mouseCurrent.x) * 0.05; 
    mouseCurrent.y += (targetY - mouseCurrent.y) * 0.05;

    gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // PASS 1: BACKGROUND (Raymarching uses Trigonometric Sphere)
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(progRaymarch);
    gl.bindBuffer(gl.ARRAY_BUFFER, bgQuadBuffer);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(locRaymarch.time, time); gl.uniform2f(locRaymarch.resolution, canvasWidth, canvasHeight);
    gl.uniform1f(locRaymarch.progress, progress); 
    gl.uniform2f(locRaymarch.mouse, mouseCurrent.x, mouseCurrent.y); // Pass raw radians to shader
    gl.uniform4fv(locRaymarch.uiBoxes, uiBoxes);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // PASS 2: FOREGROUND (Rasterizer locked to same Gimbal)
    if (modelData) {
        gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progModel);

        Math3D.perspective(matProj, Math.PI / 4, canvasWidth / canvasHeight, 0.1, 100.0);
        
        // CTO UPGRADE: Perfect Camera Gimbal (Pitch & Yaw)
        Math3D.createMat4().set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); 
        Math3D.rotateX(matView, Math3D.createMat4(), -mouseCurrent.y); // Look up/down (Pitch)
        Math3D.rotateY(matView, matView, -mouseCurrent.x); // Look left/right (Yaw)
        Math3D.translate(matView, matView, [0, -0.5, -5.0]); // Push model 5 units away from camera
        
        Math3D.createMat4().set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); 
        Math3D.rotateY(matModelRoot, Math3D.createMat4(), time * 0.5 + (progress * 15.0)); 
        
        Math3D.multiply(matTempProjView, matProj, matView);
        gl.uniform1f(locModel.progress, progress);
        gl.uniform4fv(locModel.uiBoxes, uiBoxes);

        for (let mesh of modelData.meshes) {
            Math3D.multiply(matTemp, matModelRoot, mesh.transform); 
            Math3D.multiply(matMVP, matTempProjView, matTemp);
            
            gl.uniformMatrix4fv(locModel.mvpMatrix, false, matMVP);
            gl.uniformMatrix4fv(locModel.modelMatrix, false, matTemp);

            if (mesh.texture) {
                gl.activeTexture(gl.TEXTURE0);
                gl.bindTexture(gl.TEXTURE_2D, mesh.texture);
                gl.uniform1i(locModel.uTex, 0);
                gl.uniform1i(locModel.uHasTex, 1);
            } else { gl.uniform1i(locModel.uHasTex, 0); }

            gl.bindVertexArray(mesh.vao);
            gl.drawElements(gl.TRIANGLES, mesh.indexCount, mesh.indexType, 0);
        }
        gl.bindVertexArray(null);
    }
    requestAnimationFrame(_renderLoop);
}

