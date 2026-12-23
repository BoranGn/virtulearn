import * as THREE from "three";
import {MindARThree} from "mind-ar/dist/mindar-image-three.prod.js";
import {disposeModel, loadModel} from "../utils/ModelUtils.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";

const TARGET_WIDTH = 0.237;

export class MindARImageViewer {
    constructor(container) {
        this.container = container;
        this.mindar = null;
        this.model = null;
        this.environmentTarget = null;
        this.anchor = null;
        this.modelGroup = null;
    }

    async start(modelPath, imageARSettings) {
        this.container.classList.add("is-loading");
        try {

            if (this.mindar === null) {
                this.mindar = new MindARThree({
                    container: this.container,
                    imageTargetSrc: imageARSettings.targetPath,
                    uiScanning: "no",
                    filterMinCF: 0.0003,
                    filterBeta: 0,
                    warmupTolerance: 10,
                    missTolerance: 15
                });

                const {renderer, scene} = this.mindar;

                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 0.8;

                const pmremGenerator = new THREE.PMREMGenerator(renderer);
                const roomEnvironment = new RoomEnvironment();

                this.environmentTarget = pmremGenerator.fromScene(roomEnvironment);

                scene.environment = this.environmentTarget.texture;
                scene.environmentIntensity = 0.6;

                roomEnvironment.dispose();
                pmremGenerator.dispose();

                this.anchor = this.mindar.addAnchor(0);
            }

            this.mindar.imageTargetSrc = imageARSettings.targetPath;

            const {renderer, scene, camera} = this.mindar;

            this.model = await loadModel(modelPath);

            this.modelGroup = this.scaleModel(this.model, imageARSettings);
            const box = new THREE.Box3().setFromObject(this.modelGroup);

            const wallDistance = 0.05;

            this.modelGroup.position.z = -box.min.z + wallDistance / TARGET_WIDTH;
            this.anchor.group.add(this.modelGroup);
            await this.mindar.start();
            renderer.setAnimationLoop(() => {
                renderer.render(scene, camera);
            });

        }finally
            {
                this.container.classList.remove("is-loading");
            }
        }



    scaleModel(model, imageARSettings) {
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());

        const scaleMultiplier = imageARSettings.scaleMultiplier ?? 1;


        const scaleFactor = scaleMultiplier / TARGET_WIDTH;

        model.position.sub(center);

        const modelGroup = new THREE.Group();

        modelGroup.add(model);
        modelGroup.scale.setScalar(scaleFactor);

        return modelGroup;
    }


    stop() {
        if (!this.mindar) {
            return;
        }
        const {renderer, scene, video} = this.mindar;
        renderer.setAnimationLoop(null);

        try {
            if (video && video.srcObject) {
                this.mindar.stop();
            }
        } finally {
            if (this.modelGroup !== null) {
                this.modelGroup.removeFromParent();
                disposeModel(this.modelGroup, scene.environment);
                this.modelGroup = null;
            }


            this.model = null;

            this.anchor.group.visible = false;

            renderer.clear();

            this.container.classList.remove("is-loading");

        }
    }
}