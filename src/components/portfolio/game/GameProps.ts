function lightTheme() {
    return !document.documentElement.classList.contains("dark")
}

function overlaps(
    ball: Ball,
    rect: { x: number; y: number; width: number; height: number },
): boolean {
    const nearestX = Math.max(rect.x, Math.min(ball.x, rect.x + rect.width))
    const nearestY = Math.max(rect.y, Math.min(ball.y, rect.y + rect.height))
    const dx = ball.x - nearestX
    const dy = ball.y - nearestY
    return dx * dx + dy * dy <= ball.radius * ball.radius
}

export class Squares {
    rows = 9
    columns = 10
    width = 40
    height = 12
    columnGap = 15
    rowGap = 5
    originX = 10
    originY = 24
    bricks: { id: number; x: number; y: number; alive: boolean }[] = []

    layout(canvas: HTMLCanvasElement): void {
        if (this.bricks.length > 0) return
        const span = canvas.width - this.originX * 2 - (this.columns - 1) * this.columnGap
        this.width = span / this.columns
        let id = 0
        for (let i = 1; i <= this.rows; i++) {
            for (let j = 1; j <= this.columns; j++) {
                this.bricks.push({
                    id: id++,
                    x: this.originX + (j - 1) * (this.width + this.columnGap),
                    y: this.originY + (i - 1) * (this.height + this.rowGap),
                    alive: true,
                })
            }
        }
    }

    draw(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
        this.layout(canvas)
        const cream = lightTheme() ? "#5c3d2e" : "#eaddca"
        const gold = lightTheme() ? "#8d5a32" : "#e1c16e"
        for (const brick of this.bricks) {
            if (!brick.alive) continue
            const row = Math.floor(brick.id / this.columns)
            const col = brick.id % this.columns
            const switchRow = row % 2 === 1
            const evenColumn = col % 2 === 1
            if (switchRow) ctx.fillStyle = evenColumn ? cream : gold
            else ctx.fillStyle = evenColumn ? gold : cream
            ctx.fillRect(brick.x, brick.y, this.width, this.height)
        }
    }

    hit(ball: Ball): number | null {
        for (const brick of this.bricks) {
            if (!brick.alive) continue
            const rect = { x: brick.x, y: brick.y, width: this.width, height: this.height }
            if (!overlaps(ball, rect)) continue

            brick.alive = false
            const prevY = ball.y - ball.vy
            const fromSide = prevY > brick.y && prevY < brick.y + this.height
            if (fromSide) ball.vx = -ball.vx
            else ball.vy = -ball.vy
            return brick.id
        }
        return null
    }

    remaining(): number {
        return this.bricks.filter((brick) => brick.alive).length
    }

    reset(): void {
        for (const brick of this.bricks) brick.alive = true
    }
}

export class Ball {
    x = 370
    y = 300
    radius = 10
    vx = 1.9
    vy = -1.9

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = lightTheme() ? "#3f2a1d" : "#F0E0D1";
        ctx.fill();
    }

    move(bounds: { width: number; height: number }): void {
        this.x += this.vx
        this.y += this.vy
        if (this.x - this.radius < 0) {
            this.x = this.radius
            this.vx = Math.abs(this.vx)
        } else if (this.x + this.radius > bounds.width) {
            this.x = bounds.width - this.radius
            this.vx = -Math.abs(this.vx)
        }
        if (this.y - this.radius < 0) {
            this.y = this.radius
            this.vy = Math.abs(this.vy)
        }
    }

    missed(height: number): boolean {
        return this.y + this.radius > height
    }

    reset(): void {
        this.x = 370
        this.y = 300
        this.vx = 1.9
        this.vy = -1.9
    }
}

export class Player {
    x = 320
    y = 450
    width = 90
    height = 12
    speed = 4

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "#CD7F32"
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }

    moveLeft(minX = 0): void {
        this.x = Math.max(minX, this.x - this.speed)
    }

    moveRight(maxX: number): void {
        this.x = Math.min(maxX - this.width, this.x + this.speed)
    }

    hit(ball: Ball): boolean {
        const rect = { x: this.x, y: this.y, width: this.width, height: this.height }
        if (ball.vy <= 0 || !overlaps(ball, rect)) return false

        const hitPoint = (ball.x - (this.x + this.width / 2)) / (this.width / 2)
        ball.vy = -Math.abs(ball.vy)
        ball.vx = hitPoint * Math.abs(ball.vy)
        ball.y = this.y - ball.radius
        return true
    }

    reset(canvasWidth: number): void {
        this.x = (canvasWidth - this.width) / 2
    }
}
