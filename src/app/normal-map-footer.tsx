"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
  attribute vec2 aPosition;

  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const lightingShaderSource = `
  precision highp float;

  uniform vec2 uResolution;
  uniform vec2 uTextureSize;
  uniform vec2 uMouse;
  uniform sampler2D uNormalMap;

  void main() {
    float canvasAspect = uResolution.x / uResolution.y;
    float textureAspect = uTextureSize.x / uTextureSize.y;
    vec2 uv = gl_FragCoord.xy / uResolution;
    uv.y = 1.0 - uv.y;

    if (canvasAspect > textureAspect) {
      float scale = textureAspect / canvasAspect;
      uv.y = (uv.y - 0.5) * scale + 0.5;
    } else {
      float scale = canvasAspect / textureAspect;
      uv.x = (uv.x - 0.5) * scale + 0.5;
    }

    uv.y -= 0.08;

    vec3 normalSample = texture2D(uNormalMap, uv).rgb;
    float surfaceMask = smoothstep(
      0.025,
      0.095,
      length(normalSample - vec3(0.5, 0.5, 1.0))
    );
    vec3 normal = normalSample * 2.0 - 1.0;
    normal.y = -normal.y;
    normal = normalize(normal);

    float mouseOffset = (uMouse.x - 0.5) * 0.85;
    vec3 lightDirection = normalize(vec3(
      -0.35 + mouseOffset,
      0.5,
      0.8
    ));
    float diffuse = max(dot(normal, lightDirection), 0.0);
    float specular = pow(
      max(dot(reflect(-lightDirection, normal), vec3(0.0, 0.0, 1.0)), 0.0),
      52.0
    );

    vec3 background = vec3(0.0549);
    vec3 orange = vec3(1.0, 0.329, 0.184);
    vec3 light = orange * (
      0.16 +
      diffuse * 0.62 +
      specular * 0.3
    );

    gl_FragColor = vec4(
      clamp(background + light, 0.0, 1.0),
      surfaceMask
    );
  }
`;

