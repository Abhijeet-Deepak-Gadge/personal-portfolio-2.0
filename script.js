class MatrixAIBot {
            constructor() {
                this.modal = document.getElementById('modalOverlay');
                this.closeButton = document.getElementById('closeButton');
                this.optionButtons = document.querySelectorAll('.option-btn');
                this.confirmationMessage = document.getElementById('confirmationMessage');
                this.welcomeContainer = document.getElementById('welcomeContainer');
                this.speakBtn = document.getElementById('speakBtn');
                this.volumeBtn = document.getElementById('volumeBtn');
                this.captionText = document.getElementById('captionText');
                
                this.selectedRole = '';
                this.speechEnabled = true;
                this.isMuted = false;
                this.currentUtterance = null;
                this.isMobile = window.innerWidth <= 768;
                this.speechQueue = [];
                this.isCurrentlySpeaking = false;
                
                this.init();
            }

            init() {
                // Ensure voices are loaded first
                this.loadVoices().then(() => {
                    // Create continuous Matrix rain effect
                    this.createMatrixRain();
                    
                    // Start welcome sequence after a brief delay
                    setTimeout(() => {
                        this.startWelcomeSequence();
                    }, 1000);

                    // Setup event listeners
                    this.setupEventListeners();
                });
                
                // Handle resize for mobile
                window.addEventListener('resize', () => {
                    this.isMobile = window.innerWidth <= 768;
                });
            }

            // FIXED: Better voice loading with Promise
            loadVoices() {
                return new Promise((resolve) => {
                    if (speechSynthesis.getVoices().length > 0) {
                        resolve();
                    } else {
                        speechSynthesis.addEventListener('voiceschanged', resolve, { once: true });
                        // Fallback timeout
                        setTimeout(resolve, 1000);
                    }
                });
            }

            createMatrixRain() {
                const matrixBg = document.getElementById('matrixBg');
                const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()アイウエオカキクケコサシスセソタチツテトナニヌネノ';
                const numColumns = this.isMobile ? 30 : 50;
                
                // Clear existing columns
                matrixBg.innerHTML = '';
                
                for (let i = 0; i < numColumns; i++) {
                    const column = document.createElement('div');
                    column.className = 'matrix-column';
                    column.style.left = Math.random() * 100 + '%';
                    column.style.animationDuration = (Math.random() * 3 + 2) + 's';
                    column.style.animationDelay = Math.random() * 2 + 's';
                    
                    let text = '';
                    const length = this.isMobile ? 12 : 18;
                    for (let j = 0; j < length; j++) {
                        text += characters.charAt(Math.floor(Math.random() * characters.length)) + '<br>';
                    }
                    column.innerHTML = text;
                    
                    matrixBg.appendChild(column);
                }

                // FIXED: Smoother animation restart
                setInterval(() => {
                    const columns = matrixBg.querySelectorAll('.matrix-column');
                    columns.forEach(column => {
                        column.style.animationDelay = Math.random() * 2 + 's';
                        column.style.left = Math.random() * 100 + '%';
                    });
                }, 6000);
            }

            setupEventListeners() {
                // Modal controls
                this.closeButton.addEventListener('click', () => this.closeModal());
                this.modal.addEventListener('click', (e) => {
                    if (e.target === this.modal) this.closeModal();
                });

                // Option buttons
                this.optionButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        this.selectedRole = e.target.closest('.option-btn').getAttribute('data-role');
                        this.handleRoleSelection();
                    });
                });

                // Audio controls
                this.speakBtn.addEventListener('click', () => this.toggleSpeech());
                this.volumeBtn.addEventListener('click', () => this.toggleVolume());

                // Keyboard accessibility
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                        this.closeModal();
                    }
                });
            }

            startWelcomeSequence() {
                // FIXED: Smoother welcome transition
                this.speak("Welcome to Abhijeet's Portfolio. Initializing AI Assistant.", () => {
                    // Show welcome for optimal duration
                    setTimeout(() => {
                        this.welcomeContainer.classList.add('fade-out');
                        setTimeout(() => {
                            this.welcomeContainer.style.display = 'none';
                            this.openModal();
                        }, 1000);
                    }, 2000);
                });
            }

            openModal() {
                this.modal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Reset state
                this.selectedRole = '';
                this.confirmationMessage.style.display = 'none';
                document.getElementById('optionButtons').style.display = 'flex';

                // FIXED: Better timing for modal greeting
                setTimeout(() => {
                    this.startGreeting();
                }, 500);
            }

            closeModal() {
                this.modal.classList.remove('active');
                document.body.style.overflow = '';
                this.stopSpeech();
                this.hideCaption();
            }

            startGreeting() {
                const greetings = [
                    "Hello! I am Abhijeet's AI Assistant.",
                    "I can help you find what you're looking for.",
                    "Are you a recruiter looking to hire Abhijeet, or a client needing web solutions?"
                ];

                // FIXED: Sequential speech with proper timing
                this.speakSequence(greetings, 1000);
            }

            // FIXED: New method for sequential speech
            speakSequence(messages, interval = 2000) {
                let currentIndex = 0;
                
                const speakNext = () => {
                    if (currentIndex < messages.length && this.speechEnabled && !this.isMuted) {
                        this.speak(messages[currentIndex], () => {
                            currentIndex++;
                            if (currentIndex < messages.length) {
                                setTimeout(speakNext, interval);
                            }
                        });
                    }
                };

                speakNext();
            }

            handleRoleSelection() {
                this.stopSpeech();
                this.hideCaption();
                
                // Hide options smoothly
                const optionButtons = document.getElementById('optionButtons');
                optionButtons.style.transition = 'opacity 0.5s ease';
                optionButtons.style.opacity = '0';
                
                setTimeout(() => {
                    optionButtons.style.display = 'none';
                    optionButtons.style.opacity = '1';
                }, 500);

                const roleText = this.selectedRole === 'recruiter' ? 'RECRUITER' : 'CLIENT';
                const emoji = this.selectedRole === 'recruiter' ? '👔' : '🏢';
                const action = this.selectedRole === 'recruiter' ? 
                    "Accessing Abhijeet's skills database" : 
                    "Loading web solutions portfolio";
                
                const speechMessage = this.selectedRole === 'recruiter' ?
                    "Perfect! Welcome Recruiter. Taking you to Abhijeet's skills and achievements." :
                    "Excellent! Welcome Client. Redirecting to web solutions showcase.";

                // FIXED: Smoother confirmation display
                setTimeout(() => {
                    this.confirmationMessage.innerHTML = `
                        <div style="margin-bottom: 15px; font-size: 20px;">
                            ${emoji} Welcome ${roleText}!
                        </div>
                        <div style="font-size: 14px; opacity: 0.8; margin-bottom: 10px;">
                            ${action}<span class="loading-dots"></span>
                        </div>
                    `;
                    this.confirmationMessage.style.display = 'block';

                    // Speak confirmation with callback
                    this.speak(speechMessage, () => {
                        // FIXED: Better redirect timing
                        setTimeout(() => {
                            this.redirect();
                        }, 3000);
                    });
                }, 800);
            }

            // FIXED: Proper redirect implementation
            redirect() {
                const baseUrl = this.selectedRole === 'recruiter' ? 
                    'recruiter.html' : 
                    'client/client.html';
                    
                const finalUrl = `${baseUrl}?role=${this.selectedRole}`;
                
                this.closeModal();
                
                setTimeout(() => {
                    // Try to redirect, fallback to alert if files don't exist
                    try {
                        window.location.href = finalUrl;
                    } catch (error) {
                        const roleText = this.selectedRole === 'recruiter' ? 'Recruiter Portal' : 'Client Solutions';
                        alert(`🤖 Matrix AI\n\nRedirecting to ${roleText}...\n\n${finalUrl}\n\n(Create ${baseUrl} file to enable actual redirect)`);
                        console.log('Redirect URL:', finalUrl);
                    }
                }, 300);
            }

            // FIXED: Improved speech with better synchronization
            speak(text, callback = null) {
                if (!this.speechEnabled || !('speechSynthesis' in window) || this.isMuted) {
                    if (callback) callback();
                    return;
                }
                
                this.stopSpeech();
                this.isCurrentlySpeaking = true;
                
                // Show caption immediately when speaking starts
                this.showCaption(text);
                
                this.currentUtterance = new SpeechSynthesisUtterance(text);
                this.currentUtterance.rate = 1.0; // Slightly slower for clarity
                this.currentUtterance.pitch = 1.0;
                this.currentUtterance.volume = 0.8;
                
                // Try to find a suitable voice
                const voices = speechSynthesis.getVoices();
                const preferredVoice = voices.find(voice => 
                    (voice.name.toLowerCase().includes('male') && voice.lang.includes('en')) ||
                    (voice.name.toLowerCase().includes('english') && !voice.name.toLowerCase().includes('female')) ||
                    (voice.lang.includes('en-US') && !voice.name.toLowerCase().includes('female'))
                ) || voices.find(voice => voice.lang.includes('en'));
                
                if (preferredVoice) {
                    this.currentUtterance.voice = preferredVoice;
                }
                
                // FIXED: Better speech event handling
                this.currentUtterance.onstart = () => {
                    this.isCurrentlySpeaking = true;
                };
                
                this.currentUtterance.onend = () => {
                    this.isCurrentlySpeaking = false;
                    // Hide caption after speech ends with smooth transition
                    setTimeout(() => {
                        if (!this.isCurrentlySpeaking) {
                            this.hideCaption();
                        }
                    }, 500);
                    
                    if (callback) {
                        setTimeout(callback, 500);
                    }
                };

                this.currentUtterance.onerror = () => {
                    this.isCurrentlySpeaking = false;
                    this.hideCaption();
                    if (callback) callback();
                };
                
                // Small delay to ensure caption is shown before speech starts
                setTimeout(() => {
                    speechSynthesis.speak(this.currentUtterance);
                }, 100);
            }

            stopSpeech() {
                if (speechSynthesis.speaking || speechSynthesis.pending) {
                    speechSynthesis.cancel();
                }
                this.isCurrentlySpeaking = false;
                this.currentUtterance = null;
            }

            // FIXED: Improved caption synchronization
            showCaption(text) {
                // Clear any existing timeout
                if (this.captionTimeout) {
                    clearTimeout(this.captionTimeout);
                }
                
                this.captionText.textContent = text;
                this.captionText.classList.add('show');
            }

            hideCaption() {
                if (this.isCurrentlySpeaking) return; // Don't hide if still speaking
                
                this.captionText.classList.remove('show');
                this.captionTimeout = setTimeout(() => {
                    if (!this.isCurrentlySpeaking) {
                        this.captionText.textContent = '';
                    }
                }, 500);
            }

            toggleSpeech() {
                this.speechEnabled = !this.speechEnabled;
                this.speakBtn.textContent = this.speechEnabled ? '🔊' : '🔇';
                this.speakBtn.classList.toggle('disabled', !this.speechEnabled);
                
                if (!this.speechEnabled) {
                    this.stopSpeech();
                    this.hideCaption();
                }
            }

            toggleVolume() {
                this.isMuted = !this.isMuted;
                this.volumeBtn.textContent = this.isMuted ? '🔇' : '🎵';
                this.volumeBtn.classList.toggle('disabled', this.isMuted);
                
                if (this.isMuted) {
                    this.stopSpeech();
                    this.hideCaption();
                }
            }
        }

        // FIXED: Better initialization
        document.addEventListener('DOMContentLoaded', () => {
            // Ensure everything is fully loaded before starting
            setTimeout(() => {
                new MatrixAIBot();
            }, 100);
        });