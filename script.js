// ===== YueLee 3D展示 - 主逻辑 =====
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 产品数据 ------------------------------------------------------------
const PRODUCTS_DATA = {
    heater: {
        id: 'heater',
        name: 'FF加热器（一体型2K）',
        category: '🔥 FF加热器',
        price: '$327.00',
        color: 0xb84545,        // 主体颜色
        emissive: 0x331111,      // 自发光颜色
        metalness: 0.6,          // 金属度
        roughness: 0.5,          // 粗糙度
        size: [1.4, 0.6, 0.8],   // 尺寸
        position: [0, 0.5, 0],   // 初始位置
        rotation: [0, 0.6, 0],   // 初始旋转
        frontPos: [0, 0.6, 2.5], // 特写位置
        frontRot: [-0.1, 0, 0],  // 特写旋转
        hoverOffset: [0, 0.1, 0.5], // 悬停偏移
        lineColor: 0xff6666,     // 光线颜色（红色系）
        specs: [
            { label: '工作电压', value: '12V/24V' },
            { label: '最大热输出', value: '2KW' },
            { label: '功耗', value: '18~42W' },
            { label: '燃料', value: '柴油/煤油' },
            { label: '燃料消耗量', value: '0.1~0.31 L/H' },
            { label: '燃料箱', value: '5L (内置)' },
            { label: '暖风流量', value: '130~220 m³/h' }
        ],
        description: '紧凑型一体式FF加热器。适用于露营车、面包车、船只。柴油/煤油兼容，低功耗设计。内置5L油箱，可长时间运行。'
    },
    allinone: {
        id: 'allinone',
        name: 'YL-ALL-IN-ONE',
        category: '🔋 一体机',
        price: '$599.00',
        color: 0x2a5c7a,
        emissive: 0x112233,
        metalness: 0.7,
        roughness: 0.4,
        size: [1.2, 0.5, 0.9],
        position: [-1.8, 0.4, -0.3],
        rotation: [0, -0.3, 0.1],
        frontPos: [-1.2, 0.5, 2.5],
        frontRot: [-0.1, 0.2, 0],
        hoverOffset: [0, 0.1, 0.5],
        lineColor: 0x44aaff,     // 光线颜色（蓝色系）
        specs: [
            { label: '电池类型', value: 'LiFePO4' },
            { label: '电压', value: '22.4V' },
            { label: '容量', value: '75AH' },
            { label: 'AC输出', value: 'AC220V' },
            { label: 'DC输出', value: 'DC12V' },
            { label: 'USB', value: 'USB-A / USB-C' },
            { label: '通信', value: 'Wi-Fi' },
            { label: '尺寸', value: '44×35×30cm' },
            { label: '重量', value: '约22kg' }
        ],
        description: '一体化电源系统。内置大容量磷酸铁锂电池，AC/DC/USB多种输出端口，支持Wi-Fi智能控制。'
    },
    battery: {
        id: 'battery',
        name: 'YL-105A',
        category: '⚡ 磷酸铁锂电池',
        price: '$299.00',
        color: 0x4a6a5c,
        emissive: 0x1a2a2a,
        metalness: 0.5,
        roughness: 0.6,
        size: [1.0, 0.3, 0.9],
        position: [1.8, 0.3, -0.4],
        rotation: [0, 0.5, 0],
        frontPos: [1.2, 0.4, 2.5],
        frontRot: [-0.1, -0.2, 0],
        hoverOffset: [0, 0.1, 0.5],
        lineColor: 0x66cc88,     // 光线颜色（绿色系）
        specs: [
            { label: '型号', value: '12V 105Ah BMS' },
            { label: '电压', value: '12V' },
            { label: '电池容量', value: '1344Wh' },
            { label: '产品尺寸', value: '40×38×13cm' },
            { label: '重量', value: '12.5kg' },
            { label: '放电电压', value: '10.5V' },
            { label: '充电电压', value: '14.6V' },
            { label: '电芯', value: '4x105Ah' },
            { label: '输出端子', value: 'XT90 / 600W' },
            { label: '最大输出', value: '2560W' },
            { label: '车载充电', value: '12V / 2x100W' },
            { label: 'USB', value: 'QC3.0 USB-A / USB-C' },
            { label: '显示器', value: '触摸屏' },
            { label: '通信端口', value: 'DC9V通信端口' }
        ],
        description: '大容量磷酸铁锂电池。1344Wh超大容量，最大2560W输出。内置触摸屏显示器，QC3.0快速充电端口。'
    }
};

