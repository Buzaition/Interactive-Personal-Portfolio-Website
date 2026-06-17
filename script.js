
// Initialize Lucide Icons
lucide.createIcons();

// --- Nav Link and Logo Letter Wrapping Logic ---
function wrapTextInSpans(selector) {
  const elements = document.querySelectorAll(selector);
  elements.forEach(element => {
    const text = element.textContent;
    element.textContent = ''; // Clear original text

    text.trim().split('').forEach((char, index) => {
      const span = document.createElement('span');
      // Set the index as a CSS variable for staggered animation
      span.style.setProperty('--i', index);
      span.classList.add('letter');
      // Handle spaces specially so they don't get animated
      span.textContent = char === ' ' ? '\u00A0' : char;
      element.appendChild(span);
    });
  });
}

// --- Logo Ripple Effect Logic (UPDATED) ---
function setupLogoRippleEffect() {
  const logoElement = document.getElementById('neon-buzaition');
  if (!logoElement) return;

  // Use mouseover/mouseout on the container, but check event.target inside the handler
  logoElement.addEventListener('mouseover', handleLogoMouseOver);
  logoElement.addEventListener('mouseout', handleLogoMouseOut);
}

function handleLogoMouseOver(event) {
  // Only proceed if the target is one of the letters
  if (event.target.classList.contains('letter')) {
    const letters = Array.from(event.currentTarget.querySelectorAll('.letter'));
    const hoveredLetter = event.target;
    const index = letters.indexOf(hoveredLetter);

    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i];
      const diff = Math.abs(i - index);

      if (diff === 0) {
        // Hovered letter: -2px translate Y and 1.2x scale
        letter.style.transform = 'translateY(-2px) scale(1.2)';
      } else if (diff === 1) {
        // Immediate neighbors: -1px translate Y
        letter.style.transform = 'translateY(-1px) scale(1.0)';
      } else {
        // All others: 0px translate Y and 1.0x scale
        letter.style.transform = 'translateY(0) scale(1.0)';
      }
    }
  }
}

function handleLogoMouseOut(event) {
  // Check if the mouse is truly leaving the container (the span#neon-buzaition)
  // Use currentTarget which is the container, and relatedTarget which is where the mouse is moving to
  if (event.relatedTarget && event.currentTarget.contains(event.relatedTarget)) {
    return;
  }

  // Clear all transforms (resets to default 0px Y and 1.0 scale)
  event.currentTarget.querySelectorAll('.letter').forEach(letter => {
    letter.style.transform = 'translateY(0) scale(1.0)';
  });
}

// --- Typewriter Animation Logic (NEW) ---
function setupTypewriterAnimation() {
  const roleElement = document.getElementById('role-text');
  if (!roleElement) return;

  // List of roles (starting with the current text content)
  const initialRole = "Software Developer";
  const roles = [
    initialRole,
    "Database Developer",
    "Cloud Developer",
    "DevOps Engineer",
    "Data Scientist",
    "ML Engineer",
    "AI Developer",
    "Desktop App Developer",
    "Mobile App Developer",
    "Web Developer"
  ];

  let roleIndex = 0;
  let charIndex = initialRole.length;
  let isDeleting = true;

  // Configuration for timing
  const TYPING_SPEED = 90;
  const DELETING_SPEED = 60;
  const PAUSE_TIME = 1500;

  function animateText() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // DELETE PHASE
      roleElement.textContent = currentRole.substring(0, charIndex);
      charIndex--;

      if (charIndex < 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        // Ensure the new role is set before typing starts
        roleElement.textContent = roles[roleIndex].substring(0, 0);
        charIndex = 0;
        setTimeout(animateText, TYPING_SPEED * 3); // Longer pause before typing
      } else {
        setTimeout(animateText, DELETING_SPEED);
      }

    } else {
      // TYPING PHASE
      roleElement.textContent = currentRole.substring(0, charIndex);
      charIndex++;

      if (charIndex > currentRole.length) {
        isDeleting = true;
        setTimeout(animateText, PAUSE_TIME);
      } else {
        setTimeout(animateText, TYPING_SPEED);
      }
    }
  }

  // Start the cycle (begins by deleting the initial text)
  setTimeout(() => {
    animateText();
  }, PAUSE_TIME);
}

