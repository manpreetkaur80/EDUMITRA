let currentStream = 'science';
        let guidedMode = {};
        let currentStage = {};
        
        // Stream data
        const streamData = {
            commerce: {
                'accounts-business': {
                    name: "Accounts & Business Studies",
                    description: "Foundation for business and financial careers",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Financial Analysis", "Business Acumen", "Accounting Principles"],
                    requirements: ["Mathematical aptitude", "Interest in business", "Attention to detail"]
                },
                'economics-math': {
                    name: "Economics & Mathematics",
                    description: "Analytical approach to business and economics",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Economic Analysis", "Mathematical Modeling", "Statistical Reasoning"],
                    requirements: ["Strong math skills", "Logical thinking", "Interest in economic trends"]
                },
                'entrepreneurship': {
                    name: "Entrepreneurship",
                    description: "Innovation and business development focus",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Innovation", "Risk Assessment", "Business Planning"],
                    requirements: ["Creative thinking", "Leadership qualities", "Problem-solving mindset"]
                },
                'bcom': {
                    name: "B.Com (Commerce)",
                    description: "Bachelor of Commerce - comprehensive business education",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-8 LPA",
                    skills: ["Accounting", "Finance", "Business Management"],
                    requirements: ["Commerce background", "Basic math skills", "Business interest"]
                },
                'bba': {
                    name: "BBA (Business Administration)",
                    description: "Bachelor of Business Administration",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-10 LPA",
                    skills: ["Management", "Leadership", "Strategic Thinking"],
                    requirements: ["Any stream in 12th", "Communication skills", "Leadership potential"]
                },
                'ca-cs-cma': {
                    name: "CA / CS / CMA",
                    description: "Professional courses in Chartered Accountancy",
                    duration: "3-5 years",
                    difficulty: "Hard",
                    salary: "₹6-25 LPA",
                    skills: ["Advanced Accounting", "Audit", "Legal Knowledge"],
                    requirements: ["Commerce background", "Dedication", "Analytical skills"]
                },
                'becon': {
                    name: "B.Econ (Economics)",
                    description: "Bachelor of Economics",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹4-12 LPA",
                    skills: ["Economic Analysis", "Research", "Policy Understanding"],
                    requirements: ["Interest in economics", "Mathematical aptitude", "Analytical thinking"]
                },
                'llb-commerce': {
                    name: "LLB (Law)",
                    description: "Bachelor of Laws",
                    duration: "3-5 years",
                    difficulty: "Hard",
                    salary: "₹4-20 LPA",
                    skills: ["Legal Knowledge", "Argumentation", "Research"],
                    requirements: ["Any stream", "Communication skills", "Logical reasoning"]
                },
                'chartered-accountant': {
                    name: "Chartered Accountant",
                    description: "Financial expert and auditor",
                    salary: "₹8-50 LPA",
                    growth: "Excellent",
                    skills: ["Financial Reporting", "Audit", "Tax Planning"],
                    requirements: ["CA qualification", "Professional training", "Ethical standards"]
                },
                'business-analyst': {
                    name: "Business Analyst",
                    description: "Analyze business processes and recommend improvements",
                    salary: "₹5-20 LPA",
                    growth: "Excellent",
                    skills: ["Data Analysis", "Process Mapping", "Strategic Thinking"],
                    requirements: ["Business degree", "Analytical skills", "Communication"]
                },
                'financial-advisor': {
                    name: "Financial Advisor",
                    description: "Provide financial planning and investment advice",
                    salary: "₹4-15 LPA",
                    growth: "Good",
                    skills: ["Investment Knowledge", "Client Relations", "Financial Planning"],
                    requirements: ["Finance degree", "Certification", "Trust-building"]
                },
                'entrepreneur': {
                    name: "Entrepreneur",
                    description: "Start and manage your own business",
                    salary: "₹Variable",
                    growth: "High Risk/High Reward",
                    skills: ["Innovation", "Risk Management", "Leadership"],
                    requirements: ["Business acumen", "Risk tolerance", "Capital/Investment"]
                },
                'investment-banker': {
                    name: "Investment Banker",
                    description: "Facilitate capital raising and M&A transactions",
                    salary: "₹8-40 LPA",
                    growth: "Excellent",
                    skills: ["Financial Modeling", "Deal Structuring", "Client Management"],
                    requirements: ["Finance degree", "Analytical skills", "High stress tolerance"]
                },
                'corporate-lawyer': {
                    name: "Corporate Lawyer",
                    description: "Legal advisor for businesses",
                    salary: "₹6-30 LPA",
                    growth: "Good",
                    skills: ["Corporate Law", "Contract Drafting", "Negotiation"],
                    requirements: ["LLB degree", "Bar enrollment", "Corporate law knowledge"]
                },
                'mba': {
                    name: "MBA (Master of Business)",
                    description: "Advanced business management degree",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Strategic Management", "Leadership", "Business Analytics"],
                    requirements: ["Bachelor's degree", "CAT/GMAT", "Work experience preferred"]
                },
                'mcom': {
                    name: "M.Com",
                    description: "Master of Commerce",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Commerce", "Research", "Specialization"],
                    requirements: ["B.Com degree", "Academic excellence", "Research interest"]
                },
                'cfa': {
                    name: "CFA (Chartered Financial Analyst)",
                    description: "Global investment management certification",
                    duration: "2-4 years",
                    difficulty: "Hard",
                    skills: ["Investment Analysis", "Portfolio Management", "Financial Modeling"],
                    requirements: ["Bachelor's degree", "Work experience", "Passing CFA exams"]
                },
                'llm-commerce': {
                    name: "LLM (Master of Law)",
                    description: "Advanced legal studies",
                    duration: "1-2 years",
                    difficulty: "Medium",
                    skills: ["Specialized Law", "Legal Research", "Academic Writing"],
                    requirements: ["LLB degree", "Legal practice experience", "Academic merit"]
                },
                'ca-final': {
                    name: "CA Final + Specialization",
                    description: "Complete CA qualification with specialization",
                    duration: "1-2 years",
                    difficulty: "Hard",
                    skills: ["Expert Accounting", "Specialized Audit", "Consulting"],
                    requirements: ["CA Intermediate", "Articleship", "Final exam clearance"]
                }
            },
            arts: {
                'history-polsci': {
                    name: "History & Political Science",
                    description: "Understanding society, governance, and historical patterns",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Critical Analysis", "Historical Research", "Political Understanding"],
                    requirements: ["Interest in history", "Analytical thinking", "Reading comprehension"]
                },
                'psychology-sociology': {
                    name: "Psychology & Sociology",
                    description: "Study of human behavior and social structures",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Human Psychology", "Social Analysis", "Research Methods"],
                    requirements: ["Interest in human behavior", "Empathy", "Observational skills"]
                },
                'literature-languages': {
                    name: "Literature & Languages",
                    description: "Language mastery and literary analysis",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Language Proficiency", "Creative Writing", "Literary Analysis"],
                    requirements: ["Love for languages", "Creative expression", "Communication skills"]
                },
                'philosophy-economics': {
                    name: "Philosophy & Economics",
                    description: "Ethical reasoning and economic understanding",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Logical Reasoning", "Economic Analysis", "Ethical Thinking"],
                    requirements: ["Abstract thinking", "Logical reasoning", "Interest in ideas"]
                },
                'ba-liberal-arts': {
                    name: "B.A (Liberal Arts)",
                    description: "Broad-based education in humanities and social sciences",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-8 LPA",
                    skills: ["Critical Thinking", "Communication", "Cultural Awareness"],
                    requirements: ["Arts background", "Reading skills", "Cultural interest"]
                },
                'bsw': {
                    name: "BSW (Social Work)",
                    description: "Bachelor of Social Work",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹2-6 LPA",
                    skills: ["Community Engagement", "Counseling", "Social Research"],
                    requirements: ["Empathy", "Communication skills", "Social awareness"]
                },
                'bfa': {
                    name: "BFA (Fine Arts)",
                    description: "Bachelor of Fine Arts",
                    duration: "3-4 years",
                    difficulty: "Medium",
                    salary: "₹3-12 LPA",
                    skills: ["Artistic Skills", "Creativity", "Visual Communication"],
                    requirements: ["Artistic talent", "Portfolio", "Creative mindset"]
                },
                'llb-arts': {
                    name: "LLB (Law)",
                    description: "Bachelor of Laws",
                    duration: "3-5 years",
                    difficulty: "Hard",
                    salary: "₹4-20 LPA",
                    skills: ["Legal Knowledge", "Argumentation", "Research"],
                    requirements: ["Any stream", "Communication skills", "Logical reasoning"]
                },
                'bjournalism': {
                    name: "B.Journalism",
                    description: "Bachelor of Journalism and Mass Communication",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-10 LPA",
                    skills: ["Writing", "Media Production", "Communication"],
                    requirements: ["Communication skills", "Current affairs knowledge", "Writing ability"]
                },
                'bpsychology': {
                    name: "B.Psychology",
                    description: "Bachelor of Psychology",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-8 LPA",
                    skills: ["Human Psychology", "Research", "Counseling"],
                    requirements: ["Interest in human behavior", "Empathy", "Scientific approach"]
                },
                'lawyer-advocate': {
                    name: "Lawyer/Advocate",
                    description: "Legal representation and counsel",
                    salary: "₹5-30 LPA",
                    growth: "Good",
                    skills: ["Legal Expertise", "Argumentation", "Client Relations"],
                    requirements: ["LLB degree", "Bar enrollment", "Communication skills"]
                },
                'journalist-writer': {
                    name: "Journalist/Writer",
                    description: "News reporting and content creation",
                    salary: "₹3-15 LPA",
                    growth: "Good",
                    skills: ["Writing", "Research", "Media Relations"],
                    requirements: ["Journalism degree", "Writing portfolio", "Current affairs knowledge"]
                },
                'social-worker': {
                    name: "Social Worker",
                    description: "Community development and social services",
                    salary: "₹2-8 LPA",
                    growth: "Stable",
                    skills: ["Community Engagement", "Counseling", "Program Management"],
                    requirements: ["BSW degree", "Empathy", "Field experience"]
                },
                'graphic-designer': {
                    name: "Graphic Designer",
                    description: "Visual communication and design",
                    salary: "₹3-12 LPA",
                    growth: "Good",
                    skills: ["Design Software", "Creativity", "Visual Communication"],
                    requirements: ["BFA degree", "Design portfolio", "Software skills"]
                },
                'psychologist': {
                    name: "Psychologist",
                    description: "Mental health counseling and therapy",
                    salary: "₹4-15 LPA",
                    growth: "Good",
                    skills: ["Psychological Assessment", "Therapy", "Research"],
                    requirements: ["Psychology degree", "Clinical training", "Licensing"]
                },
                'civil-services-officer': {
                    name: "Civil Services Officer",
                    description: "Government administration and public service",
                    salary: "₹7-20 LPA",
                    growth: "Excellent",
                    skills: ["Public Administration", "Policy Making", "Leadership"],
                    requirements: ["Bachelor's degree", "UPSC qualification", "Leadership qualities"]
                },
                'ma': {
                    name: "M.A (Masters in Arts)",
                    description: "Advanced studies in humanities subjects",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Research", "Specialization", "Academic Writing"],
                    requirements: ["B.A degree", "Academic excellence", "Research interest"]
                },
                'llm-arts': {
                    name: "LLM (Master of Law)",
                    description: "Advanced legal studies",
                    duration: "1-2 years",
                    difficulty: "Medium",
                    skills: ["Specialized Law", "Legal Research", "Academic Writing"],
                    requirements: ["LLB degree", "Legal practice experience", "Academic merit"]
                },
                'msw': {
                    name: "MSW (Master of Social Work)",
                    description: "Advanced social work practice",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Social Work", "Policy Analysis", "Research"],
                    requirements: ["BSW degree", "Field experience", "Social commitment"]
                },
                'mfa': {
                    name: "MFA (Master of Fine Arts)",
                    description: "Advanced artistic studies",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Art Techniques", "Artistic Research", "Teaching"],
                    requirements: ["BFA degree", "Portfolio", "Artistic excellence"]
                },
                'upsc-preparation': {
                    name: "UPSC Preparation",
                    description: "Civil services examination preparation",
                    duration: "1-3 years",
                    difficulty: "Hard",
                    skills: ["General Knowledge", "Current Affairs", "Interview Skills"],
                    requirements: ["Bachelor's degree", "Dedication", "Current affairs knowledge"]
                }
            },
            vocational: {
                'class12-vocational': {
                    name: "Class 12 (Vocational)",
                    description: "Vocational education with practical skills focus",
                    duration: "2 years",
                    difficulty: "Easy",
                    skills: ["Technical Skills", "Practical Knowledge", "Industry Exposure"],
                    requirements: ["Basic education", "Interest in practical work", "Hands-on learning preference"]
                },
                'class10-iti': {
                    name: "Class 10 + ITI",
                    description: "Industrial Training Institute programs",
                    duration: "1-2 years",
                    difficulty: "Easy",
                    skills: ["Trade Skills", "Equipment Operation", "Safety Protocols"],
                    requirements: ["Class 10 completion", "Physical fitness", "Technical aptitude"]
                },
                'skill-development': {
                    name: "Skill Development Programs",
                    description: "Government and private skill development initiatives",
                    duration: "3 months - 1 year",
                    difficulty: "Easy",
                    skills: ["Specific Trade Skills", "Certification", "Employment Readiness"],
                    requirements: ["Basic literacy", "Interest in specific skill", "Age requirements vary"]
                },
                'diploma-engineering': {
                    name: "Diploma in Engineering",
                    description: "3-year technical diploma in various engineering fields",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹2-8 LPA",
                    skills: ["Technical Knowledge", "Problem Solving", "Practical Skills"],
                    requirements: ["Class 10/12", "Entrance exam", "Technical aptitude"]
                },
                'hotel-management': {
                    name: "Hotel Management",
                    description: "Hospitality and tourism management",
                    duration: "1-3 years",
                    difficulty: "Medium",
                    salary: "₹2-10 LPA",
                    skills: ["Hospitality", "Customer Service", "Management"],
                    requirements: ["Communication skills", "Personality development", "Service orientation"]
                },
                'pharmacy-technician': {
                    name: "Pharmacy Technician",
                    description: "Diploma in Pharmacy (D.Pharma)",
                    duration: "2 years",
                    difficulty: "Medium",
                    salary: "₹2-6 LPA",
                    skills: ["Drug Knowledge", "Medical Terminology", "Patient Care"],
                    requirements: ["Class 12 (Science)", "Pharmacy entrance", "Detail orientation"]
                },
                'animation-design': {
                    name: "Animation & Design",
                    description: "Visual effects and graphic design programs",
                    duration: "6 months - 2 years",
                    difficulty: "Medium",
                    salary: "₹3-12 LPA",
                    skills: ["Creative Software", "Visual Design", "Storytelling"],
                    requirements: ["Creative aptitude", "Computer skills", "Portfolio development"]
                },
                'nsdc-skill-programs': {
                    name: "NSDC Skill Programs",
                    description: "National Skill Development Corporation certified courses",
                    duration: "3-12 months",
                    difficulty: "Easy",
                    salary: "₹2-5 LPA",
                    skills: ["Industry-specific Skills", "Quality Standards", "Workplace Readiness"],
                    requirements: ["Basic education", "Age 15+", "Specific course requirements"]
                },
                'technical-specialist': {
                    name: "Technical Specialist",
                    description: "Specialized technical roles in various industries",
                    salary: "₹3-12 LPA",
                    growth: "Good",
                    skills: ["Technical Expertise", "Problem Solving", "Equipment Handling"],
                    requirements: ["Diploma/Certificate", "Technical skills", "Experience"]
                },
                'chef-hospitality-manager': {
                    name: "Chef/Hospitality Manager",
                    description: "Food service and hotel management roles",
                    salary: "₹2-15 LPA",
                    growth: "Good",
                    skills: ["Culinary Arts", "Management", "Customer Service"],
                    requirements: ["Hospitality certification", "Experience", "Leadership skills"]
                },
                'pharmacy-assistant': {
                    name: "Pharmacy Assistant",
                    description: "Support pharmacists in dispensing medications",
                    salary: "₹2-6 LPA",
                    growth: "Stable",
                    skills: ["Medical Knowledge", "Customer Service", "Inventory Management"],
                    requirements: ["D.Pharma", "Registration", "Communication skills"]
                },
                'animator-designer': {
                    name: "Animator/Designer",
                    description: "Create visual content for various media",
                    salary: "₹3-18 LPA",
                    growth: "Excellent",
                    skills: ["Creative Software", "Visual Design", "Project Management"],
                    requirements: ["Design portfolio", "Software proficiency", "Creativity"]
                },
                'skilled-technician': {
                    name: "Skilled Technician",
                    description: "Maintenance and operation of technical equipment",
                    salary: "₹2-8 LPA",
                    growth: "Good",
                    skills: ["Equipment Maintenance", "Troubleshooting", "Safety Compliance"],
                    requirements: ["Technical training", "Certification", "Practical experience"]
                },
                'lateral-entry-btech': {
                    name: "Lateral Entry to B.Tech",
                    description: "Direct admission to 2nd year of engineering",
                    duration: "3 years (remaining)",
                    difficulty: "Medium",
                    skills: ["Engineering Knowledge", "Advanced Technical Skills", "Problem Solving"],
                    requirements: ["Diploma in Engineering", "Minimum marks", "Entrance exam"]
                },
                'apprenticeships': {
                    name: "Apprenticeships",
                    description: "Industry-based learning and employment",
                    duration: "1-4 years",
                    difficulty: "Easy",
                    skills: ["On-job Training", "Industry Standards", "Professional Development"],
                    requirements: ["Basic qualification", "Company selection", "Commitment"]
                },
                'government-jobs': {
                    name: "Government Jobs",
                    description: "Public sector employment opportunities",
                    duration: "Varies",
                    difficulty: "Medium",
                    skills: ["Administrative Skills", "Technical Knowledge", "Public Service"],
                    requirements: ["Relevant qualification", "Age limits", "Competitive exams"]
                },
                'start-own-business': {
                    name: "Start Own Business",
                    description: "Entrepreneurship in technical/service fields",
                    duration: "Ongoing",
                    difficulty: "Medium",
                    skills: ["Business Management", "Technical Expertise", "Customer Relations"],
                    requirements: ["Technical skills", "Business plan", "Initial investment"]
                },
                'industry-certifications': {
                    name: "Industry Certifications",
                    description: "Professional certifications for career advancement",
                    duration: "3 months - 1 year",
                    difficulty: "Medium",
                    skills: ["Specialized Knowledge", "Industry Standards", "Professional Recognition"],
                    requirements: ["Work experience", "Training completion", "Examination"]
                }
            },
            science: {
                pcm: {
                    name: "PCM (Physics, Chemistry, Math)",
                    description: "Focus on Engineering and Technology careers",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Analytical Thinking", "Problem Solving", "Mathematical Skills"],
                    requirements: ["Strong foundation in Math and Science", "Logical thinking ability"]
                },
                pcb: {
                    name: "PCB (Physics, Chemistry, Biology)",
                    description: "Pathway to Medical and Life Sciences",
                    duration: "2 years",
                    difficulty: "Hard",
                    skills: ["Scientific Method", "Research Skills", "Detail Orientation"],
                    requirements: ["Interest in life sciences", "Good memory and observation skills"]
                },
                pcmb: {
                    name: "PCMB (All subjects)",
                    description: "Maximum flexibility for career choices",
                    duration: "2 years",
                    difficulty: "Hard",
                    skills: ["Versatility", "Time Management", "Comprehensive Understanding"],
                    requirements: ["Ability to handle heavy workload", "Interest in multiple sciences"]
                },
                btech: {
                    name: "B.Tech (Engineering)",
                    description: "4-year undergraduate engineering program",
                    duration: "4 years",
                    difficulty: "Medium",
                    salary: "₹4-12 LPA",
                    skills: ["Technical Skills", "Innovation", "Project Management"],
                    requirements: ["JEE Main/Advanced", "PCM in 12th", "Strong problem-solving skills"]
                },
                mbbs: {
                    name: "MBBS (Medical)",
                    description: "Bachelor of Medicine and Bachelor of Surgery",
                    duration: "5.5 years",
                    difficulty: "Hard",
                    salary: "₹6-20 LPA",
                    skills: ["Medical Knowledge", "Empathy", "Decision Making"],
                    requirements: ["NEET qualification", "PCB in 12th", "Strong dedication"]
                },
                bsc: {
                    name: "B.Sc (Pure Sciences)",
                    description: "3-year undergraduate science program",
                    duration: "3 years",
                    difficulty: "Medium",
                    salary: "₹3-8 LPA",
                    skills: ["Research Methods", "Laboratory Skills", "Critical Analysis"],
                    requirements: ["Science background", "Interest in research", "Analytical mindset"]
                },
                bpharm: {
                    name: "B.Pharmacy",
                    description: "Bachelor of Pharmacy degree",
                    duration: "4 years",
                    difficulty: "Medium",
                    salary: "₹3-10 LPA",
                    skills: ["Drug Knowledge", "Quality Control", "Patient Care"],
                    requirements: ["PCM/PCB in 12th", "Pharmacy entrance exams", "Attention to detail"]
                },
                barch: {
                    name: "B.Architecture",
                    description: "Bachelor of Architecture program",
                    duration: "5 years",
                    difficulty: "Medium",
                    salary: "₹4-15 LPA",
                    skills: ["Design Thinking", "Spatial Reasoning", "Creativity"],
                    requirements: ["NATA/JEE B.Arch", "Drawing skills", "Creative mindset"]
                },
                "software-engineer": {
                    name: "Software Engineer",
                    description: "Design and develop software applications",
                    salary: "₹5-25 LPA",
                    growth: "Excellent",
                    skills: ["Programming", "System Design", "Problem Solving"],
                    requirements: ["B.Tech/B.Sc IT", "Coding skills", "Continuous learning mindset"]
                },
                doctor: {
                    name: "Doctor/Surgeon",
                    description: "Diagnose and treat patients",
                    salary: "₹8-50 LPA",
                    growth: "High",
                    skills: ["Medical Expertise", "Patient Care", "Emergency Response"],
                    requirements: ["MBBS", "Medical license", "Specialization (optional)"]
                },
                "research-scientist": {
                    name: "Research Scientist",
                    description: "Conduct scientific research and experiments",
                    salary: "₹4-20 LPA",
                    growth: "Good",
                    skills: ["Research Methods", "Data Analysis", "Scientific Writing"],
                    requirements: ["M.Sc/PhD", "Research experience", "Publication record"]
                },
                "data-scientist": {
                    name: "Data Scientist",
                    description: "Analyze complex data to drive business decisions",
                    salary: "₹6-30 LPA",
                    growth: "Excellent",
                    skills: ["Statistics", "Machine Learning", "Programming"],
                    requirements: ["B.Tech/M.Sc", "Python/R skills", "Statistics knowledge"]
                },
                pharmacist: {
                    name: "Pharmacist",
                    description: "Dispense medications and provide drug counseling",
                    salary: "���3-12 LPA",
                    growth: "Good",
                    skills: ["Drug Knowledge", "Patient Counseling", "Quality Assurance"],
                    requirements: ["B.Pharmacy", "Pharmacy license", "Good communication"]
                },
                architect: {
                    name: "Architect",
                    description: "Design buildings and structures",
                    salary: "₹4-20 LPA",
                    growth: "Good",
                    skills: ["Design Software", "Project Management", "Creativity"],
                    requirements: ["B.Architecture", "Design portfolio", "CAD software skills"]
                },
                mtech: {
                    name: "M.Tech / MS",
                    description: "Master's in Technology/Engineering",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Technical Skills", "Research", "Specialization"],
                    requirements: ["B.Tech degree", "GATE/GRE scores", "Research interest"]
                },
                md: {
                    name: "MD / MS (Medical)",
                    description: "Postgraduate medical specialization",
                    duration: "3 years",
                    difficulty: "Hard",
                    skills: ["Specialized Medical Knowledge", "Leadership", "Teaching"],
                    requirements: ["MBBS degree", "NEET PG", "Internship completion"]
                },
                "msc-phd": {
                    name: "M.Sc / PhD",
                    description: "Master's/Doctoral in Science",
                    duration: "2-5 years",
                    difficulty: "Hard",
                    skills: ["Advanced Research", "Academic Writing", "Teaching"],
                    requirements: ["B.Sc degree", "Research aptitude", "Academic excellence"]
                },
                "mba-tech": {
                    name: "MBA (Technical)",
                    description: "Business Administration for Tech professionals",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Business Strategy", "Leadership", "Technical Management"],
                    requirements: ["Bachelor's degree", "CAT/GMAT", "Work experience preferred"]
                },
                mpharm: {
                    name: "M.Pharmacy",
                    description: "Master's in Pharmaceutical Sciences",
                    duration: "2 years",
                    difficulty: "Medium",
                    skills: ["Advanced Pharmacy", "Drug Development", "Quality Control"],
                    requirements: ["B.Pharmacy", "GPAT score", "Research interest"]
                }
            }
        };
        
        function switchStream(stream) {
            // Hide current content
            const currentContent = document.getElementById(currentStream + '-content');
            currentContent.classList.remove('active');
            
            // Update current stream
            currentStream = stream;
            
            // Show new content
            setTimeout(() => {
                const newContent = document.getElementById(stream + '-content');
                newContent.classList.add('active');
            }, 100);
            
            // Update button styles
            updateButtonStyles(stream);
            
            // Reset guided mode for new stream
            resetFlow(stream);
        }
        
        function updateButtonStyles(activeStream) {
            const buttons = document.querySelectorAll('.stream-btn');
            const colors = {
                'science': 'bg-[#81b29a]',
                'commerce': 'bg-[#e07a5f]',
                'arts': 'bg-[#f2cc8f]',
                'vocational': 'bg-[#f4f1de]'
            };
            
            buttons.forEach(button => {
                const streamName = button.onclick.toString().match(/'(\w+)'/)[1];
                
                if (streamName === activeStream) {
                    button.className = `stream-btn flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${colors[streamName]} text-[#3d405b] shadow-lg active-scale border-2 border-[#3d405b]/20`;
                } else {
                    button.className = 'stream-btn flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 bg-white text-[#3d405b] hover:shadow-md hover-scale border-2 border-[#3d405b]/10';
                }
            });
        }
        
        function startGuided(stream) {
            guidedMode[stream] = true;
            currentStage[stream] = 1;
            
            // Update guided button style
            const guidedBtn = document.querySelector(`#${stream}-content .guided-btn`);
            guidedBtn.className = 'guided-btn flex items-center gap-2 px-4 py-2 bg-[#81b29a] text-[#3d405b] rounded-full transition-all duration-300 hover:bg-[#81b29a]/80';
            
            // Show guided controls
            document.getElementById(`${stream}-guided-controls`).classList.add('show');
            
            // Reset all stages
            updateStageVisibility(stream);
        }
        
        function resetFlow(stream) {
            guidedMode[stream] = false;
            currentStage[stream] = 1;
            
            // Reset guided button style
            const guidedBtn = document.querySelector(`#${stream}-content .guided-btn`);
            if (guidedBtn) {
                guidedBtn.className = 'guided-btn flex items-center gap-2 px-4 py-2 bg-[#3d405b] text-white rounded-full transition-all duration-300 hover:bg-[#3d405b]/80';
            }
            
            // Hide guided controls and completion message
            const guidedControls = document.getElementById(`${stream}-guided-controls`);
            const completion = document.getElementById(`${stream}-completion`);
            if (guidedControls) guidedControls.classList.remove('show');
            if (completion) completion.classList.remove('show');
            
            // Reset all stages to active
            const stageCards = document.querySelectorAll(`#${stream}-content .stage-card`);
            const stageArrows = document.querySelectorAll(`#${stream}-content .stage-arrow`);
            
            stageCards.forEach(card => {
                card.classList.remove('stage-inactive', 'stage-active');
            });
            
            stageArrows.forEach(arrow => {
                arrow.classList.remove('animate-bounce');
                arrow.className = arrow.className.replace('text-[#3d405b]', 'text-[#3d405b]/50');
            });
        }
        
        function nextStage(stream) {
            if (currentStage[stream] < 4) {
                currentStage[stream]++;
                updateStageVisibility(stream);
            } else {
                // Show completion message
                document.getElementById(`${stream}-guided-controls`).classList.remove('show');
                document.getElementById(`${stream}-completion`).classList.add('show');
            }
        }
        
        function updateStageVisibility(stream) {
            const stageCards = document.querySelectorAll(`#${stream}-content .stage-card`);
            const stageArrows = document.querySelectorAll(`#${stream}-content .stage-arrow`);
            
            stageCards.forEach((card, index) => {
                const stageNum = parseInt(card.dataset.stage);
                
                if (guidedMode[stream]) {
                    if (stageNum <= currentStage[stream]) {
                        card.classList.remove('stage-inactive');
                        if (stageNum === currentStage[stream]) {
                            card.classList.add('stage-active');
                        } else {
                            card.classList.remove('stage-active');
                        }
                    } else {
                        card.classList.add('stage-inactive');
                        card.classList.remove('stage-active');
                    }
                } else {
                    card.classList.remove('stage-inactive', 'stage-active');
                }
            });
            
            stageArrows.forEach(arrow => {
                const stageNum = parseInt(arrow.dataset.stage);
                
                if (guidedMode[stream] && stageNum === currentStage[stream]) {
                    arrow.classList.add('animate-bounce');
                    arrow.className = arrow.className.replace('text-[#3d405b]/50', 'text-[#3d405b]');
                } else {
                    arrow.classList.remove('animate-bounce');
                    arrow.className = arrow.className.replace('text-[#3d405b]', 'text-[#3d405b]/50');
                }
            });
        }
        
        function openModal(itemId) {
            const modal = document.getElementById('modal');
            const modalBody = document.getElementById('modal-body');
            const data = streamData[currentStream][itemId];
            
            if (!data) return;
            
            let modalContent = `
                <div class="mb-4">
                    <div class="flex items-center gap-3 mb-3">
                        <h2 class="text-2xl font-medium text-[#3d405b]">${data.name}</h2>
                        ${data.difficulty ? `<span class="badge badge-${data.difficulty.toLowerCase()}">${data.difficulty}</span>` : ''}
                    </div>
                    ${data.description ? `<p class="text-gray-600 mb-4">${data.description}</p>` : ''}
                </div>
                
                <div class="grid grid-cols-2 gap-4 mb-4">
                    ${data.duration ? `
                        <div class="flex items-center gap-3">
                            <i class="fas fa-clock text-blue-500"></i>
                            <div>
                                <p class="text-xs text-gray-500">Duration</p>
                                <p class="text-sm font-medium">${data.duration}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${data.salary ? `
                        <div class="flex items-center gap-3">
                            <i class="fas fa-chart-line text-green-500"></i>
                            <div>
                                <p class="text-xs text-gray-500">Avg. Salary</p>
                                <p class="text-sm font-medium">${data.salary}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${data.growth ? `
                        <div class="flex items-center gap-3">
                            <i class="fas fa-trending-up text-purple-500"></i>
                            <div>
                                <p class="text-xs text-gray-500">Growth</p>
                                <p class="text-sm font-medium">${data.growth}</p>
                            </div>
                        </div>
                    ` : ''}
                </div>
                
                ${data.skills && data.skills.length > 0 ? `
                    <div class="mb-4">
                        <p class="text-sm font-medium mb-2">Key Skills:</p>
                        <div class="flex flex-wrap gap-2">
                            ${data.skills.map(skill => `<span class="badge badge-secondary">${skill}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${data.requirements && data.requirements.length > 0 ? `
                    <div class="mb-4">
                        <p class="text-sm font-medium mb-2">Requirements:</p>
                        <ul class="text-sm text-gray-600 space-y-1">
                            ${data.requirements.map(req => `
                                <li class="flex items-start gap-2">
                                    <span class="w-1 h-1 bg-current rounded-full mt-2 flex-shrink-0"></span>
                                    ${req}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                <button onclick="closeModal()" class="w-full mt-4 px-6 py-3 bg-[#3d405b] text-white rounded-lg hover:bg-[#3d405b]/80 transition-all">
                    Learn More
                </button>
            `;
            
            modalBody.innerHTML = modalContent;
            modal.classList.add('show');
        }
        
        function closeModal() {
            const modal = document.getElementById('modal');
            modal.classList.remove('show');
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('modal');
            if (event.target === modal) {
                closeModal();
            }
        }
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateButtonStyles('science');
            resetFlow('science');
        });