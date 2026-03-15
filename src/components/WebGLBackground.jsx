import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
varying vec2 vUv;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    
    vec2 aspect = vec2(uResolution.x/uResolution.y, 1.0);
    vec2 mousePos = vec2(uMouse.x, 1.0 - uMouse.y); // Flip Y
    
    float dist = distance(uv * aspect, mousePos * aspect);
    float mouseInfluence = smoothstep(0.4, 0.0, dist);

    float noise1 = snoise(uv * 3.0 + uTime * 0.1);
    float noise2 = snoise(uv * 5.0 - uTime * 0.15 + mouseInfluence * 2.0);
    
    vec3 color1 = vec3(0.039, 0.039, 0.039); // Dark bg #0a0a0a
    vec3 color2 = vec3(0.102, 0.043, 0.180); // Deep purple #1a0b2e
    vec3 color3 = vec3(0.357, 0.129, 0.714); // Accent purple #5b21b6
    
    float mixVal = snoise(uv * 2.0 + noise1 + noise2 * 0.5 + uTime * 0.1);
    mixVal = smoothstep(0.0, 1.0, mixVal + mouseInfluence * 0.5);
    
    vec3 finalColor = mix(color1, color2, mixVal + 0.5);
    finalColor = mix(finalColor, color3, mixVal * 0.4);

    gl_FragColor = vec4(finalColor, 1.0);
}
`;

const ShaderPlane = () => {
  const materialRef = useRef();
  
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
  }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      const targetMouseX = state.mouse.x * 0.5 + 0.5;
      const targetMouseY = state.mouse.y * 0.5 + 0.5;
      
      materialRef.current.uniforms.uMouse.value.lerp(new THREE.Vector2(targetMouseX, targetMouseY), 0.05);
    }
  });

  useEffect(() => {
    const onResize = () => {
      if (materialRef.current) {
        materialRef.current.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <mesh>
      <planeGeometry args={[2, 2, 32, 32]} />
      <shaderMaterial 
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
};

export default function WebGLBackground() {
  const isMobile = window.innerWidth <= 768; // Simple check

  if (isMobile) {
    return (
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1,
        background: 'linear-gradient(135deg, #0a0a0a, #1a0b2e)'
      }} />
    );
  }

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      <Canvas 
        dpr={window.devicePixelRatio > 1 ? 2 : 1}
        camera={{ position: [0, 0, 1] }} 
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <OrthographicCamera makeDefault args={[-1, 1, 1, -1, 0, 1]} />
        <ShaderPlane />
      </Canvas>
    </div>
  );
}

function OrthographicCamera(props) {
  const ref = useRef()
  const set = useThree((state) => state.set)
  useEffect(() => {
    if (ref.current) set({ camera: ref.current })
  }, [set])
  return <orthographicCamera ref={ref} {...props} />
}