// --- 3D场景初始化 --------------------------------------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c101a);  // 深蓝黑色背景

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(3, 1.8, 6.5);  // 初始相机位置
camera.lookAt(0, 0.5, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;        // 开启阴影
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.bias = 0.0001;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// --- 轨道控制器 ----------------------------------------------------------
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;       // 启用惯性
controls.dampingFactor = 0.06;
controls.autoRotate = false;        // 关闭自动旋转
controls.enableZoom = true;
controls.enablePan = true;
controls.target.set(0, 0.5, 0);
controls.maxPolarAngle = Math.PI / 2.4;  // 限制垂直角度
controls.minDistance = 4;
controls.maxDistance = 15;

// --- 灯光设置 ------------------------------------------------------------
// 环境光
const ambientLight = new THREE.AmbientLight(0x404c63, 0.6);
scene.add(ambientLight);

// 主光源（产生阴影）
const mainLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
mainLight.position.set(2, 3, 4);
mainLight.castShadow = true;
mainLight.receiveShadow = true;
mainLight.shadow.mapSize.width = 1024;
mainLight.shadow.mapSize.height = 1024;
mainLight.shadow.camera.near = 0.5;
mainLight.shadow.camera.far = 20;
mainLight.shadow.camera.left = -5;
mainLight.shadow.camera.right = 5;
mainLight.shadow.camera.top = 5;
mainLight.shadow.camera.bottom = -5;
scene.add(mainLight);

// 辅助光源
const fillLight1 = new THREE.PointLight(0x4a6c8f, 0.5);
fillLight1.position.set(-2, 1, 3);
scene.add(fillLight1);

const fillLight2 = new THREE.PointLight(0x3a5a7a, 0.4);
fillLight2.position.set(1, 0.5, 5);
scene.add(fillLight2);

// 背光
const backLight = new THREE.PointLight(0x2a4a6a, 0.3);
backLight.position.set(0, 1, -5);
scene.add(backLight);

// --- 环境装饰 ------------------------------------------------------------
// 网格辅助线
const gridHelper = new THREE.GridHelper(15, 20, 0x5a7a9a, 0x3a4a5a);
gridHelper.position.y = -0.1;
scene.add(gridHelper);

// 雾效
scene.fog = new THREE.Fog(0x0c101a, 8, 25);

// 地面
const floorGeometry = new THREE.CircleGeometry(12, 32);
const floorMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x0a1018, 
    roughness: 0.8, 
    metalness: 0.2,
    side: THREE.DoubleSide
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.1;
floor.receiveShadow = true;
scene.add(floor);

// 星空
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 600;
const starPositions = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount * 3; i += 3) {
    starPositions[i] = (Math.random() - 0.5) * 200;
    starPositions[i+1] = (Math.random() - 0.5) * 200;
    starPositions[i+2] = (Math.random() - 0.5) * 200 - 50;
}
starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starsMaterial = new THREE.PointsMaterial({ 
    color: 0x8899aa, 
    size: 0.2, 
    transparent: true,
    opacity: 0.8
});
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// --- 创建3D产品对象 ------------------------------------------------------
const products = [];
const productPositions = [];

