// Educational Pathway Flowchart JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Get all flowchart nodes
    const nodes = document.querySelectorAll('.flowchart-node');
    
    // Add click handlers for nodes
    nodes.forEach(node => {
        node.addEventListener('click', function() {
            handleNodeClick(this);
        });
        
        // Add hover effects with additional animations
        node.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.zIndex = '10';
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
    
    // Add animation on page load
    animateNodesOnLoad();
    
    // Add stream highlighting functionality
    addStreamHighlighting();
});

function handleNodeClick(node) {
    // Add a pulse animation
    node.style.animation = 'pulse 0.6s ease-in-out';
    
    // Remove animation after it completes
    setTimeout(() => {
        node.style.animation = '';
    }, 600);
    
    // You can add more click functionality here
    console.log('Node clicked:', node.querySelector('h3').textContent);
}

function animateNodesOnLoad() {
    const nodes = document.querySelectorAll('.flowchart-node');
    const connectingLines = document.querySelectorAll('.connecting-line');
    
    // Initially hide all nodes and lines
    nodes.forEach(node => {
        node.style.opacity = '0';
        node.style.transform = 'translateY(20px)';
    });
    
    connectingLines.forEach(line => {
        line.style.opacity = '0';
    });
    
    // Animate nodes and lines in sequence
    let delay = 0;
    const elements = document.querySelectorAll('.flowchart-node, .connecting-line');
    
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
        
        delay += 200; // 200ms delay between each element
    });
}

function addStreamHighlighting() {
    const streamNodes = {
        science: [],
        commerce: [],
        arts: []
    };
    
    // Categorize nodes by stream (simplified logic)
    const nodes = document.querySelectorAll('.flowchart-node');
    nodes.forEach(node => {
        const title = node.querySelector('h3').textContent.toLowerCase();
        
        if (title.includes('science') || title.includes('tech') || title.includes('mbbs') || title.includes('engineer') || title.includes('doctor')) {
            streamNodes.science.push(node);
        } else if (title.includes('commerce') || title.includes('b.com') || title.includes('bba') || title.includes('accountant') || title.includes('manager') || title.includes('mba')) {
            streamNodes.commerce.push(node);
        } else if (title.includes('arts') || title.includes('b.a') || title.includes('bsw') || title.includes('lawyer') || title.includes('designer')) {
            streamNodes.arts.push(node);
        }
    });
    
    // Add stream highlighting on hover
    Object.keys(streamNodes).forEach(stream => {
        streamNodes[stream].forEach(node => {
            node.addEventListener('mouseenter', function() {
                highlightStream(stream, streamNodes);
            });
            
            node.addEventListener('mouseleave', function() {
                clearHighlight(streamNodes);
            });
        });
    });
}

function highlightStream(stream, streamNodes) {
    // Dim all nodes first
    const allNodes = document.querySelectorAll('.flowchart-node');
    allNodes.forEach(node => {
        node.style.opacity = '0.3';
    });
    
    // Highlight the selected stream
    streamNodes[stream].forEach(node => {
        node.style.opacity = '1';
        node.style.boxShadow = '0 0 20px rgba(129, 178, 154, 0.6)';
    });
}

function clearHighlight(streamNodes) {
    const allNodes = document.querySelectorAll('.flowchart-node');
    allNodes.forEach(node => {
        node.style.opacity = '1';
        node.style.boxShadow = '';
    });
}

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-fade-in-up {
        animation: fadeInUp 0.6s ease-out;
    }
`;
document.head.appendChild(style);

// Add intersection observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
        }
    });
}, observerOptions);

// Observe all levels for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const levels = document.querySelectorAll('.level');
    levels.forEach(level => {
        observer.observe(level);
    });
});
 // Current active section
        let currentSection = 'overview';

        // Show detail section
        function showDetail(stream) {
            // Hide overview
            document.getElementById('overview').style.display = 'none';
            
            // Show selected detail section
            document.getElementById(stream + '-detail').classList.add('active');
            
            currentSection = stream;
            updateBreadcrumbs();
            updateProgressBar();
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Show overview
        function showOverview() {
            // Hide all detail sections
            const detailSections = document.querySelectorAll('.detail-section');
            detailSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show overview
            document.getElementById('overview').style.display = 'block';
            
            currentSection = 'overview';
            updateBreadcrumbs();
            updateProgressBar();
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Update breadcrumbs
        function updateBreadcrumbs() {
            const breadcrumbs = document.getElementById('breadcrumbs');
            
            if (currentSection === 'overview') {
                breadcrumbs.innerHTML = '<span class="breadcrumb-item" onclick="showOverview()">Home</span>';
            } else {
                const streamNames = {
                    'science': 'Science Stream',
                    'commerce': 'Commerce Stream',
                    'vocational': 'Vocational Courses',
                    'diploma': 'Diploma Programs'
                };
                
                breadcrumbs.innerHTML = `
                    <span class="breadcrumb-item" onclick="showOverview()">Home</span>
                    <span class="breadcrumb-separator">›</span>
                    <span class="breadcrumb-item">${streamNames[currentSection]}</span>
                `;
            }
        }

        // Update progress bar
        function updateProgressBar() {
            const progressBar = document.getElementById('progressBar');
            
            if (currentSection === 'overview') {
                progressBar.style.width = '25%';
            } else {
                progressBar.style.width = '100%';
            }
        }

        // Smooth scroll progress indicator
        window.addEventListener('scroll', () => {
            if (currentSection !== 'overview') return;
            
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('progressBar').style.width = Math.min(scrolled, 25) + '%';
        });

        // Card hover effects
        document.querySelectorAll('.stream-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateBreadcrumbs();
            updateProgressBar();
        });

        // Handle browser back/forward buttons
        window.addEventListener('popstate', function(event) {
            if (event.state && event.state.section) {
                if (event.state.section === 'overview') {
                    showOverview();
                } else {
                    showDetail(event.state.section);
                }
            }
        });

        // Push state for navigation
        function pushState(section) {
            history.pushState({section: section}, '', `#${section}`);
        }

        // Enhanced show functions with history
        const originalShowDetail = showDetail;
        const originalShowOverview = showOverview;

        showDetail = function(stream) {
            originalShowDetail(stream);
            pushState(stream);
        };

        showOverview = function() {
            originalShowOverview();
            pushState('overview');
        };