// --- Three.js Background Logic (Existing) ---
function initThreeJS() {
  const container = document.getElementById('three-bg');
  if (!container) return;

  let camera, scene, renderer;
  let particles, particleCount = 200;
  let mouseX = 0, mouseY = 0;
  let windowHalfX = container.clientWidth / 2;
  let windowHalfY = container.clientHeight / 2;

  function init() {
    // Setup Camera
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 1, 1000);
    camera.position.z = 100;

    // Setup Scene
    scene = new THREE.Scene();

    // Create Particles
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];
    const color = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      // Position: Randomly distributed in a 3D box
      positions.push(Math.random() * 200 - 100); // x
      positions.push(Math.random() * 200 - 100); // y
      positions.push(Math.random() * 200 - 100); // z

      // Color: Teal/Cyan
      color.set(0x2dd4bf);
      colors.push(color.r, color.g, color.b);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Setup Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Event Listeners
    window.addEventListener('resize', onWindowResize, false);
    document.addEventListener('mousemove', onDocumentMouseMove, false);
  }

  function onWindowResize() {
    if (container.parentElement) {
      windowHalfX = container.clientWidth / 2;
      windowHalfY = container.clientHeight / 2;

      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(container.clientWidth, container.clientHeight);
    }
  }

  function onDocumentMouseMove(event) {
    // Get mouse position relative to the container
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX = (x - windowHalfX) * 0.5;
    mouseY = (y - windowHalfY) * 0.5;
  }

  function animate() {
    requestAnimationFrame(animate);
    render();
  }

  function render() {
    // Gentle camera movement based on mouse
    camera.position.x += (mouseX / 5 - camera.position.x) * .05;
    camera.position.y += (-mouseY / 5 - camera.position.y) * .05;
    camera.lookAt(scene.position);

    // Particle movement (subtle rotation)
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0001;

    renderer.render(scene, camera);
  }

  init();
  animate();
}

// --- LLM Constants and State (Existing) ---
const API_KEY = ""; // Placeholder, key is provided by the environment
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=" + API_KEY;
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000;
let currentProjectContext = {};

// --- Utility Functions for Gemini API Calls (Existing) ---

async function retryFetch(url, options) {
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return response;
      }

      if (response.status === 429 || response.status >= 500) {
        if (i < MAX_RETRIES - 1) {
          const delay = BASE_DELAY_MS * Math.pow(2, i) + Math.random() * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
      }
      throw new Error(`API failed with status: ${response.status} ${response.statusText}`);

    } catch (error) {
      if (i === MAX_RETRIES - 1) {
        throw new Error(`Fetch failed after ${MAX_RETRIES} attempts: ${error.message}`);
      }
      const delay = BASE_DELAY_MS * Math.pow(2, i) + Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

async function callGeminiApi(userPrompt, systemInstruction = "") {
  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
  };

  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  };

  const response = await retryFetch(API_URL, options);
  const result = await response.json();

  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    console.error("Gemini API Response Error:", result);
    throw new Error("Could not extract generated text from API response.");
  }

  return text;
}

// --- LLM Refinement Logic (Existing) ---

function getSystemPrompt(goal) {
  switch (goal) {
    case 'pitch':
      return "Act as an expert software marketer. Summarize the provided project details into a powerful, concise, 1-2 sentence elevator pitch. Focus on the value proposition and key technology.";
    case 'technical':
      return "Act as a technical interviewer. Expand the provided project description to focus heavily on 3-4 specific technical challenges faced, the architectural decisions made, and the resulting engineering solutions. Use bullet points.";
    case 'recruiter':
      return "Act as a career coach. Draft a professional, one-paragraph summary of the project suitable for a hiring manager or recruiter. Highlight the project's impact and the most relevant, marketable skills used (e.g., scalability, performance, specific frameworks).";
    default:
      return "Summarize the provided project details.";
  }
}