Object.values(PRODUCTS_DATA).forEach((data) => {
    // 主体几何体
    const geometry = new THREE.BoxGeometry(data.size[0], data.size[1], data.size[2]);
    const material = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: data.roughness,
        metalness: data.metalness,
        emissive: new THREE.Color(data.emissive),
        emissiveIntensity: 0.15
    });
    
    const product = new THREE.Mesh(geometry, material);
    product.castShadow = true;
    product.receiveShadow = true;
    product.position.set(data.position[0], data.position[1], data.position[2]);
    product.rotation.set(data.rotation[0], data.rotation[1], data.rotation[2]);
    
    // ----- 产品细节装饰 --------------------------------------------------
    // 加热器细节：前面板、通风口、油箱
    if (data.id === 'heater') {
        // 前面板
        const panelGeo = new THREE.BoxGeometry(0.8, 0.2, 0.1);
        const panelMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 });
        const panel = new THREE.Mesh(panelGeo, panelMat);
        panel.position.z = data.size[2]/2 + 0.05;
        panel.position.y = 0.1;
        product.add(panel);
        
        // 通风口 x3
        for (let i = 0; i < 3; i++) {
            const ventGeo = new THREE.BoxGeometry(0.15, 0.05, 0.05);
            const ventMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
            const vent = new THREE.Mesh(ventGeo, ventMat);
            vent.position.z = data.size[2]/2 + 0.08;
            vent.position.y = 0.1;
            vent.position.x = -0.2 + i * 0.2;
            product.add(vent);
        }
        
        // 油箱
        const tankGeo = new THREE.BoxGeometry(0.3, 0.3, 0.2);
        const tankMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.6, metalness: 0.4 });
        const tank = new THREE.Mesh(tankGeo, tankMat);
        tank.position.x = -0.3;
        tank.position.z = -0.2;
        tank.position.y = 0.1;
        product.add(tank);
    }
    
    // 一体机细节：LED指示灯、USB接口
    if (data.id === 'allinone') {
        // LED指示灯
        const ledGeo = new THREE.BoxGeometry(0.05, 0.05, 0.05);
        const ledMat = new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00aa44, emissiveIntensity: 0.5 });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.z = data.size[2]/2 + 0.05;
        led.position.y = 0.15;
        led.position.x = 0.2;
        product.add(led);
        
        // USB接口
        const usbGeo = new THREE.BoxGeometry(0.15, 0.03, 0.05);
        const usbMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9, roughness: 0.3 });
        const usb = new THREE.Mesh(usbGeo, usbMat);
        usb.position.z = data.size[2]/2 + 0.06;
        usb.position.y = -0.1;
        usb.position.x = 0.15;
        product.add(usb);
    }
    
    // 电池细节：正负端子、触摸屏
    if (data.id === 'battery') {
        // 电池端子
        const terminalGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1);
        const terminalMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.4, metalness: 0.9 });
        
        const terminal1 = new THREE.Mesh(terminalGeo, terminalMat);
        terminal1.rotation.x = Math.PI / 2;
        terminal1.position.z = data.size[2]/2 + 0.05;
        terminal1.position.x = -0.2;
        terminal1.position.y = 0.1;
        product.add(terminal1);
        
        const terminal2 = new THREE.Mesh(terminalGeo, terminalMat);
        terminal2.rotation.x = Math.PI / 2;
        terminal2.position.z = data.size[2]/2 + 0.05;
        terminal2.position.x = 0.2;
        terminal2.position.y = 0.1;
        product.add(terminal2);
        
        // 触摸屏
        const screenGeo = new THREE.BoxGeometry(0.4, 0.1, 0.05);
        const screenMat = new THREE.MeshStandardMaterial({ color: 0x112233, emissive: 0x224466, emissiveIntensity: 0.3 });
        const screen = new THREE.Mesh(screenGeo, screenMat);
        screen.position.z = data.size[2]/2 + 0.06;
        screen.position.y = 0;
        product.add(screen);
    }
    
    // 边缘高光线框
    const edges = new THREE.EdgesGeometry(geometry);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x88aadd }));
    product.add(line);
    
    // 存储产品数据
    product.userData = {
        id: data.id,
        name: data.name,
        category: data.category,
        price: data.price,
        specs: data.specs,
        description: data.description,
        lineColor: data.lineColor,
        originalPos: product.position.clone(),
        originalRot: product.rotation.clone(),
        originalScale: product.scale.clone(),
        hoverOffset: new THREE.Vector3(data.hoverOffset[0], data.hoverOffset[1], data.hoverOffset[2]),
        hoverScale: 1.2,
        frontPos: new THREE.Vector3(data.frontPos[0], data.frontPos[1], data.frontPos[2]),
        frontRot: new THREE.Euler(data.frontRot[0], data.frontRot[1], data.frontRot[2])
    };
    
    scene.add(product);
    products.push(product);
    productPositions.push(product.position.clone());
});

// --- 创建产品间的连接光线（闪光特效）---------------------------------------
const lines = [];
const flowPoints = [];