const postProcessShaderSource = `
  precision highp float;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform sampler2D uScene;

  float random(vec2 position, float seed) {
    return fract(
      sin(
        dot(position, vec2(12.9898, 78.233)) +
        seed * 37.719
      ) * 43758.5453
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec3 background = vec3(0.0549);
    vec4 scene = texture2D(uScene, uv);
    vec3 color = scene.rgb;
    float linePosition = mod(gl_FragCoord.y - uTime * 4.0, 8.0);
    float lineDistance = abs(linePosition - 4.0);
    float scanline = mix(
      0.55,
      1.0,
      smoothstep(1.0, 3.0, lineDistance)
    );
    color *= scanline;
    float lightLevel = max(
      color.r - background.r,
      max(color.g - background.g, color.b - background.b)
    );
    float noiseSeed = floor(uTime * 15.0);
    lightLevel += (
      random(gl_FragCoord.xy, noiseSeed) - 0.5
    ) * 0.08;
    float threshold = step(0.3, lightLevel);
    vec3 orange = vec3(1.0, 0.329, 0.184);
    color = mix(orange, background, threshold);
    color = mix(background, color, scene.a);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function hashShaderSources(...sources: string[]) {
  let hash = 0;

  for (const source of sources) {
    for (let index = 0; index < source.length; index += 1) {
      hash = Math.imul(31, hash) + source.charCodeAt(index);
      hash |= 0;
    }
  }

  return hash;
}

const shaderRevision = hashShaderSources(
  lightingShaderSource,
  postProcessShaderSource,
);

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function createProgram(gl: WebGLRenderingContext, fragmentSource: string) {
  const vertexShader = createShader(
    gl,
    gl.VERTEX_SHADER,
    vertexShaderSource,
  );
  const fragmentShader = createShader(
    gl,
    gl.FRAGMENT_SHADER,
    fragmentSource,
  );
  if (!vertexShader || !fragmentShader) return null;

  const program = gl.createProgram();
  if (!program) return null;

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

function bindFullscreenQuad(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  buffer: WebGLBuffer,
) {
  const position = gl.getAttribLocation(program, "aPosition");
  if (position < 0) return false;

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  return true;
}

function NormalMapCanvas({ revision }: { revision: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const lightingProgram = createProgram(gl, lightingShaderSource);
    const postProgram = createProgram(gl, postProcessShaderSource);
    const buffer = gl.createBuffer();
    const normalTexture = gl.createTexture();
    const sceneTexture = gl.createTexture();
    const framebuffer = gl.createFramebuffer();
    if (
      !lightingProgram ||
      !postProgram ||
      !buffer ||
      !normalTexture ||
      !sceneTexture ||
      !framebuffer
    ) {
      if (lightingProgram) gl.deleteProgram(lightingProgram);
      if (postProgram) gl.deleteProgram(postProgram);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, normalTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      sceneTexture,
      0,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const lightingResolution = gl.getUniformLocation(
      lightingProgram,
      "uResolution",
    );
    const lightingTextureSize = gl.getUniformLocation(
      lightingProgram,
      "uTextureSize",
    );
    const lightingMouse = gl.getUniformLocation(lightingProgram, "uMouse");
    const lightingNormalMap = gl.getUniformLocation(
      lightingProgram,
      "uNormalMap",
    );
    const postResolution = gl.getUniformLocation(postProgram, "uResolution");
    const postTime = gl.getUniformLocation(postProgram, "uTime");
    const postScene = gl.getUniformLocation(postProgram, "uScene");

    const image = new Image();
    let imageReady = false;
    let visible = false;
    let running = false;
    let frame = 0;
    let width = 1;
    let height = 1;
    let mouseX = 0.5;
    const startedAt = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      canvas.width = width;
      canvas.height = height;

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        width,
        height,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null,
      );
      gl.viewport(0, 0, width, height);
      if (visible && imageReady) draw(performance.now());
    };

    const draw = (time: number) => {
      if (visible && imageReady) {
        // Pass one: render unrestricted normal-map lighting offscreen.
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.useProgram(lightingProgram);
        bindFullscreenQuad(gl, lightingProgram, buffer);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, normalTexture);
        gl.uniform1i(lightingNormalMap, 0);
        gl.uniform2f(lightingResolution, width, height);
        gl.uniform2f(
          lightingTextureSize,
          image.naturalWidth || 1,
          image.naturalHeight || 1,
        );
        gl.uniform2f(lightingMouse, mouseX, 0.5);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // Pass two: apply CRT scanlines to the completed frame.
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(postProgram);
        bindFullscreenQuad(gl, postProgram, buffer);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
        gl.uniform1i(postScene, 1);
        gl.uniform2f(postResolution, width, height);
        gl.uniform1f(postTime, (time - startedAt) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };

    const animate = (time: number) => {
      if (!visible || !imageReady) {
        running = false;
        return;
      }

      draw(time);
      frame = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (running || !visible || !imageReady) return;
      running = true;
      frame = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      mouseX = event.clientX / window.innerWidth;
    };

    const resetPointer = () => {
      mouseX = 0.5;
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        startAnimation();
      } else {
        cancelAnimationFrame(frame);
        running = false;
      }
    });

    image.onload = () => {
      imageReady = true;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, normalTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      startAnimation();
    };
    image.src = "/rushmore.png";

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("blur", resetPointer);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", resetPointer);
      gl.deleteFramebuffer(framebuffer);
      gl.deleteTexture(sceneTexture);
      gl.deleteTexture(normalTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(postProgram);
      gl.deleteProgram(lightingProgram);
    };
  }, [revision]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}

export function NormalMapFooter() {
  return <NormalMapCanvas key={shaderRevision} revision={shaderRevision} />;
}