async function refineProjectDescription() {
  const goal = document.getElementById('refinement-goal').value;
  const outputTextElement = document.getElementById('output-text');
  const loadingIndicator = document.getElementById('loading-indicator');
  const errorMessage = document.getElementById('error-message');
  const generateButton = document.getElementById('generate-button');

  outputTextElement.textContent = '';
  errorMessage.classList.add('hidden');
  loadingIndicator.classList.remove('hidden');
  generateButton.disabled = true;
  generateButton.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 mr-2 animate-spin"></i> Generating...';
  lucide.createIcons();

  const { name, tech, description } = currentProjectContext;
  const systemInstruction = getSystemPrompt(goal);
  const userPrompt = `Project Name: ${name}\nTechnologies: ${tech}\nOriginal Description: ${description}`;

  try {
    const refinedText = await callGeminiApi(userPrompt, systemInstruction);
    outputTextElement.textContent = refinedText;
  } catch (e) {
    errorMessage.textContent = `Error generating content: ${e.message}. Please check console for details.`;
    errorMessage.classList.remove('hidden');
    outputTextElement.textContent = "Generation failed.";
  } finally {
    loadingIndicator.classList.add('hidden');
    generateButton.disabled = false;
    generateButton.innerHTML = '<i data-lucide="send" class="w-5 h-5 mr-2"></i> Generate Refined Text';
    lucide.createIcons();
  }
}

// --- Modal Control (Existing) ---

function showRefineModal(name, tech, description) {
  currentProjectContext = { name, tech, description };

  document.getElementById('project-name').textContent = name;
  document.getElementById('project-tech').textContent = tech;
  document.getElementById('project-original-desc').textContent = description;

  // Reset output area
  document.getElementById('output-text').textContent = "Select a goal and click 'Generate' to see the AI-powered refinement here.";
  document.getElementById('error-message').classList.add('hidden');
  document.getElementById('loading-indicator').classList.add('hidden');

  document.getElementById('refine-modal').classList.remove('hidden');
  document.getElementById('refine-modal').classList.add('flex');
  lucide.createIcons(); // Re-render icons in modal
}

function hideRefineModal() {
  document.getElementById('refine-modal').classList.add('hidden');
  document.getElementById('refine-modal').classList.remove('flex');
}

// --- Project Filtering Logic (Existing) ---

function setupProjectFiltering() {
  const filterButtons = document.querySelectorAll('.filter-button');
  const projects = document.querySelectorAll('.project-card');

  // Find all project cards and attach categories
  const projectData = [
    { id: 1, element: projects[0], categories: ['frontend', 'backend'] },
    { id: 2, element: projects[1], categories: ['backend', 'frontend'] },
    { id: 3, element: projects[2], categories: ['devops', 'backend'] },
    { id: 4, element: projects[3], categories: ['frontend'] },
  ];

  // Function to handle filtering
  const filterProjects = (filter) => {
    filterButtons.forEach(btn => btn.classList.remove('active'));

    // Set active class on the clicked button
    const activeButton = document.querySelector(`.filter-button[data-filter="${filter}"]`);
    if (activeButton) {
      activeButton.classList.add('active');
    }

    projects.forEach(project => {
      project.style.display = 'none';
    });

    projectData.forEach(item => {
      const isMatch = filter === 'all' || item.categories.includes(filter);
      if (isMatch) {
        item.element.style.display = 'block';
      }
    });
  };

  // Attach click listeners to buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      filterProjects(filter);
    });
  });

  // Initial load filter (to show all projects)
  filterProjects('all');
}

// Wait for the window to load before setting up interactivity
window.onload = function () {
  // Apply the letter wrapping for both nav links and logo
  wrapTextInSpans('.nav-link');
  wrapTextInSpans('#neon-buzaition');

  setupLogoRippleEffect();
  setupProjectFiltering();
  setupTypewriterAnimation(); // START THE NEW ANIMATION
  initThreeJS();
};