// 创建三条连接线（三角形）
function createConnectionLines() {
    // 删除旧线条
    lines.forEach(line => scene.remove(line));
    lines.length = 0;
    flowPoints.length = 0;
    
    if (products.length < 3) return;
    
    const p1 = products[0].position.clone();
    const p2 = products[1].position.clone();
    const p3 = products[2].position.clone();
    
    // 使用产品对应的颜色
    const colors = [
        products[0].userData.lineColor,
        products[1].userData.lineColor,
        products[2].userData.lineColor
    ];
    
    // 线条1: 加热器 - 一体机
    createLine(p1, p2, colors[0], 0);
    // 线条2: 一体机 - 电池
    createLine(p2, p3, colors[1], 1);
    // 线条3: 电池 - 加热器
    createLine(p3, p1, colors[2], 2);
}

// 创建单条连接线及流动粒子
function createLine(start, end, color, index) {
    // 主光线
    const points = [start, end];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ 
        color: color,
        opacity: 0.4,
        transparent: true
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    lines.push(line);
    
    // 流动粒子（能量球）
    for (let i = 0; i < 8; i++) {
        const t = i / 8;
        const point = new THREE.Vector3().lerpVectors(start, end, t);
        
        const glowGeo = new THREE.SphereGeometry(0.03, 8, 8);
        const glowMat = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.8,
            transparent: true,
            opacity: 0.7
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.copy(point);
        scene.add(glow);
        
        flowPoints.push({
            mesh: glow,
            start: start.clone(),
            end: end.clone(),
            progress: i / 8,
            speed: 0.002 + Math.random() * 0.002,
            color: color,
            index: index
        });
    }
    
    // 线上随机闪烁粒子
    for (let i = 0; i < 12; i++) {
        const t = Math.random();
        const point = new THREE.Vector3().lerpVectors(start, end, t);
        
        const sparkGeo = new THREE.SphereGeometry(0.02, 6, 6);
        const sparkMat = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.3 + Math.random() * 0.5,
            transparent: true,
            opacity: 0.5
        });
        const spark = new THREE.Mesh(sparkGeo, sparkMat);
        spark.position.copy(point);
        scene.add(spark);
        
        flowPoints.push({
            mesh: spark,
            start: start.clone(),
            end: end.clone(),
            progress: t,
            speed: (0.001 + Math.random() * 0.003) * (Math.random() > 0.5 ? 1 : -1),
            color: color,
            index: index,
            flicker: true
        });
    }
}

// 初始化连接线
createConnectionLines();

// --- 随机闪光特效（定期在线上产生爆炸光效）-------------------------------
function createFlashEffect() {
    if (products.length < 3) return;
    
    // 随机选择一条线
    const lineIndex = Math.floor(Math.random() * 3);
    let start, end, color;
    
    switch(lineIndex) {
        case 0:
            start = products[0].position.clone();
            end = products[1].position.clone();
            color = products[0].userData.lineColor;
            break;
        case 1:
            start = products[1].position.clone();
            end = products[2].position.clone();
            color = products[1].userData.lineColor;
            break;
        case 2:
            start = products[2].position.clone();
            end = products[0].position.clone();
            color = products[2].userData.lineColor;
            break;
    }
    
    // 随机位置
    const t = Math.random();
    const flashPos = new THREE.Vector3().lerpVectors(start, end, t);
    
    // 主闪光球
    const flashGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const flashMat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 1.5,
        transparent: true,
        opacity: 0.8
    });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.position.copy(flashPos);
    scene.add(flash);
    
    // 周围粒子
    for (let i = 0; i < 6; i++) {
        const particleGeo = new THREE.SphereGeometry(0.05, 6, 6);
        const particleMat = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 1.0,
            transparent: true,
            opacity: 0.6
        });
        const particle = new THREE.Mesh(particleGeo, particleMat);
        particle.position.copy(flashPos);
        
        const angle = (i / 6) * Math.PI * 2;
        const offset = 0.3;
        particle.position.x += Math.cos(angle) * offset;
        particle.position.z += Math.sin(angle) * offset;
        
        scene.add(particle);
        
        // 粒子缩小消失
        gsap.to(particle.scale, {
            x: 0,
            y: 0,
            z: 0,
            duration: 0.8,
            ease: "power2.out",
            onComplete: () => scene.remove(particle)
        });
        
        gsap.to(particle.material, {
            opacity: 0,
            emissiveIntensity: 0,
            duration: 0.8
        });
    }
    
    // 闪光球放大消失
    gsap.to(flash.scale, {
        x: 2,
        y: 2,
        z: 2,
        duration: 0.5,
        ease: "power2.out"
    });
    
    gsap.to(flash.material, {
        opacity: 0,
        emissiveIntensity: 0,
        duration: 0.8,
        onComplete: () => scene.remove(flash)
    });
    
    // 下一次闪光
    setTimeout(createFlashEffect, 1000 + Math.random() * 2000);
}

