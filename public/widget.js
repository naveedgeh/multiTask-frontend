(function() {
    // 1. Create a container for our widget
    const container = document.createElement('div');
    container.id = 'charty-widget-container';
    document.body.appendChild(container);

    // 2. Use Shadow DOM to protect styles (Important!)
    const shadow = container.attachShadow({mode: 'open'});

    // 3. Add Bubble and Iframe inside Shadow DOM
    const widgetWrapper = document.createElement('div');
    widgetWrapper.innerHTML = `
        <style>
            .chat-bubble {
                position: fixed; bottom: 20px; right: 20px;
                width: 60px; height: 60px;
                background: #4f46e5; border-radius: 20px;
                cursor: pointer; display: flex;
                align-items: center; justify-content: center;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                z-index: 999999; transition: transform 0.3s;
            }
            .chat-bubble:hover { transform: scale(1.1); }
            
            .chat-iframe {
                position: fixed; bottom: 90px; right: 20px;
                width: 380px; height: 550px;
                border: none; border-radius: 24px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                z-index: 999999; display: none;
                background: white;
            }
        </style>

        <div class="chat-bubble" id="bubble-btn">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
        </div>

      <iframe class="chat-iframe" id="chat-frame" src="http://localhost:5173/widget-ui"></iframe>
    `;

    shadow.appendChild(widgetWrapper);

    // 4. Toggle Logic
    const bubble = shadow.getElementById('bubble-btn');
    const frame = shadow.getElementById('chat-frame');

    bubble.onclick = function() {
        const isHidden = frame.style.display === 'none' || frame.style.display === '';
        frame.style.display = isHidden ? 'block' : 'none';
    };
})();