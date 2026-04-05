/**
 * @file GLBParser.js
 * @description Epoch III: Universal recursive scene graph and binary texture parser.
 * (HOTFIX APPLIED: Byte-Length Validation Shield)
 */
import { Math3D } from './Math3D.js';

export class GLBParser {
    static async loadModel(gl, url) {
        console.log(`[GLBParser] Fetching Binary Geometry: ${url}`);
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`[GLBParser] HTTP Error: ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        
        // CTO FIREWALL: Check if the file is empty or corrupted before reading
        if (buffer.byteLength < 20) {
            throw new Error(`[GLBParser] Asset Corrupted. Buffer size is only ${buffer.byteLength} bytes.`);
        }

        const dataView = new DataView(buffer);

        if (dataView.getUint32(0, true) !== 0x46546C67) {
            throw new Error("[GLBParser] Invalid GLB Magic Number.");
        }

        const jsonLength = dataView.getUint32(12, true);
        const jsonChunk = new Uint8Array(buffer, 20, jsonLength);
        const json = JSON.parse(new TextDecoder().decode(jsonChunk));
        const binOffset = 20 + jsonLength + 8; 

        // 1. Extract and Decode Binary Textures on Background Thread
        const textures = [];
        if (json.images) {
            for (let img of json.images) {
                const view = json.bufferViews[img.bufferView];
                const offset = binOffset + (view.byteOffset || 0);
                const chunk = new Uint8Array(buffer, offset, view.byteLength);
                const blob = new Blob([chunk], { type: img.mimeType });
                const bitmap = await createImageBitmap(blob);
                
                const tex = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, tex);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
                gl.generateMipmap(gl.TEXTURE_2D);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
                textures.push(tex);
            }
        }

        const renderableMeshes = [];

        // 2. Recursive Scene Graph Traversal
        const parseNode = (nodeIdx, parentMatrix) => {
            const node = json.nodes[nodeIdx];
            const localMatrix = Math3D.createMat4();

            if (node.matrix) {
                localMatrix.set(node.matrix);
            } else {
                const t = node.translation || [0,0,0];
                const r = node.rotation || [0,0,0,1];
                const s = node.scale || [1,1,1];
                Math3D.compose(localMatrix, t, r, s);
            }

            const globalMatrix = Math3D.createMat4();
            Math3D.multiply(globalMatrix, parentMatrix, localMatrix);

            if (node.mesh !== undefined) {
                const mesh = json.meshes[node.mesh];
                for (let prim of mesh.primitives) {
                    const meshData = this._buildPrimitive(gl, json, buffer, binOffset, prim, globalMatrix, textures);
                    if (meshData) renderableMeshes.push(meshData);
                }
            }

            if (node.children) {
                for (let childIdx of node.children) parseNode(childIdx, globalMatrix);
            }
        };

        const scene = json.scenes[json.scene || 0];
        const rootMatrix = Math3D.createMat4();
        for (let rootNodeIdx of scene.nodes) parseNode(rootNodeIdx, rootMatrix);

        console.log(`[GLBParser] Universal Parse Complete. Sub-meshes compiled: ${renderableMeshes.length}`);
        return { meshes: renderableMeshes };
    }

    static _buildPrimitive(gl, json, buffer, binOffset, primitive, transformMatrix, textures) {
        const posAccessor = json.accessors[primitive.attributes.POSITION];
        const normAccessor = json.accessors[primitive.attributes.NORMAL];
        const uvAccessor = json.accessors[primitive.attributes.TEXCOORD_0];
        const idxAccessor = json.accessors[primitive.indices];

        if (!posAccessor || !idxAccessor) return null;

        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        this._bindBuffer(gl, json, buffer, binOffset, posAccessor, 0, 3);
        if (normAccessor) this._bindBuffer(gl, json, buffer, binOffset, normAccessor, 1, 3);
        if (uvAccessor) this._bindBuffer(gl, json, buffer, binOffset, uvAccessor, 2, 2);

        const idxView = json.bufferViews[idxAccessor.bufferView];
        const idxDataOffset = binOffset + (idxView.byteOffset || 0) + (idxAccessor.byteOffset || 0);
        const ebo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
        
        let indexType = gl.UNSIGNED_SHORT;
        if (idxAccessor.componentType === 5123) {
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(buffer, idxDataOffset, idxAccessor.count), gl.STATIC_DRAW);
        } else if (idxAccessor.componentType === 5125) {
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(buffer, idxDataOffset, idxAccessor.count), gl.STATIC_DRAW);
            indexType = gl.UNSIGNED_INT;
        }

        gl.bindVertexArray(null);

        let activeTexture = null;
        if (primitive.material !== undefined) {
            const mat = json.materials[primitive.material];
            const texIdx = mat.pbrMetallicRoughness?.baseColorTexture?.index;
            if (texIdx !== undefined) {
                const textureInfo = json.textures[texIdx];
                if (textureInfo && textureInfo.source !== undefined) {
                    activeTexture = textures[textureInfo.source];
                }
            }
        }

        return {
            vao: vao,
            indexCount: idxAccessor.count,
            indexType: indexType,
            transform: transformMatrix,
            texture: activeTexture
        };
    }

    static _bindBuffer(gl, json, buffer, binOffset, accessor, locationIndex, size) {
        const view = json.bufferViews[accessor.bufferView];
        const dataOffset = binOffset + (view.byteOffset || 0) + (accessor.byteOffset || 0);
        const floatArray = new Float32Array(buffer, dataOffset, accessor.count * size);
        
        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, floatArray, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(locationIndex);
        gl.vertexAttribPointer(locationIndex, size, gl.FLOAT, false, 0, 0);
    }
}