// 启动闪光特效
setTimeout(createFlashEffect, 2000);

// --- 交互控制变量 --------------------------------------------------------
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let hoveredProduct = null;   // 当前悬停产品
let selectedProduct = null;  // 当前选中产品
let isAnimating = false;    // 动画进行中标志

// UI元素
const loadingScreen = document.getElementById('loading-screen');
const hintEl = document.getElementById('hint');
const panel = document.getElementById('parameter-panel');
const closeBtn = document.getElementById('close-panel');
const specGrid = document.getElementById('spec-grid');
const specDesc = document.getElementById('spec-description');
const panelTitle = document.getElementById('panel-title');
const productCards = document.querySelectorAll('.product-card');
const productPanel = document.getElementById('product-panel');

// 隐藏加载画面
setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 800);
}, 1000);

// --- 鼠标移动（悬停效果）- 动画中和未选定时禁用 --------------------------
function onMouseMove(event) {
    if (isAnimating || selectedProduct || productPanel.style.display !== 'flex') return;
    
    mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
    mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(products);
    
    if (intersects.length > 0) {
        const hit = intersects[0].object;
        
        if (hoveredProduct !== hit) {
            // 恢复上一个悬停产品
            if (hoveredProduct) {
                hoveredProduct.position.copy(hoveredProduct.userData.originalPos);
                hoveredProduct.scale.setScalar(1);
            }
            
            // 高亮当前悬停产品
            hoveredProduct = hit;
            const newPos = hit.userData.originalPos.clone().add(hit.userData.hoverOffset);
            hit.position.copy(newPos);
            hit.scale.setScalar(hit.userData.hoverScale);
            
            hintEl.innerHTML = `<span class="hint-icon">👆</span> ${hit.userData.name} - 点击查看详情`;
        }
    } else {
        if (hoveredProduct) {
            hoveredProduct.position.copy(hoveredProduct.userData.originalPos);
            hoveredProduct.scale.setScalar(1);
            hoveredProduct = null;
            
            hintEl.innerHTML = `<span class="hint-icon">👆</span> 点击产品：3D展示 & 详细参数`;
        }
    }
}

// --- 鼠标点击（开始动画）-----------------------------------------------
function onMouseClick(event) {
    if (isAnimating || selectedProduct) return;
    
    mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
    mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(products);
    
    if (intersects.length > 0) {
        const clicked = intersects[0].object;
        focusProductWithAnimation(clicked);
    }
}

// --- GSAP聚焦动画 ----------------------------------------------------
function focusProductWithAnimation(product) {
    if (isAnimating || selectedProduct) return;
    
    // 清除悬停状态
    if (hoveredProduct) {
        hoveredProduct.position.copy(hoveredProduct.userData.originalPos);
        hoveredProduct.scale.setScalar(1);
        hoveredProduct = null;
    }
    
    isAnimating = true;
    selectedProduct = product;
    controls.enabled = false;  // 禁用控制器
    
    hintEl.innerHTML = `<span class="hint-icon">🎬</span> ${product.userData.name} - 移动中...`;
    
    panel.classList.remove('show');  // 隐藏参数面板
    
    const targetPosition = product.userData.frontPos.clone();
    const targetRotation = product.userData.frontRot.clone();
    
    // 位置动画
    gsap.to(product.position, {
        x: targetPosition.x,
        y: targetPosition.y,
        z: targetPosition.z,
        duration: 1.2,
        ease: "power3.out"
    });
    
    // 旋转动画
    gsap.to(product.rotation, {
        x: targetRotation.x,
        y: targetRotation.y,
        z: targetRotation.z,
        duration: 1.2,
        ease: "power3.out"
    });
    
    // 缩放动画
    gsap.to(product.scale, {
        x: 1.3,
        y: 1.3,
        z: 1.3,
        duration: 1.2,
        ease: "power3.out"
    });
    
    // 动画完成
    gsap.delayedCall(1.2, () => {
        isAnimating = false;
        
        // 显示产品卡片面板
        productPanel.style.display = 'flex';
        
        // 只显示选中的卡片，其他隐藏
        productCards.forEach(card => {
            if (card.dataset.product === product.userData.id) {
                card.style.display = 'block';
                card.classList.add('active');
            } else {
                card.style.display = 'none';
            }
        });
        
        // 显示参数面板
        showParameterPanel(product);
        hintEl.innerHTML = `<span class="hint-icon">📋</span> ${product.userData.name} - 详细参数显示中`;
    });
}

