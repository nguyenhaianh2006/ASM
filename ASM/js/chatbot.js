const chatbot = {
    isOpen: false,

    responses: [
        {
            keywords: ['xin chào', 'hello', 'hi', 'chào', 'hey'],
            reply: 'Xin chào quý khách! 👋 Chào mừng đến với Luxury Time. Tôi có thể giúp gì cho bạn hôm nay?'
        },
        {
            keywords: ['giá', 'bao nhiêu', 'price', 'cost', 'tiền', 'chi phí'],
            reply: 'Bộ sưu tập của chúng tôi có mức giá từ 85 triệu đến hơn 1 tỷ VNĐ. Bạn có thể xem chi tiết từng sản phẩm tại mục "Sản phẩm". Bạn quan tâm đến thương hiệu hoặc phân khúc giá nào ạ?'
        },
        {
            keywords: ['bảo hành', 'warranty', 'sửa chữa', 'repair', 'hỏng'],
            reply: 'Tất cả đồng hồ tại Luxury Time đều được bảo hành chính hãng từ 2-5 năm tùy thương hiệu. Chúng tôi cũng cung cấp dịch vụ bảo dưỡng định kỳ và sửa chữa chuyên nghiệp. Liên hệ 0348173615 để được hỗ trợ!'
        },
        {
            keywords: ['ship', 'giao hàng', 'vận chuyển', 'delivery', 'shipping', 'nhận hàng'],
            reply: 'Chúng tôi giao hàng miễn phí toàn quốc cho đơn hàng trên 50 triệu VNĐ. Thời gian giao hàng từ 1-3 ngày làm việc tại Hà Nội và 3-5 ngày cho các tỉnh thành khác. Đóng gói cẩn thận với hộp sang trọng kèm giấy chứng nhận.'
        },
        {
            keywords: ['thương hiệu', 'brand', 'hãng', 'rolex', 'omega', 'patek', 'cartier', 'hublot', 'iwc', 'breguet'],
            reply: 'Chúng tôi phân phối chính hãng các thương hiệu hàng đầu: Patek Philippe, Rolex, Omega, Cartier, IWC, Hublot, Vacheron Constantin, Breguet, A. Lange & Söhne, Panerai và nhiều hơn nữa. Bạn muốn tìm hiểu về thương hiệu nào?'
        },
        {
            keywords: ['khuyến mãi', 'giảm giá', 'sale', 'ưu đãi', 'discount', 'promotion', 'voucher'],
            reply: 'Hiện tại chúng tôi đang có chương trình ưu đãi đặc biệt cho khách hàng mới: Giảm 5% cho đơn hàng đầu tiên và tặng kèm dây da thay thế cao cấp. Đăng ký bản tin ở cuối trang để nhận thông tin ưu đãi sớm nhất! 🎁'
        },
        {
            keywords: ['liên hệ', 'contact', 'địa chỉ', 'address', 'số điện thoại', 'phone', 'gọi'],
            reply: '📍 Địa chỉ: 108 Hồ Tùng Mậu\n📞 Hotline: 0348173615\n🕐 Giờ làm việc: 9:00 - 21:00 (Thứ 2 - Chủ Nhật)\nBạn cũng có thể kết nối với chúng tôi qua Facebook, Instagram hoặc TikTok!'
        },
        {
            keywords: ['trả góp', 'installment', 'thanh toán', 'payment', 'trả'],
            reply: 'Luxury Time hỗ trợ thanh toán linh hoạt: Tiền mặt, chuyển khoản ngân hàng, thẻ tín dụng (Visa/Mastercard), và trả góp 0% lãi suất qua các đối tác ngân hàng lên đến 12 tháng. Liên hệ để biết thêm chi tiết!'
        },
        {
            keywords: ['chính hãng', 'authentic', 'thật', 'giả', 'fake', 'real', 'xác thực'],
            reply: '100% sản phẩm tại Luxury Time là hàng chính hãng, đi kèm giấy chứng nhận từ nhà sản xuất, hộp đựng gốc và serial number kiểm tra được trên hệ thống hãng. Chúng tôi cam kết hoàn tiền 200% nếu phát hiện hàng không chính hãng.'
        },
        {
            keywords: ['đổi trả', 'return', 'hoàn tiền', 'refund', 'đổi'],
            reply: 'Chính sách đổi trả trong 7 ngày nếu sản phẩm còn nguyên tem, hộp và chưa qua sử dụng. Đối với lỗi kỹ thuật từ nhà sản xuất, chúng tôi hỗ trợ đổi mới hoặc hoàn tiền 100% trong 30 ngày.'
        },
        {
            keywords: ['nam', 'men', 'đàn ông', 'con trai'],
            reply: 'Dành cho phái mạnh, chúng tôi giới thiệu các mẫu nổi bật: Rolex Submariner, Omega Speedmaster, IWC Portugieser, Hublot Big Bang... Thiết kế mạnh mẽ, đẳng cấp và tinh tế. Ghé mục Sản phẩm để khám phá!'
        },
        {
            keywords: ['nữ', 'women', 'phụ nữ', 'con gái'],
            reply: 'Dành cho phái đẹp, chúng tôi có các mẫu thanh lịch từ Cartier Tank, Omega De Ville, Breguet Reine de Naples... Mỗi chiếc đồng hồ là một tác phẩm nghệ thuật trên cổ tay. Hãy khám phá ngay!'
        },
        {
            keywords: ['cảm ơn', 'thank', 'thanks', 'tks'],
            reply: 'Rất vui được hỗ trợ bạn! 😊 Nếu cần thêm bất kỳ thông tin gì, đừng ngần ngại liên hệ chúng tôi nhé. Chúc bạn có trải nghiệm mua sắm tuyệt vời tại Luxury Time! ⌚'
        },
        {
            keywords: ['tạm biệt', 'bye', 'goodbye'],
            reply: 'Cảm ơn bạn đã ghé thăm Luxury Time! 👋 Hẹn gặp lại bạn lần sau. Chúc bạn một ngày tuyệt vời!'
        }
    ],

    defaultReplies: [
        'Cảm ơn bạn đã liên hệ! Tôi có thể hỗ trợ về: giá cả, bảo hành, vận chuyển, thương hiệu, khuyến mãi, thanh toán, đổi trả... Bạn muốn hỏi về vấn đề nào ạ?',
        'Xin lỗi, tôi chưa hiểu rõ câu hỏi của bạn. Bạn có thể hỏi về sản phẩm, giá cả, bảo hành, hoặc liên hệ hotline 0348173615 để được tư vấn chi tiết hơn nhé!',
        'Để được hỗ trợ tốt nhất, bạn có thể hỏi tôi về: thương hiệu đồng hồ, giá cả, chính sách bảo hành, vận chuyển hoặc khuyến mãi. Tôi sẵn sàng giúp bạn! 😊'
    ],

    init() {
        const toggleBtn = document.getElementById('chatbot-toggle');
        const closeBtn = document.getElementById('chatbot-close');
        const sendBtn = document.getElementById('chatbot-send');
        const input = document.getElementById('chatbot-input');

        if (!toggleBtn) return;

        toggleBtn.addEventListener('click', () => this.toggle());
        closeBtn.addEventListener('click', () => this.close());
        sendBtn.addEventListener('click', () => this.sendMessage());

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Welcome message
        setTimeout(() => {
            this.addBotMessage('Xin chào! 👋 Tôi là trợ lý tư vấn của Luxury Time. Hãy hỏi tôi bất cứ điều gì về đồng hồ nhé!');
        }, 500);
    },

    toggle() {
        const chatbox = document.getElementById('chatbot-box');
        this.isOpen = !this.isOpen;
        if (this.isOpen) {
            chatbox.classList.add('open');
        } else {
            chatbox.classList.remove('open');
        }
    },

    close() {
        const chatbox = document.getElementById('chatbot-box');
        this.isOpen = false;
        chatbox.classList.remove('open');
    },

    sendMessage() {
        const input = document.getElementById('chatbot-input');
        const text = input.value.trim();
        if (!text) return;

        this.addUserMessage(text);
        input.value = '';

        // Show typing indicator
        this.showTyping();

        setTimeout(() => {
            this.removeTyping();
            const reply = this.getReply(text);
            this.addBotMessage(reply);
        }, 800 + Math.random() * 700);
    },

    getReply(message) {
        const lowerMsg = message.toLowerCase();

        for (const item of this.responses) {
            for (const keyword of item.keywords) {
                if (lowerMsg.includes(keyword)) {
                    return item.reply;
                }
            }
        }

        return this.defaultReplies[Math.floor(Math.random() * this.defaultReplies.length)];
    },

    addUserMessage(text) {
        const messagesDiv = document.getElementById('chatbot-messages');
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-message user';
        msgEl.innerHTML = `<div class="chat-bubble">${this.escapeHtml(text)}</div>`;
        messagesDiv.appendChild(msgEl);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    },

    addBotMessage(text) {
        const messagesDiv = document.getElementById('chatbot-messages');
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-message bot';
        msgEl.innerHTML = `<div class="chat-bubble">${text.replace(/\n/g, '<br>')}</div>`;
        messagesDiv.appendChild(msgEl);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    },

    showTyping() {
        const messagesDiv = document.getElementById('chatbot-messages');
        const typingEl = document.createElement('div');
        typingEl.className = 'chat-message bot typing-indicator';
        typingEl.innerHTML = `<div class="chat-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
        messagesDiv.appendChild(typingEl);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    },

    removeTyping() {
        const typing = document.querySelector('.typing-indicator');
        if (typing) typing.remove();
    },

    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
};
