const peer = new Peer(); 
let currentCall;

// ကိုယ့် ID ကို ပြပေးခြင်း
peer.on('open', (id) => {
    document.getElementById('status').innerText = "Network Online";
    document.getElementById('my-id-display').innerText = "Your ID: " + id;
});

// ဖုန်းခေါ်ခြင်း
document.getElementById('call-btn').onclick = () => {
    const remoteId = document.getElementById('remote-id').value;
    navigator.mediaDevices.getUserMedia({audio: true}).then((stream) => {
        const call = peer.call(remoteId, stream);
        handleCall(call);
    });
};

// ဖုန်းဝင်လာလျှင် လက်ခံခြင်း
peer.on('call', (call) => {
    if(confirm("Incoming call! Answer?")) {
        navigator.mediaDevices.getUserMedia({audio: true}).then((stream) => {
            call.answer(stream);
            handleCall(call);
        });
    }
});

function handleCall(call) {
    call.on('stream', (remoteStream) => {
        const audio = new Audio();
        audio.srcObject = remoteStream;
        audio.play();
    });
    currentCall = call;
}

function press(n) { document.getElementById('remote-id').value += n; }