// --- 显示参数面板 ----------------------------------------------------
function showParameterPanel(product) {
    panelTitle.textContent = `${product.userData.name} - 详细规格`;
    
    // 生成规格HTML
    let specsHTML = '';
    product.userData.specs.forEach(spec => {
        specsHTML += `
            <div class="spec-card">
                <div class="spec-label">${spec.label}</div>
                <div class="spec-value">${spec.value}</div>
            </div>
        `;
    });
    specGrid.innerHTML = specsHTML;
    
    // 设置描述文本
    specDesc.textContent = product.userData.description;
    
    // 显示面板
    panel.classList.add('show');
}

// --- 关闭面板并重置 --------------------------------------------------
function closePanelAndReset() {
    if (isAnimating) return;
    
    panel.classList.remove('show');  // 隐藏参数面板
    
    productPanel.style.display = 'none';  // 隐藏产品卡片面板
    
    // 重置所有卡片
    productCards.forEach(card => {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
        card.classList.remove('active');
    });
    
    if (selectedProduct) {
        isAnimating = true;
        
        // 恢复到原始位置
        gsap.to(selectedProduct.position, {
            x: selectedProduct.userData.originalPos.x,
            y: selectedProduct.userData.originalPos.y,
            z: selectedProduct.userData.originalPos.z,
            duration: 1.0,
            ease: "power3.out"
        });
        
        gsap.to(selectedProduct.rotation, {
            x: selectedProduct.userData.originalRot.x,
            y: selectedProduct.userData.originalRot.y,
            z: selectedProduct.userData.originalRot.z,
            duration: 1.0,
            ease: "power3.out"
        });
        
        gsap.to(selectedProduct.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 1.0,
            ease: "power3.out"
        });
        
        gsap.delayedCall(1.0, () => {
            selectedProduct = null;
            isAnimating = false;
            controls.enabled = true;
            hintEl.innerHTML = `<span class="hint-icon">👆</span> 点击产品：3D展示 & 详细参数`;
        });
    } else {
        controls.enabled = true;
    }
}

// --- 产品卡片点击事件 ------------------------------------------------
productCards.forEach(card => {
    card.addEventListener('click', () => {
        if (isAnimating) return;
        
        const productId = card.dataset.product;
        const product = products.find(p => p.userData.id === productId);
        if (product) {
            focusProductWithAnimation(product);
        }
    });
});

// --- 关闭按钮事件 ----------------------------------------------------
closeBtn.addEventListener('click', closePanelAndReset);

// --- 注册鼠标事件 ----------------------------------------------------
renderer.domElement.addEventListener('mousemove', onMouseMove);
renderer.domElement.addEventListener('click', onMouseClick);

// --- 动画循环（流动粒子效果）-----------------------------------------
function animate() {
    requestAnimationFrame(animate);
    
    if (controls.enabled && !isAnimating) {
        controls.update();
    }
    
    // 更新流动粒子位置
    flowPoints.forEach(item => {
        item.progress += item.speed;
        if (item.progress > 1) item.progress = 0;
        if (item.progress < 0) item.progress = 1;
        
        const pos = new THREE.Vector3().lerpVectors(item.start, item.end, item.progress);
        item.mesh.position.copy(pos);
        
        // 闪烁效果
        if (item.flicker) {
            const intensity = 0.3 + Math.sin(Date.now() * 0.005 + item.progress * 10) * 0.3;
            item.mesh.material.emissiveIntensity = intensity;
            item.mesh.material.opacity = 0.4 + intensity * 0.3;
        }
    });
    
    // 星空旋转
    stars.rotation.y += 0.0002;
    stars.rotation.x += 0.0001;
    
    renderer.render(scene, camera);
}

animate();

// --- 窗口大小自适应 --------------------------------------------------
window.addEventListener('resize', onWindowResize);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}