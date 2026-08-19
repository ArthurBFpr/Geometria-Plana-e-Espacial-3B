// ==========================================
// 1. ILUSTRAÇÕES DE GEOMETRIA PLANA (2D)
// ==========================================
function draw2DShapes() {
    const strokeColor = '#63b3ed';
    const fillColor = 'rgba(99, 179, 237, 0.1)';

    // Triângulo
    const tCanvas = document.getElementById('canvas-triangle');
    if(tCanvas) {
        const ctx = tCanvas.getContext('2d');
        ctx.strokeStyle = strokeColor; ctx.fillStyle = fillColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(100, 20); ctx.lineTo(170, 130); ctx.lineTo(30, 130); ctx.closePath();
        ctx.fill(); ctx.stroke();
    }

    // Retângulo
    const rCanvas = document.getElementById('canvas-rectangle');
    if(rCanvas) {
        const ctx = rCanvas.getContext('2d');
        ctx.strokeStyle = strokeColor; ctx.fillStyle = fillColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.rect(30, 35, 140, 80);
        ctx.fill(); ctx.stroke();
    }

    // Paralelogramo
    const pCanvas = document.getElementById('canvas-parallelogram');
    if(pCanvas) {
        const ctx = pCanvas.getContext('2d');
        ctx.strokeStyle = strokeColor; ctx.fillStyle = fillColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(60, 35); ctx.lineTo(170, 35); ctx.lineTo(140, 115); ctx.lineTo(30, 115); ctx.closePath();
        ctx.fill(); ctx.stroke();
    }

    // Trapézio
    const tzCanvas = document.getElementById('canvas-trapezoid');
    if(tzCanvas) {
        const ctx = tzCanvas.getContext('2d');
        ctx.strokeStyle = strokeColor; ctx.fillStyle = fillColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(65, 35); ctx.lineTo(135, 35); ctx.lineTo(175, 115); ctx.lineTo(25, 115); ctx.closePath();
        ctx.fill(); ctx.stroke();
    }

    // Círculo
    const cCanvas = document.getElementById('canvas-circle');
    if(cCanvas) {
        const ctx = cCanvas.getContext('2d');
        ctx.strokeStyle = strokeColor; ctx.fillStyle = fillColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(100, 75, 50, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
    }
}

// Executa os desenhos 2D na inicialização
draw2DShapes();


// ==========================================
// 2. FORMAS ESPACIAIS (3D) COM GALÁXIA INTERNA
// ==========================================
const shapesConfig = [
    { id: 'cube3d', type: 'Box' },
    { id: 'prism3d', type: 'Cylinder', args: [1.1, 1.1, 2, 6] }, 
    { id: 'pyramid3d', type: 'Cone', args: [1.2, 2, 4] },        
    { id: 'cylinder3d', type: 'Cylinder', args: [0.9, 0.9, 2, 32] },
    { id: 'cone3d', type: 'Cone', args: [0.9, 2, 32] },
    { id: 'sphere3d', type: 'Sphere', args: [1.1, 24, 24] }
];

shapesConfig.forEach(config => {
    const container = document.getElementById(config.id);
    if (!container) return;

    // Criando a cena tridimensional para o cartão
    const scene = new THREE.Scene();
    
    // Cor de fundo escura do espaço interno
    scene.background = new THREE.Color(0x05070f);

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // --- CRIANDO AS ESTRELAS (GALÁXIA INTERNA) ---
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 80;
    const starPositions = new Float32Array(starsCount * 3);

    for(let i = 0; i < starsCount * 3; i++) {
        // Espalha as estrelas ao redor do cenário tridimensional do card
        starPositions[i] = (Math.random() - 0.5) * 8;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.03,
        transparent: true,
        opacity: 0.8
    });

    const starParticles = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starParticles);
    // ---------------------------------------------

    // Definindo o Objeto Geométrico Principal
    let geometry;
    if (config.type === 'Box') geometry = new THREE.BoxGeometry(1.4, 1.4, 1.4);
    else if (config.type === 'Cylinder') geometry = new THREE.CylinderGeometry(...config.args);
    else if (config.type === 'Cone') geometry = new THREE.ConeGeometry(...config.args);
    else if (config.type === 'Sphere') geometry = new THREE.SphereGeometry(...config.args);

    const material = new THREE.MeshBasicMaterial({
        color: 0x63b3ed,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Sistema de interação de arrasto manual
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    container.addEventListener('mousedown', () => { isDragging = true; });
    container.addEventListener('touchstart', (e) => { isDragging = true; previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY }; });

    window.addEventListener('mousemove', (e) => {
        const deltaMove = { x: e.clientX - previousMousePosition.x, y: e.clientY - previousMousePosition.y };
        if (isDragging) {
            mesh.rotation.y += deltaMove.x * 0.01;
            mesh.rotation.x += deltaMove.y * 0.01;
        }
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaMove = { x: e.touches[0].clientX - previousMousePosition.x, y: e.touches[0].clientY - previousMousePosition.y };
        mesh.rotation.y += deltaMove.x * 0.01;
        mesh.rotation.x += deltaMove.y * 0.01;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });

    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('touchend', () => isDragging = false);

    // Loop de renderização
    function renderShape() {
        requestAnimationFrame(renderShape);
        
        if (!isDragging) {
            mesh.rotation.y += 0.005;
            mesh.rotation.x += 0.002;
        }
        
        // Rotaciona as estrelas lentamente de fundo para dar efeito dinâmico
        starParticles.rotation.y += 0.001;

        renderer.render(scene, camera);
    }
    renderShape();
});