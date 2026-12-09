import { useEffect, useRef, useState } from "react";
import { Squares, Player, Ball } from "./GameProps";

type Status = "ready" | "playing" | "paused" | "won" | "lost";

const statusCopy: Partial<Record<Status, string>> = {
    paused: "Paused",
    won: "You won, congratulations!!",
    lost: "You lost, try again!",
};

const GameView = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const squaresRef = useRef(new Squares());
    const playerRef = useRef(new Player());
    const ballRef = useRef(new Ball());
    const statusRef = useRef<Status>("ready");
    const [status, setStatus] = useState<Status>("ready");

    const updateStatus = (next: Status) => {
        statusRef.current = next;
        setStatus(next);
    };

    const reset = () => {
        const canvas = canvasRef.current;
        squaresRef.current.reset();
        ballRef.current.reset();
        if (canvas) playerRef.current.reset(canvas.width);
        updateStatus("ready");
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const held = { left: false, right: false };
        let frame = 0;

        const drawFrame = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            squaresRef.current.draw(ctx, canvas);
            playerRef.current.draw(ctx);
            ballRef.current.draw(ctx);
        };

        const tick = () => {
            squaresRef.current.layout(canvas);
            if (statusRef.current === "playing") {
                if (held.left) playerRef.current.moveLeft();
                if (held.right) playerRef.current.moveRight(canvas.width);
                const ball = ballRef.current;
                ball.move({ width: canvas.width, height: canvas.height });
                playerRef.current.hit(ball);
                if (ball.missed(canvas.height)) {
                    statusRef.current = "lost";
                    setStatus("lost");
                } else {
                    squaresRef.current.hit(ball);
                    if (squaresRef.current.remaining() === 0) {
                        statusRef.current = "won";
                        setStatus("won");
                    }
                }
            }
            drawFrame();
            frame = requestAnimationFrame(tick);
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (statusRef.current !== "playing") return;
            if (event.key === "a") held.left = true;
            else if (event.key === "d") held.right = true;
            else return;
            event.preventDefault();
        };

        const onKeyUp = (event: KeyboardEvent) => {
            if (event.key === "a") held.left = false;
            else if (event.key === "d") held.right = false;
        };

        frame = requestAnimationFrame(tick);
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("keyup", onKeyUp);

        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("keyup", onKeyUp);
        };
    }, []);

    const message = statusCopy[status];
    const canPause = status === "playing" || status === "paused";

    return (
        <div>
            <div className="relative">
                <canvas id="block-breakers"
                    ref={canvasRef}
                    className="w-full max-w-3xl aspect-4/3 text-white rounded-xl block"
                    width={740}
                    height={480}
                >
                    Play the game here!
                </canvas>
                {status !== "playing" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/60">
                        {message && (
                            <p className="font-heading text-2xl font-light">{message}</p>
                        )}
                        {status !== "paused" && (
                            <button
                                type="button"
                                className="border-border bg-card hover:bg-muted cursor-pointer rounded-full border px-4 py-1.5 text-sm"
                                onClick={() => {
                                    if (status === "won" || status === "lost") reset();
                                    updateStatus("playing");
                                }}
                            >
                                Play
                            </button>
                        )}
                    </div>
                )}
            </div>
            <div className="mt-3 flex gap-2">
                <button
                    type="button"
                    className="border-border hover:bg-muted cursor-pointer rounded-full border px-3 py-1 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={!canPause}
                    onClick={() => updateStatus(status === "paused" ? "playing" : "paused")}
                >
                    {status === "paused" ? "Resume" : "Pause"}
                </button>
                <button
                    type="button"
                    className="border-border hover:bg-muted cursor-pointer rounded-full border px-3 py-1 text-xs"
                    onClick={reset}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default GameView;
