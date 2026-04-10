const products = [

    // =============================================
    // ROLEX - Thương hiệu đồng hồ Thụy Sĩ hàng đầu
    // =============================================
    {
        id: "rolex1",
        brand: "Rolex",
        name: "Submariner Date",
        price: 350000000,
        image: "https://rolex.dafc.com.vn/rolex/wp-content/uploads/2026/02/m126610lv-0002.webp",
        description: "Mẫu đồng hồ cổ điển dành cho thợ lặn, biểu tượng của sự sang trọng và độ bền không thỏa hiệp. Vỏ Oyster 41mm đặc trưng, mặt số đen huyền bí và vành bezel Cerachrom."
    },
    {
        id: "rolex2",
        brand: "Rolex",
        name: "Datejust 41",
        price: 320000000,
        image: "https://empireluxury.vn/wp-content/uploads/2022/06/dong-ho-rolex-datejust-41-126334-0026-mat-so-xanh-day-deo-jubilee-thep-8.jpg",
        description: "Biểu tượng của sự chuẩn mực không lỗi thời. Mặt số xanh chải tia rực rỡ, vòng bezel khía vàng trắng, vành khía sắc nét kết hợp cùng dây Jubilee cổ điển."
    },
    {
        id: "rolex3",
        brand: "Rolex",
        name: "Daytona Cosmograph",
        price: 890000000,
        image: "https://rolex.dafc.com.vn/rolex/wp-content/uploads/model/watch/mobile/m126506-0001.webp",
        description: "Huyền thoại đường đua, chiếc chronograph được săn đón nhất thế giới. Mặt số Panda kinh điển với vành bezel Cerachrom đen bóng, bộ máy Calibre 4130 tự sản xuất."
    },
    {
        id: "rolex4",
        brand: "Rolex",
        name: "GMT-Master II",
        price: 410000000,
        image: "https://rolex.dafc.com.vn/rolex/wp-content/uploads/model/watch/mobile/m126718grnr-0001.webp",
        description: "Chiếc đồng hồ phi công huyền thoại với khả năng hiển thị đồng thời 2 múi giờ. Vành bezel Cerachrom xanh-đen 'Batman' biểu tượng cùng dây Jubilee sang trọng."
    },
    {
        id: "rolex5",
        brand: "Rolex",
        name: "Day-Date 40 Vàng hồng",
        price: 1200000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/03/Rolex-Day-Date-40mm-Rose-Gold-228235-0036-scaled.jpg",
        description: "Mệnh danh 'President Watch', Day-Date là biểu tượng quyền lực với chất liệu vàng hồng 18K Everose độc quyền, mặt số chocolate nổi bật và dây President đặc trưng."
    },
    {
        id: "rolex6",
        brand: "Rolex",
        name: "Explorer II",
        price: 280000000,
        image: "https://rolex.dafc.com.vn/rolex/wp-content/uploads/model/watch/mobile/m226570-0002.webp",
        description: "Thiết kế cho những nhà thám hiểm. Kim 24h màu cam nổi bật cùng vành bezel cố định giúp phân biệt ngày/đêm trong mọi điều kiện. Vỏ Oystersteel 42mm bền bỉ."
    },

    // =============================================
    // PATEK PHILIPPE - Đỉnh cao chế tác thời gian
    // =============================================
    {
        id: "patek1",
        brand: "Patek Philippe",
        name: "Nautilus 5711",
        price: 2100000000,
        image: "https://htaboutique.com/cdn/shop/files/D136CB7A-A293-4D8C-AE01-CC2C5A65CDDE.jpg?v=1708168585",
        description: "Tuyệt tác thiết kế thể thao thanh lịch với vỏ hình bát giác bo tròn. Nautilus luôn là mẫu đồng hồ được săn đón nhất thế giới."
    },
    {
        id: "patek2",
        brand: "Patek Philippe",
        name: "Aquanaut 5167A",
        price: 1250000000,
        image: "https://frodos.com.vn/wp-content/uploads/2020/10/Capture-62.jpg",
        description: "Phiên bản thể thao trẻ trung hơn của Nautilus, Aquanaut gây ấn tượng với mặt số 'Tropical' họa tiết chữ nhật và dây đeo composite chống nước tuyệt đối."
    },
    {
        id: "patek3",
        brand: "Patek Philippe",
        name: "Calatrava 5227R",
        price: 980000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/patek-philippe-calatrava-5227r-001-watch-39mm.jpg_980_980.webp",
        description: "Dòng dress watch thanh lịch nhất của Patek Philippe. Vỏ vàng hồng 39mm siêu mỏng, mặt số trắng ngà với kim Dauphine và cọc số thanh mảnh tinh tế."
    },
    {
        id: "patek4",
        brand: "Patek Philippe",
        name: "Grand Complications 5270P",
        price: 4500000000,
        image: "https://frodos.com.vn/wp-content/uploads/2024/03/x5.png",
        description: "Đỉnh cao phức tạp: Lịch vạn niên kết hợp Chronograph trong vỏ bạch kim. Mặt số xanh đêm huyền bí, hiển thị ngày, thứ, tháng, chu kỳ nhuận và pha mặt trăng."
    },
    {
        id: "patek5",
        brand: "Patek Philippe",
        name: "Annual Calendar 5205R",
        price: 1650000000,
        image: "https://frodos.com.vn/wp-content/uploads/2022/06/9B3B7AC6-3A1D-4B99-AA11-95502EE59C0B-scaled-scaled.jpeg",
        description: "Lịch thường niên thông minh với 3 cửa sổ hiển thị ngày-thứ-tháng, chỉ cần chỉnh 1 lần mỗi năm (cuối tháng 2). Vỏ vàng hồng kết hợp mặt số xám sang trọng."
    },
    {
        id: "patek6",
        brand: "Patek Philippe",
        name: "World Time 5231J",
        price: 2800000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/06/5231J_001_1-scaled-600x632.jpg.webp",
        description: "Hiển thị đồng thời 24 múi giờ trên thế giới chỉ với một lần nhấn nút. Trung tâm mặt số được trang trí bản đồ cloisonné tráng men thủ công độc đáo."
    },

    // =============================================
    // AUDEMARS PIGUET - Nghệ thuật chế tác bát giác
    // =============================================
    {
        id: "ap1",
        brand: "Audemars Piguet",
        name: "Royal Oak Selfwinding",
        price: 950000000,
        image: "https://swissvina.com/files/sanpham/14780/1/jpg/dong-ho-audemars-piguet-royal-oak-offshore-rose-gold-18k-gray-26470or-oo-a125cr-01-nau-xam-vang-hong-luot.jpg",
        description: "Kiểu dáng mang tính cách mạng từ năm 1972, Royal Oak đã định hình lại khái niệm đồng hồ thể thao cao cấp với bộ vỏ bát giác đính 8 đinh ốc."
    },
    {
        id: "ap2",
        brand: "Audemars Piguet",
        name: "Royal Oak Chronograph",
        price: 1350000000,
        image: "https://24kara.com/files/sanpham/26644/1/jpg/dong-ho-audemars-piguet-royal-oak-selfwinding-chronograph-26715st-oo-1356st-01.jpg",
        description: "Phiên bản chronograph của huyền thoại Royal Oak. Hai bộ đếm phụ cân đối, vành bezel bát giác đặc trưng và dây thép chải xên kẽ bóng-mờ tinh tế."
    },
    {
        id: "ap3",
        brand: "Audemars Piguet",
        name: "Royal Oak Offshore Diver",
        price: 680000000,
        image: "https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-audemars-piguet-royal-oak-offshore-diver-15710st-oo-a002ca-01-3.jpg",
        description: "Phiên bản lặn mạnh mẽ 42mm với khả năng chống nước 300m. Mặt số xanh dương Mega Tapisserie kết hợp vành bezel ceramic đen tạo nên vẻ thể thao đầy nam tính."
    },
    {
        id: "ap4",
        brand: "Audemars Piguet",
        name: "Royal Oak Perpetual Calendar",
        price: 2200000000,
        image: "https://empireluxury.vn/wp-content/uploads/2024/10/dong-ho-audemars-piguet-royal-oak-selfwinding-flying-tourbillon-26730st-oo-1320st-06-4-1.jpg",
        description: "Lịch vạn niên siêu mỏng trong vỏ Royal Oak 41mm. Hiển thị ngày, thứ, tháng, chu kỳ nhuận và pha mặt trăng với độ chính xác lên đến 1.000 năm."
    },
    {
        id: "ap5",
        brand: "Audemars Piguet",
        name: "Code 11.59 Selfwinding",
        price: 780000000,
        image: "https://empireluxury.vn/wp-content/uploads/2024/10/audemars-piguet-code-11-59-selfwinding-flying-tourbillon-chronograph-26396nr-oo-d002kb-01-sao-chep-4-1.jpg",
        description: "Dòng sản phẩm phá cách của AP với vỏ tròn kết hợp elements bát giác. Kính sapphire cong hai mặt tạo hiệu ứng thị giác sâu và công nghệ hoàn thiện tỉ mỉ."
    },
    {
        id: "ap6",
        brand: "Audemars Piguet",
        name: "Royal Oak Tourbillon",
        price: 5600000000,
        image: "https://img.chrono24.com/images/uhren/35284335-rnff6zxl00pfva1wf0ibn9do-ExtraLarge.jpg",
        description: "Đỉnh cao chế tác: Tourbillon bay lộ cơ tại 6 giờ trong vỏ Royal Oak vàng hồng. Mặt số mở cho phép chiêm ngưỡng bộ máy Calibre 2950 tuyệt mỹ."
    },

    // =============================================
    // OMEGA - Biểu tượng không gian & đại dương
    // =============================================
    {
        id: "omega1",
        brand: "Omega",
        name: "Speedmaster Moonwatch",
        price: 180000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-speedmaster-310-30-42-50-04-001-moon-watchprofessional-42mm.png_980_980.webp",
        description: "Chiếc đồng hồ đầu tiên trên mặt trăng. Biểu tượng bất diệt của sự thám hiểm không gian với thiết kế Chronograph chuẩn mực."
    },
    {
        id: "omega2",
        brand: "Omega",
        name: "Seamaster",
        price: 160000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/seamaster-210-30-42-20-03-001-diver-300m-co-axial-42mm.jpg_980_980.webp",
        description: "Đồng hồ lặn biểu tượng từ bộ phim James Bond. Mặt số gốm xanh với họa tiết sóng biển, vành bezel ceramic và bộ máy Master Chronometer chống từ 15,000 Gauss."
    },
    {
        id: "omega3",
        brand: "Omega",
        name: "Constellation Co-Axial",
        price: 145000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-constellation-123-20-38-22-02-001-co-axial-38.png_980_980.webp",
        description: "Sự thanh lịch kinh điển với 'vuốt' đặc trưng trên vỏ và mặt số pie-pan. Bộ máy Co-Axial Master Chronometer đạt chuẩn METAS, chống từ trường tối ưu."
    },
    {
        id: "omega4",
        brand: "Omega",
        name: "De Ville Prestige",
        price: 95000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-424-20-40-20-02-002-de-ville-prestige-watch-39-5mm2.jpg_980_980.webp",
        description: "Dress watch tinh tế với đường kính 39.5mm, mặt số bạc chải tia và kim xanh thanh mảnh. Hoàn hảo cho các dịp trang trọng, kết hợp dây da cá sấu cao cấp."
    },
    {
        id: "omega5",
        brand: "Omega",
        name: "Planet Ocean",
        price: 195000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-2215-33-44-22-01-001-seamaster-planet-ocean-600-m-43-5mm.jpg_980_980.webp",
        description: "Khả năng lặn chuyên nghiệp 600m. Vỏ thép 43.5mm, vành bezel ceramic đen đơn hướng và van xả Helium tự động cho các cuộc lặn bão hòa."
    },
    {
        id: "omega6",
        brand: "Omega",
        name: "Aqua Terra",
        price: 150000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/aqua-terra-150m-co-axial-master-chronometer-41mm5.png_980_980.webp",
        description: "Chiếc đồng hồ chuyển tiếp hoàn hảo giữa biển và đất liền. Mặt số xanh 'teak deck' lấy cảm hứng từ boong tàu du thuyền sang trọng, chống nước 150m."
    },

    // =============================================
    // CARTIER - Ngôi hoàng đồng hồ trang sức Pháp
    // =============================================
    {
        id: "cartier1",
        brand: "Cartier",
        name: "Santos de Cartier",
        price: 220000000,
        image: "https://swissvina.com/files/sanpham/38765/1/jpg/dong-ho-cartier-santos-de-cartier-wssa0089.jpg",
        description: "Sự thanh lịch mang đậm phong cách Pháp. Vỏ vuông cổ điển nhưng tích hợp cơ chế tháo lắp dây thông minh, tiên phong trong giới chế tác."
    },
    {
        id: "cartier2",
        brand: "Cartier",
        name: "Tank Must",
        price: 125000000,
        image: "https://24kara.com/files/sanpham/24589/1/jpg/dong-ho-cartier-tank-must-watch-large-wsta0041.jpg",
        description: "Biểu tượng Art Deco từ năm 1917, lấy cảm hứng từ xe tăng Renault trong Thế chiến I. Vỏ chữ nhật thanh mảnh, mặt số trắng bạc với số La Mã kinh điển."
    },
    {
        id: "cartier3",
        brand: "Cartier",
        name: "Ballon Bleu 42mm",
        price: 185000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqyN_8RqT3qFk4QiIe5qwgkZDtMIuNhm7dog&s",
        description: "Thiết kế tròn như quả bong bóng lơ lửng với núm vặn sapphire xanh cabochon đặc trưng. Vỏ thép 42mm, mặt số bạc guilloche tinh xảo và dây da cá sấu."
    },
    {
        id: "cartier4",
        brand: "Cartier",
        name: "Panthère de Cartier",
        price: 170000000,
        image: "https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-cartier-panthere-de-cartier-23mm-crwgpn0006-3.jpg",
        description: "Chiếc đồng hồ lấy cảm hứng từ biểu tượng báo đen của Cartier. Thiết kế Art Deco thanh mảnh, dây thép 'maillon' linh hoạt ôm trọn cổ tay."
    },
    {
        id: "cartier5",
        brand: "Cartier",
        name: "Drive de Cartier",
        price: 210000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/cartier-drive-de-automatic-men-s-watch-40mm3.png_980_980.webp",
        description: "Vỏ hình cushion (gối) thanh lịch dành cho quý ông hiện đại. Đường kính 40mm, bộ máy tự động 1847 MC với cọc số La Mã Cartier đặc trưng."
    },
    {
        id: "cartier6",
        brand: "Cartier",
        name: "Ronde Solo de Cartier",
        price: 98000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/ronde-solo-de-wsrn0022-cartier-watch-42mm.jpg_980_980.webp",
        description: "Đồng hồ cổ điển tròn với thiết kế tối giản thanh lịch. Mặt số trắng bạc, kim xanh thép 'blued' và con số La Mã tinh tế, phù hợp mọi phong cách."
    },

    // =============================================
    // HUBLOT - Nghệ thuật Fusion đương đại
    // =============================================
    {
        id: "hublot1",
        brand: "Hublot",
        name: "Classic Fusion Titanium",
        price: 185000000,
        image: "https://24kara.com/files/sanpham/13160/1/jpg/dong-ho-hublot-classic-fusion-titanium-38mm-565-nx-1470-lr-1204-kim-cuong-luot.jpg",
        description: "Thiết kế giao thoa giữa nét truyền thống và hiện đại của Hublot. Lớp vỏ Titanium siêu nhẹ cùng dây cao su mang lại sự thoải mái tuyệt đối."
    },
    {
        id: "hublot2",
        brand: "Hublot",
        name: "Big Bang Unico",
        price: 520000000,
        image: "https://empireluxury.vn/wp-content/uploads/2022/07/dong-ho-hublot-big-bang-unico-king-gold-diamonds-44mm-421-ox-1180-rx-1104-9.jpg",
        description: "Biểu tượng 'Art of Fusion': vỏ ceramic đen 42mm, bộ máy flyback chronograph tự sản xuất UNICO2 và mặt số skeleton lộ cơ ấn tượng."
    },
    {
        id: "hublot3",
        brand: "Hublot",
        name: "Spirit of Big Bang",
        price: 480000000,
        image: "https://empireluxury.vn/wp-content/uploads/2024/08/dong-ho-hublot-spirit-of-big-bang-king-gold-blue-642-ox-7180-rx-sao-chep-1-scaled.jpg",
        description: "Phiên bản tonneau (hình thùng) của Big Bang với thiết kế hiện đại phá cách. Vỏ ceramic đen, mặt số skeleton và dây cao su tích hợp."
    },
    {
        id: "hublot4",
        brand: "Hublot",
        name: "Classic Fusion Chronograph",
        price: 290000000,
        image: "https://24kara.com/files/sanpham/11069/1/jpg/dong-ho-hublot-classic-fusion-chronograph-black-magic-541-cm-1171-rx.jpg",
        description: "Sự thanh lịch trong phiên bản chronograph 42mm. Vỏ Titanium satin, mặt số xanh sunburst sang trọng và ba bộ đếm phụ bố trí cân đối."
    },
    {
        id: "hublot5",
        brand: "Hublot",
        name: "Big Bang Integral",
        price: 650000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/03/HUBLOT-BIG-BANG-INTEGRAL-BLUE-CERAMIC-42MM-1-scaled.jpg",
        description: "Lần đầu Big Bang có dây kim loại tích hợp liền mạch, mang lại cái nhìn thống nhất. Vỏ Titanium 42mm, mặt số skeleton và bộ máy UNICO chronograph."
    },
    {
        id: "hublot6",
        brand: "Hublot",
        name: "Classic Fusion King Gold",
        price: 780000000,
        image: "https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-hublot-classic-fusion-king-gold-diamonds-33mm-581-ox-1181-rx-1104-7.jpg",
        description: "Phiên bản vàng hồng King Gold 18K độc quyền của Hublot, hợp kim chống phai màu theo thời gian. Mặt số đen mờ kết hợp dây da cá sấu cao cấp."
    },

    // =============================================
    // IWC - Kỹ thuật Thụy Sĩ, tinh thần Đức
    // =============================================
    {
        id: "iwc1",
        brand: "IWC",
        name: "Portugieser Chronograph",
        price: 215000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/iwc-iw371480-portuguese-automatic-watch-40-9mm.png_980_980.webp",
        description: "Mang vẻ đẹp tinh tế vượt thời gian, IWC Portugieser sở hữu mặt số sạch sẽ, kích thước lớn và bộ đếm chronograph chuẩn xác."
    },
    {
        id: "iwc2",
        brand: "IWC",
        name: "Pilot's Watch Mark XX",
        price: 155000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/iwc-pilots-watch-mark-xx-mercedes-amg-petronas-formula-one-team-black-40mm.png_980_980.webp",
        description: "Di sản phi công từ 1936, Mark XX mang mặt số đen huyền bí với tam giác và hai chấm dạ quang tại 12 giờ. Đường kính 40mm cùng bộ máy tự động Calibre 32111."
    },
    {
        id: "iwc3",
        brand: "IWC",
        name: "Big Pilot's Watch 43",
        price: 345000000,
        image: "https://revolutionwatch.com/wp-content/uploads/2021/12/04-IWC-Big-Pilot-43.jpg",
        description: "Chiếc đồng hồ phi công oversize biểu tượng của IWC. Vỏ 43mm, nút vặn hình nón cỡ lớn dễ thao tác khi đeo găng tay, chỉ báo dự trữ năng lượng 60 giờ."
    },
    {
        id: "iwc4",
        brand: "IWC",
        name: "Portofino Automatic",
        price: 135000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/iwc-iw356504-portofino-automatic-mens-watch-40mm-1.jpg_980_980.webp",
        description: "Lấy cảm hứng từ vùng biển Portofino nước Ý. Thiết kế tối giản thanh lịch với mặt số trắng, cọc số que mảnh mai và đường kính 40mm cổ điển."
    },
    {
        id: "iwc5",
        brand: "IWC",
        name: "Ingenieur Automatic 40",
        price: 280000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB1va49Z1eXyFCbNpaqid6ByzEtteo5d3-kg&s",
        description: "Dòng thể thao sang trọng với thiết kế bởi Gérald Genta. Vỏ thép 40mm tích hợp dây thép, 5 vít trên bezel tạo nên dấu ấn nhận diện đặc trưng."
    },
    {
        id: "iwc6",
        brand: "IWC",
        name: "Portugieser Perpetual Calendar",
        price: 850000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/iwc-portugieser-perpetual-calendar-mens-watch-44-4mm.jpg_980_980.webp",
        description: "Kiệt tác lịch vạn niên của IWC trong vỏ Portugieser 44.2mm. Hiển thị ngày, thứ, tháng, năm, pha mặt trăng và chỉ báo dự trữ năng lượng 7 ngày."
    },

    // =============================================
    // VACHERON CONSTANTIN - Holy Trinity, est. 1755
    // =============================================
    {
        id: "vc1",
        brand: "Vacheron Constantin",
        name: "Overseas Automatic",
        price: 850000000,
        image: "https://frodos.com.vn/wp-content/uploads/2024/08/Anh-chup-Man-hinh-2024-08-08-luc-15.14.04.png",
        description: "Thuộc 'Holy Trinity' của làng đồng hồ Thụy Sĩ. Vacheron Constantin Overseas với mặt số xanh dương nổi bật và bộ mặt vành bezel mô phỏng chữ thập Maltese."
    },
    {
        id: "vc2",
        brand: "Vacheron Constantin",
        name: "Patrimony Selfwinding",
        price: 750000000,
        image: "https://cdn.luxshopping.vn/Thumnails/Uploads/News/vacheron-constantin-4110u-000r-b905-patrimony-self-winding-36-5mm.png_980_980.webp",
        description: "Dress watch siêu mỏng tuyệt mỹ với độ dày chỉ 8.1mm. Mặt số bạc opaline, cọc số vàng hồng Dauphine và thiết kế tối giản đạt đến đỉnh cao nghệ thuật."
    },
    {
        id: "vc3",
        brand: "Vacheron Constantin",
        name: "FiftySix Complete Calendar",
        price: 680000000,
        image: "https://24kara.com/files/sanpham/21250/1/jpg/dong-ho-vacheron-constantin-fiftysix-complete-calendar-4000e/000a-b439.jpg",
        description: "Lịch đầy đủ trong thiết kế thanh lịch: hiển thị ngày, thứ, tháng và pha mặt trăng. Lấy cảm hứng từ Reference 6073 huyền thoại năm 1956."
    },
    {
        id: "vc4",
        brand: "Vacheron Constantin",
        name: "Traditionnelle Manual-Winding",
        price: 1200000000,
        image: "https://frodos.com.vn/wp-content/uploads/2024/08/Anh-chup-Man-hinh-2024-08-15-luc-11.27.32.png",
        description: "Nghệ thuật chế tác truyền thống ở đỉnh cao. Vỏ vàng hồng 38mm siêu mỏng, bộ máy lên dây thủ công Calibre 4400 được hoàn thiện thủ công Poinçon de Genève."
    },
    {
        id: "vc5",
        brand: "Vacheron Constantin",
        name: "Overseas Chronograph",
        price: 1100000000,
        image: "https://frodos.com.vn/wp-content/uploads/2024/08/Anh-chup-Man-hinh-2024-08-09-luc-10.45.16.png",
        description: "Phiên bản chronograph của Overseas với bộ máy tự động Calibre 5200. Kèm 3 dây đeo thay thế (thép, da, cao su) cùng hệ thống tháo lắp nhanh."
    },
    {
        id: "vc6",
        brand: "Vacheron Constantin",
        name: "Historiques American 1921",
        price: 1450000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK2mSkJP-Ru_RfXMehZX9zfaF3nOyI7JWaLA&s",
        description: "Tái tạo mẫu đồng hồ cushion năm 1921 với mặt số xoay 45 độ độc đáo, cho phép đọc giờ khi tay đặt trên vô lăng. Vỏ vàng trắng 40mm lịch lãm."
    },

    // =============================================
    // BREGUET - Di sản 250 năm chế tác
    // =============================================
    {
        id: "breguet1",
        brand: "Breguet",
        name: "Marine Chronograph",
        price: 640000000,
        image: "https://www.breguet.com/sites/default/files/2025-09/SL_SOUSCRIPTION_HERO_1.1_sRGB.jpg?im=Resize,width=800",
        description: "Di sản hải quân Pháp được truyền tải trong Breguet Marine. Mặt số khắc họa tiết sóng biển phức tạp, cọc số La Mã dạ quang cùng kim Breguet đặc trưng."
    },
    {
        id: "breguet2",
        brand: "Breguet",
        name: "Classique 5177",
        price: 520000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/06/Capture-408.jpg",
        description: "Đồng hồ cổ điển quintessential với mặt số men trắng Grand Feu, kim Breguet blued steel và viền vỏ khắc đồng tiền (coin edge) đặc trưng nhà Breguet."
    },
    {
        id: "breguet3",
        brand: "Breguet",
        name: "Tradition 7097",
        price: 780000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/06/Capture-372.jpg",
        description: "Tôn vinh lịch sử chế tác: mặt kính sapphire lộ hoàn toàn bộ máy phía trước. Bánh xe cân bằng, dây cót và bánh răng hiện ra như một tác phẩm cơ khí nghệ thuật."
    },
    {
        id: "breguet4",
        brand: "Breguet",
        name: "Type XX Chronograph",
        price: 350000000,
        image: "https://revolutionwatch.com/wp-content/uploads/2024/09/06-Breguet-Type-XX-Chronograph-2067.jpg",
        description: "Đồng hồ phi công huyền thoại từng trang bị cho Hải quân Pháp. Thiết kế thể thao cổ điển với flyback chronograph, mặt số đen mờ và vành bezel xoay hai chiều."
    },
    {
        id: "breguet5",
        brand: "Breguet",
        name: "Reine de Naples",
        price: 680000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/07/Capture-67.jpg.webp",
        description: "Dòng đồng hồ nữ lấy cảm hứng từ chiếc đồng hồ đeo tay đầu tiên trong lịch sử, do Abraham-Louis Breguet chế tác cho Hoàng hậu Caroline Murat năm 1810."
    },
    {
        id: "breguet6",
        brand: "Breguet",
        name: "Marine Tourbillon",
        price: 2500000000,
        image: "https://frodos.com.vn/wp-content/uploads/2021/07/Capture-22.jpg.webp",
        description: "Tourbillon trong vỏ Marine vàng hồng. Abraham-Louis Breguet chính là người phát minh cơ chế Tourbillon năm 1801, và mẫu này tôn vinh di sản vĩ đại đó."
    },

    // =============================================
    // SEIKO - Tinh hoa chế tác Nhật Bản
    // =============================================
    {
        id: "seiko1",
        brand: "Seiko",
        name: "Grand Seiko Snowflake",
        price: 155000000,
        image: "https://www.grand-seiko.com/us-en/-/media/Images/GlobalEn/GrandSeiko/Home/collections/Products/SBGA211/05_SBGA211_2_pc.jpg",
        description: "Chiếc đồng hồ chế tác thủ công tinh xảo từ Nhật Bản. Mặt số mô phỏng vân tuyết rơi tại vùng núi Shinshu. Bộ máy Spring Drive cho kim giây trôi mượt mà hoàn hảo."
    },
    {
        id: "seiko2",
        brand: "Seiko",
        name: "Prospex SPB143",
        price: 30000000,
        image: "https://donghoduyanh.com/images/products/2020/03/17/large/dong_ho_seiko_prospex_spb077j1.jpg.webp",
        description: "Đồng hồ lặn 200m theo chuẩn ISO. Mặt số xanh gradient, vành bezel đơn hướng, bộ máy tự động Calibre 6R35 với dự trữ năng lượng 70 giờ."
    },
    {
        id: "seiko3",
        brand: "Seiko",
        name: "Presage Cocktail Time",
        price: 12000000,
        image: "https://donghoduyanh.com/images/products/2025/02/24/large/srpk93j1_1740373257.jpg.webp",
        description: "Lấy cảm hứng từ các loại cocktail Nhật Bản. Mặt số xanh gradient shimmer lấp lánh như thức uống 'Blue Moon', vỏ 40.5mm sang trọng với mức giá dễ tiếp cận."
    },
    {
        id: "seiko4",
        brand: "Seiko",
        name: "Grand Seiko Heritage SBGA413",
        price: 185000000,
        image: "https://grandseikoboutique.us/cdn/shop/files/Grand_Seiko_Heritage_Shunbun_SBGA413_KV.jpg?v=1740109816",
        description: "Mặt số 'Shunbun' lấy cảm hứng từ mùa hoa anh đào với sắc hồng nhạt tuyệt đẹp. Bộ máy Spring Drive 9R65 với độ chính xác ±1 giây/ngày."
    },
    {
        id: "seiko5",
        brand: "Seiko",
        name: "Seiko 5 Sports",
        price: 7500000,
        image: "https://donghoduyanh.com/images/products/2024/12/21/large/ssk035k1_1734753976.jpg.webp",
        description: "Dòng đồng hồ thể thao phổ thông nhưng chất lượng vượt trội. Bộ máy tự động 4R36, hiển thị ngày/thứ, chống nước 100m và thiết kế đa dạng màu sắc."
    },
    {
        id: "seiko6",
        brand: "Seiko",
        name: "Grand Seiko GMT SBGE253",
        price: 220000000,
        image: "https://hpauthentic.vn/wp-content/uploads/2023/11/Grand-Seiko-Sport-Collection-GMT-SBGE253-7.webp",
        description: "Spring Drive GMT cho phép hiển thị 2 múi giờ. Mặt số xanh lá 'Shōji' lấy cảm hứng từ rừng tuyết tùng Nhật Bản, kim giây trôi mượt không tiếng tíc."
    },

    // =============================================
    // TUDOR - Tinh thần phiêu lưu từ Thụy Sĩ
    // =============================================
    {
        id: "tudor1",
        brand: "Tudor",
        name: "Black Bay 58",
        price: 95000000,
        image: "https://media.tudorwatch.com/image/upload/q_auto/f_auto/t_tdr-cover-gallery/c_limit,w_3840/v1/tudorwatch/model-assets/beautyshots/tudor-m79030n-0001",
        description: "Sự tái sinh của dòng đồng hồ lặn cổ điển thập niên 50. Kích thước 39mm hoàn hảo cho mọi cổ tay với viền nhôm đỏ/xanh đặc trưng."
    },
    {
        id: "tudor2",
        brand: "Tudor",
        name: "Black Bay Chrono",
        price: 135000000,
        image: "https://24kara.com/files/sanpham/36945/1/jpg/dong-ho-tudor-black-bay-chrono-79360n-0014.jpg",
        description: "Chronograph thể thao mạnh mẽ với bộ máy tự sản xuất MT5813 (hợp tác cùng Breitling). Mặt số Panda trắng đen đặc trưng, chống nước 200m."
    },
    {
        id: "tudor3",
        brand: "Tudor",
        name: "Pelagos 39",
        price: 145000000,
        image: "https://24kara.com/files/sanpham/31552/1/jpg/dong-ho-tudor-pelagos-m25407n-0001.jpg",
        description: "Đồng hồ lặn chuyên nghiệp 200m trong vỏ Titanium siêu nhẹ. Hệ thống khóa dây tự động điều chỉnh cho phù hợp khi thay đổi áp suất nước."
    },
    {
        id: "tudor4",
        brand: "Tudor",
        name: "Royal 41mm",
        price: 75000000,
        image: "https://24kara.com/files/sanpham/19750/1/jpg/dong-ho-tudor-tudor-royal-m28600-0006.jpg",
        description: "Sự sang trọng thể thao với giá hợp lý. Mặt số xanh hải quân, vành bezel khía vàng và dây thép tích hợp 5 mắt đánh bóng xen kẽ."
    },
    {
        id: "tudor5",
        brand: "Tudor",
        name: "Black Bay GMT",
        price: 115000000,
        image: "https://24kara.com/files/sanpham/34239/1/jpg/dong-ho-tudor-black-bay-58-gmt-m7939g1a0nru-0001.jpg",
        description: "Đồng hồ GMT hai múi giờ với vành bezel xanh-đỏ 'Pepsi'. Bộ máy tự sản xuất MT5652, kim GMT có thể đặt độc lập và dây Jubilee 5 mắt."
    },
    {
        id: "tudor6",
        brand: "Tudor",
        name: "1926 Automatic",
        price: 52000000,
        image: "https://hpauthentic.vn/wp-content/uploads/2024/08/Tudor-1926-Automatic-M91551-0002.webp",
        description: "Dress watch thanh lịch tôn vinh năm thành lập Tudor (1926). Mặt số waffle kẻ vuông tinh tế, vỏ 39mm và bộ máy tự động chuẩn COSC Chronometer."
    },

    // =============================================
    // CASIO - Công nghệ & Sức bền Nhật Bản
    // =============================================
    {
        id: "casio1",
        brand: "Casio",
        name: "G-Shock DW-5600",
        price: 3500000,
        image: "https://cdn.tgdd.vn/Products/Images/7264/322253/g-shock-dw-5600uhr-1dr-nam-1-750x500.jpg",
        description: "Biểu tượng G-Shock vuông cổ điển từ 1983. Chống va đập 10m, chống nước 200m, đèn EL, bấm giờ, hẹn giờ và pin 2 năm. Nhẹ chỉ 53g."
    },
    {
        id: "casio2",
        brand: "Casio",
        name: "G-Shock GA-2100",
        price: 4200000,
        image: "https://cdn.tgdd.vn/Products/Images/7264/289339/g-shock-ga-2100-1a1dr-nam-thumb-fix-600x600.jpg",
        description: "Mệnh danh 'CasiOak' vì thiết kế tương tự AP Royal Oak. Vỏ carbon siêu nhẹ 45mm, cấu trúc carbon Core Guard và màn hình digital + kim analog."
    },
    {
        id: "casio3",
        brand: "Casio",
        name: "G-Shock GMW-B5000D",
        price: 12000000,
        image: "https://cdn.tgdd.vn/Products/Images/7264/283561/g-shock-gmw-b5000g-1dr-nam-2-750x500.jpg",
        description: "G-Shock vuông full kim loại thép không gỉ. Kết nối Bluetooth, đồng bộ giờ qua app, chức năng Solar (năng lượng mặt trời) và Tough Solar Multi-Band 6."
    },
    {
        id: "casio4",
        brand: "Casio",
        name: "G-Shock Mudmaster GWG-2000",
        price: 18000000,
        image: "https://www.casio.com/content/dam/casio/product-info/locales/in/en/timepiece/product/watch/G/GW/GWG/gwg-2000-1a5/assets/GWG%202000%201A5_1.png.transform/main-visual-sp/image.png",
        description: "Đồng hồ chống bùn chuyên nghiệp với cấu trúc Carbon Core Guard. Tích hợp la bàn, đo cao độ, áp suất, nhiệt độ và bước đếm. Năng lượng mặt trời."
    },
    {
        id: "casio5",
        brand: "Casio",
        name: "G-Shock MT-G B3000",
        price: 35000000,
        image: "https://cdn.casio-vietnam.vn/wp-content/uploads/2025/04/MTG-B3000BD-1A2.jpg",
        description: "Dòng cao cấp nhất của G-Shock: vỏ kim loại đúc nguyên khối với cấu trúc Triple G Resist. Kết nối Bluetooth, Multi-Band 6 và thiết kế sang trọng."
    },
    {
        id: "casio6",
        brand: "Casio",
        name: "Edifice EQB-1200D",
        price: 8500000,
        image: "https://cdn.tgdd.vn/Products/Images/7264/283074/edifice-eqb-1200hg-1adr-nam-1-fix-750x500.jpg",
        description: "Dòng Edifice chronograph thể thao. Vỏ thép không gỉ siêu mỏng 42mm, Sapphire crystal, kết nối Bluetooth và Solar power. Thiết kế nam tính, giá tầm trung."
    }

];

// Helper to format currency
const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
