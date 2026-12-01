import {Graphics} from "pixi.js";

export class Background extends Graphics {
    constructor() {
        super();
    }

    private tileSize = 100;
    private numTilesPerRow = 20;
    private numTilesPerColumn = 20;

    createBackground()
    {
        for (let i = 0; i < this.numTilesPerRow; i ++) {
            for (let j = 0; j < this.numTilesPerColumn; j ++) {
                let isDark = (i + j) % 2 === 0;
                const color = isDark ? 0x27ae60 : 0x2ecc71;
                this.rect( i * this.tileSize, j * this.tileSize, this.tileSize, this.tileSize);
                this.fill(color);
            }
        }
        return this;
    }
}