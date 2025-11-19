
export interface PromptItem {
  title: string;
  description: string;
  prompt: string;
}

export interface PromptSection {
  season: string;
  items: PromptItem[];
}

export const translations = {
  vi: {
    // Header
    loadApiKey: 'LẠP API KEY',
    setupShopInfo: 'Thiết lập thông tin Shop',
    setupShopInfoShort: 'Thông tin Shop',
    updateShopInfo: 'Cập nhật thông tin Shop',
    joinZaloGroup: 'Tham gia nhóm Zalo',
    contactAuthor: 'Liên hệ tác giả',
    logout: 'Đăng xuất & Xóa dữ liệu phiên',
    minimizeApp: 'Thu nhỏ ứng dụng',
    exitApp: 'Thoát ứng dụng',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    resetZoom: 'Reset Zoom',

    // App Tabs
    styleTab: 'TẠO DÁNG & QC',
    extractTab: 'TÁCH SẢN PHẨM',
    foldTab: 'GẤP ĐỒ',
    videoTab: 'VIDEO',
    creativeTab: 'PHÔNG NỀN & Xóa Watermark',

    // Tab Info
    styleTabTitle: 'TẠO DÁNG SẢN PHẨM & VIẾT QUẢNG CÁO',
    styleTabDescription: 'Trung tâm sáng tạo toàn diện: từ ảnh ma-nơ-canh chuyên nghiệp, cho AI mặc thử, đến tạo ảnh nghệ thuật và viết nội dung quảng cáo chỉ trong một nốt nhạc.',
    extractTabTitle: 'TÁCH SẢN PHẨM KHỎI NGƯỜI MẪU',
    extractTabDescription: 'Tải lên ảnh người mẫu đang mặc sản phẩm (ảnh feedback, ảnh chụp vội,...), AI sẽ tự động tách riêng sản phẩm ra nền trắng và tạo thêm mặt sau.',
    foldTabTitle: 'GẤP QUẦN ÁO',
    foldTabDescription: 'Tự động tạo ảnh sản phẩm được gấp gọn gàng, chuyên nghiệp. Hoàn hảo để đăng kèm trong bộ ảnh sản phẩm.',
    videoTabTitle: 'TẠO VIDEO SẢN PHẨM',
    videoTabDescription: 'Biến ảnh tĩnh thành các video ngắn đầy thu hút: video 360°, video sáng tạo theo kịch bản, hoặc video người mẫu trình diễn.',
    creativeTabTitle: 'SÁNG TẠO PHÔNG NỀN & LÀM SẠCH ẢNH',
    creativeTabDescription: 'Thay thế phông nền cho sản phẩm của bạn. Tải lên ảnh sản phẩm đã tách nền và để AI tạo ra bối cảnh hoàn hảo.',

    // App.tsx UI
    generating: 'AI đang sáng tạo, vui lòng đợi...',
    generateImages: 'Tạo Ảnh',

    // Style Tab >> Sub-modes
    ghostMannequinMode: 'Ma-nơ-canh Vô hình',
    modelMode: 'Người Mẫu',
    creativeMode: 'Ảnh Sáng tạo',
    adCopyMode: 'Viết QC',

    // Style Tab -> Ghost Mode
    ghostUploadTitle: '1. Tải lên ảnh sản phẩm',
    ghostUploadTip: 'Mẹo: Tải lên cả ảnh mặt trước và mặt sau để AI tạo bộ 4 góc nhìn chính xác nhất.',
    ghostOptionsTitle: '2. Chọn tùy chọn',
    ghostFormFactor: 'Phom dáng:',
    ghostAdult: 'Người lớn',
    ghostChild: 'Trẻ em',
    ghostAdvancedPrompt: 'Sử dụng Prompt Nâng Cao (Chất lượng 8K)',
    ghostUseMaterial: 'Tải ảnh chất liệu vải (dùng khi vải có hoa văn phức tạp)',
    ghostCustomizations: 'Tùy chỉnh thêm (nâng cao):',
    ghostCustomizationsPlaceholder: 'Ví dụ: làm cho áo phồng hơn, thêm hiệu ứng gió thổi',

    // Style Tab -> Model Mode
    modelSourceTitle: '1. Nguồn ảnh sản phẩm',
    modelSourceTip: 'Mẹo: Để có kết quả tốt nhất, hãy tạo ảnh "Ma-nơ-canh Vô hình" trước rồi dùng ảnh đó ở đây.',
    modelOptionsTitle: '2. Chọn người mẫu & tùy chỉnh',
    modelType: 'Loại người mẫu:',
    modelGender: 'Giới tính:',
    modelMale: 'Nam',
    modelFemale: 'Nữ',
    modelUseFace: 'Ghép mặt người mẫu (tùy chọn)',
    modelNewFace: 'Tạo khuôn mặt khác (Đẹp hơn, Tây hơn)',
    modelHoldProduct: 'Cho người mẫu cầm thêm sản phẩm (tùy chọn)',
    modelUseBackdrop: 'Chọn bối cảnh (nên dùng)',
    modelShowBackdropList: 'Hiện danh sách bối cảnh',
    modelHideBackdropList: 'Ẩn danh sách bối cảnh',
    modelSeasonalEvents: 'Theo Mùa & Sự Kiện',
    modelStudioAds: 'Studio & Quảng Cáo',
    modelCustomizations: 'Tùy chỉnh thêm (nếu không chọn bối cảnh):',
    modelRewritePrompt: 'Viết Lại hay hơn',
    modelRewriting: 'Đang viết...',
    modelCustomizationsPlaceholder: 'người mẫu trước phông nền kim loại màu bạc hoặc vàng đồng...',

    // Style Tab -> Creative Mode
    creativeUploadTitle: '1. Tải ảnh sản phẩm (tùy chọn)',
    creativeUploadTip: 'Nếu bạn chọn hoặc tải ảnh lên, AI sẽ biến đổi sản phẩm trong ảnh. Nếu không, AI sẽ tự tạo ảnh mới từ đầu.',
    creativeOptionsTitle: '2. Chọn ý tưởng sáng tạo',
    creativeProductName: 'Tên sản phẩm (để điền vào prompt):',
    creativeProductNamePlaceholder: 'Ví dụ: Áo Sơ Mi Lụa',
    creativeShowIdeas: 'Hiện danh sách ý tưởng',
    creativeHideIdeas: 'Ẩn danh sách ý tưởng',
    creativeGetIdea: 'Lấy ý tưởng',
    creativePrompt: 'Ý tưởng sáng tạo (có thể chỉnh sửa):',
    creativePromptPlaceholder: 'Chọn một ý tưởng ở trên hoặc tự viết yêu cầu của bạn...',

    // Style Tab -> Ad Copy Mode
    adCopyUploadTitle: '1. Chọn hoặc tải ảnh sản phẩm để AI phân tích',
    adCopyInfoTitle: '2. Nhập thông tin cần thiết',
    adCopyInfoPlaceholder: 'Ví dụ: 199K, phong cách hài hước',
    adCopyShopInfoTip: 'Mẹo: Thông tin shop chưa được thiết lập. Hãy thiết lập ở thanh công cụ để AI tự động chèn vào bài viết.',
    seasonSummer: 'Hàng Hè',
    seasonAutumn: 'Hàng Thu',
    seasonWinter: 'Hàng Đông',
    
    // Results Area
    results: 'Kết quả',
    resultsHere: 'Kết quả sẽ xuất hiện ở đây.',
    downloadAll: 'Tải về tất cả',
    view: 'Xem',
    download: 'Tải về',
    createVideo: 'Tạo Video',
    createWalkVideo: 'Tạo Video Dáng Đi',
    cleaning: 'Đang làm sạch...',
    restoreTooltip: 'Hoàn tác về ảnh gốc trước khi làm sạch',
    restore: 'Hoàn tác',
    autoCleanTooltip: 'Để AI tự động tìm và xóa các chi tiết thừa',
    autoClean: 'Tự động',
    manualCleanTooltip: 'Tự dùng bút tô vào vùng cần xóa',
    manualClean: 'Dùng bút',
    deleteThisImage: 'Xóa ảnh này',
    frontView: 'Mặt trước',
    backView: 'Mặt sau',
    topDownView: 'Gấp (nhìn từ trên)',
    perspectiveView: 'Gấp (phối cảnh)',
    
    // Extract Tab
    extractUploadTitle: '1. Tải lên ảnh người mẫu mặc sản phẩm',
    extractOptionsTitle: '2. Chọn loại sản phẩm cần tách',
    extractWholeSet: 'Tách cả bộ',
    extractShirtOnly: 'Chỉ tách áo',
    extractPantsOnly: 'Chỉ tách quần',
    extractViewTitle: '3. Chọn góc nhìn kết quả',
    extractViewFront: 'Chỉ Mặt Trước',
    extractViewBoth: 'Mặt Trước & Mặt Sau',
    extractCustomTitle: 'Tùy chỉnh thêm (tùy chọn)',
    extractCustomPlaceholder: 'Ví dụ: Giữ lại dây lưng, chỉnh lại cổ áo...',
    extracting: 'Đang tách sản phẩm...',
    extractButton: 'Tách Sản Phẩm',

    // Fold Tab
    foldUploadTitle: '1. Tải lên ảnh sản phẩm (chưa gấp)',
    foldUploadTip: 'Mẹo: Để có kết quả tốt nhất, hãy dùng ảnh đã được tạo từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm".',
    folding: 'Đang gấp...',
    foldButton: 'Gấp Sản Phẩm',
    
    // Video Tab
    video360: 'Video 360°',
    videoCreative: 'Video Sáng Tạo',
    videoWalk: 'Dáng đi Người mẫu',
    videoSourceTitle: '1. Nguồn ảnh sản phẩm',
    videoWalkSourceTip: 'Mẹo: Chức năng này hoạt động tốt nhất với ảnh được tạo từ chế độ "Người Mẫu".',
    videoGenericSourceTip: 'Mẹo: Sử dụng ảnh đã tách nền (từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm") để có kết quả đẹp nhất.',
    video360Options: 'Tùy chỉnh (nâng cao)',
    video360Placeholder: 'Mặc định: Video xoay 360° trên nền trắng',
    videoCreativeOptions: '2. Chọn ý tưởng video',
    videoCreativeProductName: 'Tên sản phẩm (để điền vào prompt):',
    videoCreativeProductNamePlaceholder: 'Ví dụ: Váy Dạ Hội Lấp Lánh',
    videoShowIdeas: 'Hiện danh sách ý tưởng',
    videoHideIdeas: 'Ẩn danh sách ý tưởng',
    videoGetIdea: 'Lấy ý tưởng',
    videoPromptHelper: 'Trợ lý Prompt',
    videoCreativePrompt: 'Kịch bản video (có thể chỉnh sửa):',
    videoCreativePromptPlaceholder: 'Chọn một ý tưởng ở trên hoặc tự viết kịch bản của bạn...',
    videoWalkOptions: '2. Chọn loại người mẫu và dáng đi',
    videoWalkTypeChild: 'Trẻ em',
    videoWalkTypeAdult: 'Người lớn',
    videoWalkShowList: 'Hiện danh sách dáng đi',
    videoWalkHideList: 'Ẩn danh sách dáng đi',
    videoWalkPrompt: 'Kịch bản dáng đi (có thể chỉnh sửa):',
    videoWalkPromptPlaceholder: 'Chọn một dáng đi ở trên hoặc tự tùy chỉnh...',
    videoFormat: '3. Chọn định dạng video',
    videoVertical: 'Video Dọc (9:16)',
    videoHorizontal: 'Video Ngang (16:9)',
    videoCreating: 'Đang tạo video',
    videoCreateButton: 'Tạo Video',
    videoLifetimeQuotaTitle: 'Lỗi Hạn Ngạch Trọn Đời',
    videoLifetimeQuotaDesc: 'API Key này đã hết hạn ngạch trọn đời để tạo video. Đây là giới hạn của Google và không thể reset.',
    videoLifetimeQuotaOptions: 'Bạn có các lựa chọn sau:',
    videoLifetimeQuotaOption1: 'Sử dụng key thay thế:',
    videoLifetimeQuotaOption1Link: 'Nhận Key tại đây',
    videoLifetimeQuotaOption2: 'Chuyển sang dùng các tính năng tạo ảnh khác.',
    videoDone: 'Tạo video thành công!',
    videoDownload: 'Tải Video',
    
    // Creative (Background) Tab
    creativeBgUploadTitle: '1. Tải lên ảnh sản phẩm (đã tách nền)',
    creativeBgUploadTip: 'Mẹo: Để có kết quả tốt nhất, hãy dùng ảnh đã được tạo từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm".',
    creativeBgOptionsTitle: '2. Chọn loại hiệu ứng',
    creativeBgCreating: 'Đang tạo phông nền...',
    creativeBgCreateButton: 'Tạo Phông Nền',
    removeWatermark: 'Xóa Watermark - Chữ và dấu trên ảnh',
    removingWatermark: 'Đang xóa watermark...',
    creativeShowBackgroundList: 'Hiện danh sách bối cảnh mẫu (60+)',
    creativeHideBackgroundList: 'Ẩn danh sách',
    preserveHumanSubject: 'Tách lấy nhân',
    
    // Ad Copy Results
    adCopyResultTitle: 'Kết quả bài viết',
    adCopyLoading: 'AI đang phân tích và viết bài...',
    adCopyResultSources: 'Nguồn tham khảo:',
    adCopyResultPlaceholder: 'Nội dung quảng cáo sẽ xuất hiện ở đây.',
    audioGenerating: 'Đang tạo giọng đọc...',
    audioGenerate: 'Tạo giọng đọc MP3',
    imageFromTextGenerating: 'Đang tạo ảnh...',
    imageFromTextGenerate: 'Tạo ảnh cho nội dung này',
    audioDownload: 'Tải âm thanh',
    adCopyCopy: 'Sao chép',
    adCopyCopied: 'Đã sao chép!',
    adCopySpeak: 'Đọc bài viết',
    adCopyStop: 'Dừng đọc',
    imageFromTextResultTitle: 'Ảnh được tạo từ nội dung',
    imageFromTextResultAlt: 'Ảnh quảng cáo được tạo bởi AI',
    close: 'Đóng',
    // Custom Audio Player
    playerPlay: 'Phát',
    playerPause: 'Tạm dừng',
    playerStop: 'Dừng',
    playerDownload: 'Tải về file âm thanh',

    // Quota Error
    quotaErrorTitle: 'Lỗi Hạn Ngạch API',
    quotaErrorDesc: 'Hạn ngạch API cho Project này đã được sử dụng hết. Vui lòng sử dụng một API Key từ một Google Cloud Project khác.',
    quotaStep1: 'Bước 1: Tạo một Google Cloud Project HOÀN TOÀN MỚI.',
    quotaStep2: 'Bước 2: Trong Project mới đó, hãy BẬT (ENABLE) "Generative Language API".',
    quotaStep2Link: 'Bật tại đây',
    quotaStep3: 'Bước 3: Tạo một API Key mới trong Project đó và dán vào ứng dụng.',
    
    // Aspect Ratio
    aspectRatio: '3. Tỷ lệ khung hình',
    
    // Placeholder for complex data to avoid runtime errors
    creativeConceptPrompts: [
        'Một poster phim hành động của sản phẩm, với hiệu ứng cháy nổ và ánh sáng kịch tính.',
        'Sản phẩm được nhân cách hóa thành một nhân vật hoạt hình dễ thương đang phiêu lưu trong một thế giới thần tiên.',
        'Ảnh chụp macro sản phẩm, nhấn mạnh vào chất liệu vải, với các giọt nước đọng trên bề mặt.',
        'Sản phẩm được trưng bày trong một viện bảo tàng nghệ thuật, như một tác phẩm điêu khắc quý giá.'
    ],
    
    // Creative Prompts Data - New Categorized List
    creativePromptsData: [
      { season: 'Nghệ Thuật & Phim Ảnh', items: [
          { title: 'Poster Phim Hành Động', description: 'Hiệu ứng cháy nổ, khói lửa, kịch tính, bom tấn Hollywood.', prompt: 'Một poster phim hành động bom tấn với sản phẩm là nhân vật chính, hiệu ứng cháy nổ hoành tráng, tia lửa điện, khói bụi và ánh sáng kịch tính tương phản cao.' },
          { title: 'Phong Cách Anime', description: 'Nét vẽ hoạt hình Nhật Bản, bầu trời xanh, mây trắng, rực rỡ.', prompt: 'Sản phẩm được vẽ theo phong cách Anime Nhật Bản chất lượng cao, bầu trời xanh thẳm, mây trắng cuồn cuộn, ánh sáng rực rỡ và các chi tiết lấp lánh.' },
          { title: 'Tranh Sơn Dầu Cổ Điển', description: 'Nét cọ sơn dầu, khung cảnh thời Phục Hưng, sang trọng, nghệ thuật.', prompt: 'Sản phẩm xuất hiện như một kiệt tác trong bức tranh sơn dầu thời Phục Hưng, với các nét cọ dày, ánh sáng chiaroscuro huyền bí và khung cảnh cổ điển sang trọng.' },
          { title: 'Cyberpunk Neon', description: 'Thành phố tương lai, đèn neon xanh tím, mưa, phản chiếu.', prompt: 'Sản phẩm đặt trong thành phố Cyberpunk tương lai, rực rỡ với đèn neon xanh và tím, đường phố ướt mưa phản chiếu ánh sáng, không khí công nghệ cao.' }
      ]},
      { season: 'Thiên Nhiên & Giả Tưởng', items: [
          { title: 'Đảo Bay Thần Tiên', description: 'Sản phẩm trên hòn đảo bay lơ lửng, thác nước, mây trôi.', prompt: 'Sản phẩm nằm trên một hòn đảo bay lơ lửng giữa bầu trời, có thác nước nhỏ chảy xuống, dây leo xanh mướt và những đám mây trôi bồng bềnh xung quanh.' },
          { title: 'Thế Giới Tí Hon', description: 'Sản phẩm khổng lồ trong khu rừng nấm hoặc thành phố tí hon.', prompt: 'Sản phẩm khổng lồ đặt giữa một khu rừng nấm tí hon phát sáng, với những ngôi nhà nhỏ xíu và cư dân tí hon đang ngước nhìn.' },
          { title: 'Băng Giá Vĩnh Cửu', description: 'Hang động băng, tinh thể tuyết, ánh sáng xanh lạnh lẽo.', prompt: 'Sản phẩm đóng băng nghệ thuật trong một hang động băng giá vĩnh cửu, xung quanh là các tinh thể tuyết lấp lánh và ánh sáng xanh dương lạnh lẽo, huyền bí.' },
          { title: 'Sa Mạc Huyền Bí', description: 'Cát vàng trải dài, bầu trời đầy sao, kim tự tháp, ảo ảnh.', prompt: 'Sản phẩm nằm giữa sa mạc cát vàng mênh mông dưới bầu trời đêm đầy sao dải ngân hà, phía xa là bóng dáng kim tự tháp và ảo ảnh lung linh.' }
      ]},
      { season: 'Hiệu Ứng & Chất Liệu', items: [
          { title: 'Bùng Nổ Nước', description: 'Tia nước bắn tung tóe, sảng khoái, tinh khiết, slow-motion.', prompt: 'Sản phẩm tương tác với dòng nước bùng nổ mạnh mẽ, các giọt nước bắn tung tóe xung quanh tạo thành vương miện nước, chụp ở tốc độ cao sắc nét.' },
          { title: 'Khói Màu Nghệ Thuật', description: 'Những dải khói màu uốn lượn, ma mị, mềm mại bao quanh.', prompt: 'Sản phẩm được bao quanh bởi những dải khói màu (hồng, xanh, tím) uốn lượn nghệ thuật, tạo cảm giác ma mị, mềm mại và bí ẩn.' },
          { title: 'Vàng Chảy Sang Trọng', description: 'Dòng vàng lỏng chảy quanh sản phẩm, kim loại, cao cấp.', prompt: 'Sản phẩm được bao phủ một phần bởi dòng vàng lỏng đang chảy xuống, tạo cảm giác kim loại nóng chảy, sang trọng, quyền lực và đắt tiền.' }
      ]}
    ],

    // MASSIVE LIST OF CUSTOM BACKGROUNDS (60 World, 20 Entrepreneur, 20 Luxury)
    creativeCustomBackgrounds: [
        { season: '60 Cảnh Đẹp Thế Giới (Âu - Mỹ - Á)', items: [
            { title: 'Tháp Eiffel (Paris)', description: 'Lãng mạn, cổ điển, Paris.', prompt: 'Đặt sản phẩm trước tháp Eiffel ở Paris, bầu trời hoàng hôn lãng mạn, ánh đèn lung linh.' },
            { title: 'Tượng Nữ Thần Tự Do (NYC)', description: 'Hiện đại, biểu tượng Mỹ.', prompt: 'Sản phẩm nổi bật trước tượng Nữ Thần Tự Do và đường chân trời New York hùng vĩ, ánh nắng rực rỡ.' },
            { title: 'Vạn Lý Trường Thành (China)', description: 'Hùng vĩ, lịch sử.', prompt: 'Đặt sản phẩm trên Vạn Lý Trường Thành trải dài ngút ngàn giữa núi non hùng vĩ, ánh sáng tự nhiên.' },
            { title: 'Santorini (Hy Lạp)', description: 'Trắng xanh, biển Địa Trung Hải.', prompt: 'Sản phẩm đặt trên ban công trắng nhìn ra biển xanh thẳm ở Santorini, mái vòm xanh đặc trưng, nắng vàng.' },
            { title: 'Kim Tự Tháp (Ai Cập)', description: 'Huyền bí, sa mạc.', prompt: 'Sản phẩm trước quần thể Kim Tự Tháp Giza, Ai Cập, nền cát vàng sa mạc và bầu trời xanh không gợn mây.' },
            { title: 'Tháp Đồng Hồ Big Ben (London)', description: 'Cổ kính, quý tộc Anh.', prompt: 'Sản phẩm đặt bên bờ sông Thames với tháp Big Ben và cầu Westminster phía sau, không khí sương mù London đặc trưng.' },
            { title: 'Núi Phú Sĩ (Nhật Bản)', description: 'Hoa anh đào, thanh bình.', prompt: 'Sản phẩm trước núi Phú Sĩ phủ tuyết trắng, tiền cảnh là cành hoa anh đào nở rộ, hồ nước tĩnh lặng.' },
            { title: 'Đấu Trường La Mã (Rome)', description: 'Cổ đại, kiến trúc La Mã.', prompt: 'Sản phẩm đặt trước Đấu trường La Mã Colosseum hùng vĩ dưới ánh nắng chiều vàng ấm áp.' },
            { title: 'Taj Mahal (Ấn Độ)', description: 'Kiến trúc trắng tinh khôi.', prompt: 'Sản phẩm phản chiếu trên hồ nước trước lăng mộ Taj Mahal trắng tinh khôi, bầu trời bình minh hồng nhạt.' },
            { title: 'Cầu Cổng Vàng (San Francisco)', description: 'Hiện đại, sương mù.', prompt: 'Sản phẩm nổi bật với nền là cầu Cổng Vàng màu đỏ cam rực rỡ trong sương sớm San Francisco.' },
            { title: 'Maldives (Biển Đảo)', description: 'Resort trên biển, nước trong vắt.', prompt: 'Sản phẩm đặt trên sàn gỗ của resort 5 sao Maldives, xung quanh là nước biển xanh ngọc bích trong vắt.' },
            { title: 'Nhà Hát Opera Sydney (Úc)', description: 'Kiến trúc độc đáo, biển.', prompt: 'Sản phẩm trước Nhà hát Opera Sydney hình cánh buồm, ánh nắng rực rỡ phản chiếu trên mặt nước cảng Sydney.' },
            { title: 'Quảng Trường Thời Đại (NYC)', description: 'Sôi động, đèn LED.', prompt: 'Sản phẩm giữa Quảng trường Thời đại Times Square rực rỡ ánh đèn neon và biển quảng cáo, không khí đô thị sầm uất.' },
            { title: 'Burj Khalifa (Dubai)', description: 'Cao ốc, sang trọng.', prompt: 'Sản phẩm với nền là tòa tháp Burj Khalifa chọc trời và đài phun nước Dubai, phong cách hiện đại, xa hoa.' },
            { title: 'Tháp nghiêng Pisa (Ý)', description: 'Kiến trúc độc đáo.', prompt: 'Sản phẩm đặt trên bãi cỏ xanh với tháp nghiêng Pisa nổi tiếng làm nền phía sau.' },
            { title: 'Machu Picchu (Peru)', description: 'Núi non, cổ đại.', prompt: 'Sản phẩm đặt giữa tàn tích Machu Picchu trên đỉnh núi cao, mây trắng bao phủ xung quanh.' },
            { title: 'Vịnh Hạ Long (Việt Nam)', description: 'Non nước hữu tình.', prompt: 'Sản phẩm trên du thuyền sang trọng lướt giữa Vịnh Hạ Long với hàng ngàn đảo đá vôi hùng vĩ.' },
            { title: 'Venice (Ý)', description: 'Kênh đào, thuyền Gondola.', prompt: 'Sản phẩm đặt trên thuyền Gondola trôi nhẹ trên kênh đào Venice lãng mạn, hai bên là nhà cổ kính.' },
            { title: 'Hollywood Sign (LA)', description: 'Điện ảnh, nổi tiếng.', prompt: 'Sản phẩm với nền là đồi Hollywood và dòng chữ Hollywood Sign nổi tiếng phía xa.' },
            { title: 'Thác Niagara (Canada/Mỹ)', description: 'Hùng vĩ, nước chảy.', prompt: 'Sản phẩm trước thác Niagara đổ xuống ầm ầm, hơi nước bốc lên tạo cầu vồng.' },
            { title: 'Lâu đài Neuschwanstein (Đức)', description: 'Cổ tích, rừng núi.', prompt: 'Sản phẩm trước lâu đài cổ tích Neuschwanstein nằm trên đỉnh núi giữa rừng cây mùa thu.' },
            { title: 'Bali (Indonesia)', description: 'Xích đu, ruộng bậc thang.', prompt: 'Sản phẩm đặt trên xích đu Bali nổi tiếng, phía sau là ruộng bậc thang xanh mướt và rừng nhiệt đới.' },
            { title: 'Tháp Tokyo (Nhật Bản)', description: 'Đô thị, đèn đỏ.', prompt: 'Sản phẩm với nền là tháp Tokyo đỏ rực rỡ giữa lòng thành phố Tokyo về đêm.' },
            { title: 'Marina Bay Sands (Singapore)', description: 'Hiện đại, xanh.', prompt: 'Sản phẩm trước tổ hợp Marina Bay Sands và Gardens by the Bay, phong cách tương lai xanh.' },
            { title: 'Central Park (NYC)', description: 'Thiên nhiên giữa phố.', prompt: 'Sản phẩm đặt trên ghế đá công viên Central Park mùa thu, phía sau là các tòa nhà chọc trời Manhattan.' },
            { title: 'Đảo Jeju (Hàn Quốc)', description: 'Biển, đá đen, hoa cải.', prompt: 'Sản phẩm trên cánh đồng hoa cải vàng rực rỡ ở đảo Jeju, xa xa là biển xanh và đá núi lửa.' },
            { title: 'Cối xay gió (Hà Lan)', description: 'Hoa tulip, đồng quê.', prompt: 'Sản phẩm giữa cánh đồng hoa Tulip đủ màu sắc và cối xay gió Hà Lan cổ điển.' },
            { title: 'Cappadocia (Thổ Nhĩ Kỳ)', description: 'Khinh khí cầu.', prompt: 'Sản phẩm đặt trên sân thượng với hàng trăm khinh khí cầu bay lên trong bình minh Cappadocia.' },
            { title: 'Phượng Hoàng Cổ Trấn (TQ)', description: 'Cổ kính, sông nước.', prompt: 'Sản phẩm bên dòng Đà Giang thơ mộng tại Phượng Hoàng Cổ Trấn, đèn lồng đỏ treo cao.' },
            { title: 'Thụy Sĩ (Dãy Alps)', description: 'Núi tuyết, hồ xanh.', prompt: 'Sản phẩm trước khung cảnh núi tuyết Alps hùng vĩ và hồ nước trong xanh phẳng lặng của Thụy Sĩ.' },
            { title: 'Bảo tàng Louvre (Pháp)', description: 'Kim tự tháp kính.', prompt: 'Sản phẩm trước kim tự tháp kính bảo tàng Louvre, ánh đèn vàng ấm áp buổi chập tối.' },
            { title: 'Cầu Brooklyn (NYC)', description: 'Kiến trúc dây văng.', prompt: 'Sản phẩm đặt trên cầu Brooklyn với dây văng đặc trưng và nền là các tòa nhà cao tầng New York.' },
            { title: 'Biển Hawaii', description: 'Lướt sóng, núi lửa.', prompt: 'Sản phẩm trên bãi biển Hawaii cát vàng, sóng biển cuộn trào và núi lửa phía xa.' },
            { title: 'Tử Cấm Thành (Bắc Kinh)', description: 'Hoàng cung, uy nghiêm.', prompt: 'Sản phẩm trước cổng Ngọ Môn của Tử Cấm Thành, kiến trúc mái ngói vàng uy nghiêm.' },
            { title: 'Phố cổ Hội An (Việt Nam)', description: 'Đèn lồng, tường vàng.', prompt: 'Sản phẩm trên con phố cổ Hội An với tường vàng đặc trưng và hàng ngàn đèn lồng lung linh.' },
            { title: 'Tháp Petronas (Malaysia)', description: 'Tháp đôi, hiện đại.', prompt: 'Sản phẩm nổi bật trước tháp đôi Petronas sáng rực rỡ trong đêm Kuala Lumpur.' },
            { title: 'Cầu Vàng (Đà Nẵng)', description: 'Bàn tay khổng lồ.', prompt: 'Sản phẩm đặt trên Cầu Vàng được nâng đỡ bởi đôi bàn tay khổng lồ giữa mây núi Bà Nà.' },
            { title: 'Bãi biển Copacabana (Brazil)', description: 'Sôi động, Nam Mỹ.', prompt: 'Sản phẩm trên bãi biển Copacabana nhộn nhịp, lát gạch sóng lượn đặc trưng và núi Sugarloaf.' },
            { title: 'Làng Hallstatt (Áo)', description: 'Hồ, núi, nhà cổ.', prompt: 'Sản phẩm trước ngôi làng Hallstatt thơ mộng bên hồ, phản chiếu bóng núi và nhà thờ.' },
            { title: 'Thung lũng Monument (Mỹ)', description: 'Miền viễn tây.', prompt: 'Sản phẩm giữa thung lũng Monument Valley với các cột đá đỏ khổng lồ, phong cách cao bồi.' },
            { title: 'Rừng tre Arashiyama (Nhật)', description: 'Xanh mát, tĩnh lặng.', prompt: 'Sản phẩm giữa con đường rợp bóng tre xanh mát tại rừng tre Arashiyama, Kyoto.' },
            { title: 'Tháp CN (Toronto)', description: 'Skyline Canada.', prompt: 'Sản phẩm với nền là tháp CN Tower và đường chân trời Toronto bên hồ Ontario.' },
            { title: 'Nhà thờ St. Basil (Nga)', description: 'Mái vòm củ hành.', prompt: 'Sản phẩm trước nhà thờ St. Basil rực rỡ sắc màu trên Quảng trường Đỏ, Moscow.' },
            { title: 'Petra (Jordan)', description: 'Thành phố đá.', prompt: 'Sản phẩm trước kho bạc Al-Khazneh được tạc vào vách đá hồng tại Petra.' },
            { title: 'Đảo Phục Sinh', description: 'Tượng đá Moai.', prompt: 'Sản phẩm đặt cạnh những bức tượng đá Moai bí ẩn trên đảo Phục Sinh.' },
            { title: 'Vườn Gardens by the Bay', description: 'Cây siêu khổng lồ.', prompt: 'Sản phẩm dưới bóng những Siêu Cây (Supertrees) phát sáng lung linh tại Singapore.' },
            { title: 'Hang Sơn Đoòng (Việt Nam)', description: 'Hang động lớn nhất.', prompt: 'Sản phẩm đặt tại vị trí hố sụt trong hang Sơn Đoòng với ánh nắng chiếu xuống thảm thực vật xanh.' },
            { title: 'Hẻm núi Grand Canyon (Mỹ)', description: 'Vực sâu, hùng vĩ.', prompt: 'Sản phẩm trên vách đá nhìn xuống hẻm núi Grand Canyon hùng vĩ với các lớp đá đỏ.' },
            { title: 'Lâu đài Edinburgh (Scotland)', description: 'Cổ kính, đồi núi.', prompt: 'Sản phẩm trước lâu đài Edinburgh uy nghi nằm trên ngọn đồi đá giữa thành phố.' },
            { title: 'Bờ biển Amalfi (Ý)', description: 'Nhà trên vách đá.', prompt: 'Sản phẩm với nền là những ngôi nhà đầy màu sắc xếp tầng trên vách đá bờ biển Amalfi.' },
            { title: 'Chùa Vàng (Thái Lan)', description: 'Rực rỡ, tâm linh.', prompt: 'Sản phẩm trước cung điện Hoàng gia Thái Lan và chùa Phật Ngọc rực rỡ ánh vàng.' },
            { title: 'Tháp Taipei 101 (Đài Loan)', description: 'Hình cây tre.', prompt: 'Sản phẩm trước tòa tháp Taipei 101 hình cây tre vươn cao giữa thành phố Đài Bắc.' },
            { title: 'Cánh đồng oải hương (Pháp)', description: 'Tím ngắt, Provence.', prompt: 'Sản phẩm giữa cánh đồng hoa oải hương tím ngắt trải dài tận chân trời tại Provence.' },
            { title: 'Nam Cực', description: 'Băng tuyết, chim cánh cụt.', prompt: 'Sản phẩm đặt trên tảng băng trôi tại Nam Cực, phía sau là đàn chim cánh cụt.' },
            { title: 'Khu bảo tồn Masai Mara (Kenya)', description: 'Savanna, hoang dã.', prompt: 'Sản phẩm giữa đồng cỏ Savanna châu Phi với cây keo đơn độc và hoàng hôn đỏ rực.' },
            { title: 'Thác Iguazu (Argentina/Brazil)', description: 'Thác nước khổng lồ.', prompt: 'Sản phẩm trước hệ thống thác Iguazu hùng vĩ, bọt nước trắng xóa.' },
            { title: 'Đền Angkor Wat (Campuchia)', description: 'Di tích, rêu phong.', prompt: 'Sản phẩm trước ngôi đền Angkor Wat cổ kính phản chiếu xuống hồ nước lúc bình minh.' },
            { title: 'Thành phố cổ Dubrovnik', description: 'Tường thành, biển Adriatic.', prompt: 'Sản phẩm trên tường thành cổ Dubrovnik nhìn xuống mái ngói đỏ và biển xanh.' },
            { title: 'Núi Bàn (Nam Phi)', description: 'Núi phẳng, mây phủ.', prompt: 'Sản phẩm với nền là Núi Bàn (Table Mountain) phẳng lì được mây bao phủ tại Cape Town.' },
            { title: 'Hồ Louise (Canada)', description: 'Nước xanh ngọc.', prompt: 'Sản phẩm trước hồ Louise màu xanh ngọc bích, bao quanh bởi núi tuyết và rừng thông.' }
        ]},
        { season: '20 Cảnh Doanh Nhân Thành Đạt', items: [
            { title: 'Máy Bay Riêng (Private Jet)', description: 'Nội thất da, sang trọng.', prompt: 'Sản phẩm đặt trên bàn làm việc ốp gỗ bên trong khoang máy bay tư nhân sang trọng, nhìn ra cửa sổ mây trắng.' },
            { title: 'Văn Phòng CEO View Panorama', description: 'Kính tràn, view thành phố.', prompt: 'Sản phẩm trên bàn làm việc lớn trong văn phòng CEO tầng cao nhất, view toàn cảnh thành phố hiện đại qua cửa kính.' },
            { title: 'Sân Khấu TED Talk', description: 'Ánh đèn, thuyết trình.', prompt: 'Sản phẩm đặt trên bục diễn thuyết tại sân khấu hội nghị lớn kiểu TED Talk, ánh đèn spotlight chiếu vào.' },
            { title: 'Sân Golf Đẳng Cấp', description: 'Cỏ xanh, xe điện.', prompt: 'Sản phẩm đặt trên xe điện sân golf, nền là sân cỏ xanh mướt và hồ nước của câu lạc bộ golf thượng lưu.' },
            { title: 'Du Thuyền Triệu Đô', description: 'Sàn gỗ, biển khơi.', prompt: 'Sản phẩm đặt trên bàn tiệc ngoài trời của siêu du thuyền, ly champagne và biển xanh mênh mông.' },
            { title: 'Phòng Họp Boardroom', description: 'Nghiêm túc, quyết sách.', prompt: 'Sản phẩm trên bàn họp dài bằng gỗ gụ bóng loáng trong phòng họp hội đồng quản trị cao cấp.' },
            { title: 'Sảnh Khách Sạn 5 Sao', description: 'Đèn chùm, đá cẩm thạch.', prompt: 'Sản phẩm đặt tại sảnh chờ khách sạn 5 sao, nền đá cẩm thạch và đèn chùm pha lê lộng lẫy.' },
            { title: 'Lễ Ký Kết Hợp Đồng', description: 'Bắt tay, trang trọng.', prompt: 'Sản phẩm đặt trên bàn ký kết hợp đồng, bên cạnh bút ký cao cấp và tài liệu da.' },
            { title: 'Thư Viện Gia Đình', description: 'Sách cổ, ghế da.', prompt: 'Sản phẩm trong thư viện riêng ốp gỗ tối màu, kệ sách cao tới trần và ghế bành da cổ điển.' },
            { title: 'Quầy Bar Lounge Skybar', description: 'View đêm, cocktail.', prompt: 'Sản phẩm trên quầy bar của Sky Lounge tầng thượng, view thành phố về đêm lung linh ánh đèn.' },
            { title: 'Showroom Siêu Xe', description: 'Xe sang, sàn bóng.', prompt: 'Sản phẩm đặt trong showroom siêu xe, phản chiếu trên sàn gạch bóng loáng cạnh những chiếc xe đắt tiền.' },
            { title: 'Biệt Thự Có Hồ Bơi', description: 'Hiện đại, nghỉ dưỡng.', prompt: 'Sản phẩm bên cạnh hồ bơi vô cực của biệt thự hiện đại, ghế nằm sang trọng và dù che nắng.' },
            { title: 'Hầm Rượu Vang', description: 'Thùng gỗ, ánh sáng ấm.', prompt: 'Sản phẩm đặt trên thùng gỗ sồi trong hầm rượu vang lâu đời, ánh sáng vàng ấm cúng.' },
            { title: 'Khoang Hạng Nhất', description: 'Ghế nằm, phục vụ.', prompt: 'Sản phẩm trên bàn ăn của khoang ghế hạng nhất máy bay, ly rượu vang và khăn trải trắng.' },
            { title: 'Phòng Gym Penthouse', description: 'Tập luyện, view đẹp.', prompt: 'Sản phẩm trong phòng gym riêng tại Penthouse, thiết bị hiện đại và view nhìn ra thành phố.' },
            { title: 'Bữa Sáng Doanh Nhân', description: 'Cafe, báo chí.', prompt: 'Sản phẩm bên cạnh tách cafe espresso, tờ báo tài chính và kính mắt trên bàn ăn sáng sang trọng.' },
            { title: 'Thảm Đỏ Sự Kiện', description: 'Flash, danh tiếng.', prompt: 'Sản phẩm đặt trên bục trưng bày tại thảm đỏ sự kiện, ánh đèn flash máy ảnh nhấp nháy phía sau.' },
            { title: 'Trực Thăng Đáp', description: 'Sân thượng, gió.', prompt: 'Sản phẩm trên bãi đáp trực thăng sân thượng tòa nhà chọc trời, cánh quạt quay và gió thổi.' },
            { title: 'Đồng Hồ & Vest', description: 'Cận cảnh, lịch lãm.', prompt: 'Sản phẩm đặt cạnh tay áo vest lịch lãm và đồng hồ cao cấp trên bàn làm việc.' },
            { title: 'Thẻ Đen Quyền Lực', description: 'Ví da, thanh toán.', prompt: 'Sản phẩm đặt cạnh ví da hàng hiệu và thẻ tín dụng đen quyền lực trên mặt bàn đá.' }
        ]},
        { season: '20 Cảnh Xe Sang & Đồng Hồ', items: [
            { title: 'Rolls Royce Phantom', description: 'Vô lăng, bầu trời sao.', prompt: 'Sản phẩm đặt trên bảng taplo ốp gỗ quý của xe Rolls Royce Phantom, trần xe bầu trời sao lấp lánh.' },
            { title: 'Ferrari & Patek Philippe', description: 'Đỏ rực, tốc độ.', prompt: 'Sản phẩm đặt trên nắp capo xe Ferrari đỏ rực, bên cạnh là đồng hồ Patek Philippe Nautilus.' },
            { title: 'Mercedes G63 AMG', description: 'Mạnh mẽ, hầm hố.', prompt: 'Sản phẩm đặt trên nắp capo vuông vức của Mercedes G63 AMG màu đen nhám, bối cảnh đường phố.' },
            { title: 'Bentley Flying Spur', description: 'Sang trọng, êm ái.', prompt: 'Sản phẩm đặt ở ghế sau bọc da cao cấp của xe Bentley, bàn làm việc gập và ly rượu.' },
            { title: 'Lamborghini Aventador', description: 'Góc cạnh, thể thao.', prompt: 'Sản phẩm đặt cạnh cửa cắt kéo mở lên của siêu xe Lamborghini Aventador màu vàng.' },
            { title: 'Porsche 911 & Rolex', description: 'Kinh điển, Daytona.', prompt: 'Sản phẩm đặt trên vô lăng xe Porsche 911, cổ tay đeo đồng hồ Rolex Daytona.' },
            { title: 'Bugatti Chiron', description: 'Tốc độ tối thượng.', prompt: 'Sản phẩm đặt trước lưới tản nhiệt móng ngựa đặc trưng của siêu xe Bugatti Chiron.' },
            { title: 'Audemars Piguet Royal Oak', description: 'Cận cảnh đồng hồ.', prompt: 'Ảnh chụp cận cảnh sản phẩm đặt cạnh đồng hồ Audemars Piguet Royal Oak trên nền nhung đen.' },
            { title: 'Range Rover Autobiography', description: 'SUV sang trọng.', prompt: 'Sản phẩm đặt trên bệ tỳ tay trung tâm của xe Range Rover Autobiography, nội thất da kem.' },
            { title: 'Aston Martin DB11', description: 'Phong cách điệp viên.', prompt: 'Sản phẩm đặt trên nắp capo xe Aston Martin bạc, bối cảnh đường đua Monaco.' },
            { title: 'Hublot Big Bang', description: 'Thể thao, cá tính.', prompt: 'Sản phẩm đặt cạnh đồng hồ Hublot Big Bang dây cao su trên nền sợi carbon.' },
            { title: 'Maybach S-Class', description: 'Ông chủ, ly bạc.', prompt: 'Sản phẩm đặt giữa hai ghế sau xe Maybach, bên cạnh bộ ly bạc Champagne.' },
            { title: 'Richard Mille', description: 'Công nghệ cao.', prompt: 'Sản phẩm đặt cạnh đồng hồ Richard Mille lộ cơ phức tạp trên nền kim loại Titanium.' },
            { title: 'McLaren 720S', description: 'Cửa cánh bướm.', prompt: 'Sản phẩm đặt dưới cánh cửa mở kiểu cánh bướm của McLaren 720S màu cam.' },
            { title: 'Tesla Model X Plaid', description: 'Công nghệ tương lai.', prompt: 'Sản phẩm đặt trên màn hình điều khiển trung tâm khổng lồ của xe Tesla Model X.' },
            { title: 'Omega Speedmaster', description: 'Mặt trăng, không gian.', prompt: 'Sản phẩm đặt cạnh đồng hồ Omega Speedmaster trên nền đá tối màu như bề mặt mặt trăng.' },
            { title: 'Maserati GranTurismo', description: 'Âm thanh, Ý.', prompt: 'Sản phẩm đặt trên ghế da đỏ của xe Maserati, logo cây đinh ba nổi bật.' },
            { title: 'Lexus LX600', description: 'Chủ tịch, bề thế.', prompt: 'Sản phẩm đặt trên bệ tỳ tay to bản của xe Lexus LX600, không gian rộng rãi.' },
            { title: 'Vacheron Constantin', description: 'Cổ điển, tinh tế.', prompt: 'Sản phẩm đặt cạnh đồng hồ Vacheron Constantin dây da cá sấu trên bàn gỗ sồi.' },
            { title: 'Bộ sưu tập chìa khóa', description: 'Nhiều xe sang.', prompt: 'Sản phẩm đặt giữa bộ sưu tập chìa khóa xe Ferrari, Lamborghini, Bentley trên bàn đá cẩm thạch.' }
        ]}
    ],
    
    videoCreativeConceptPrompts: [
        'Video cinematic quay chậm, máy quay bay vòng quanh sản phẩm đang trôi nổi giữa một vườn hoa anh đào.',
        'Video stop-motion vui nhộn, sản phẩm tự di chuyển và nhảy múa theo điệu nhạc.',
        'Video quảng cáo theo phong cách retro thập niên 80, với màu sắc neon và hiệu ứng hình ảnh cổ điển.'
    ],
    
    // Walking Prompts - Restored
    childWalkPromptsData: [
        { season: 'Dáng Đi Cơ Bản', items: [
            { title: 'Đi bộ vui vẻ', description: 'Bé đi bộ tự nhiên, mỉm cười tươi tắn.', prompt: 'A happy child model walking naturally forward, smiling brightly.' },
            { title: 'Chạy nhảy năng động', description: 'Bé chạy nhẹ nhàng, thể hiện sự năng động.', prompt: 'A child model running playfully forward, full of energy.' }
        ]}
    ],
    adultWalkPromptsData: [
        { season: 'Sàn Diễn Thời Trang', items: [
            { title: 'Catwalk Tự tin', description: 'Dáng đi người mẫu chuyên nghiệp, thần thái tự tin.', prompt: 'A professional fashion model walking confidently on a runway.' },
            { title: 'Thanh Lịch', description: 'Dáng đi nhẹ nhàng, quý phái.', prompt: 'A model walking elegantly and gracefully.' }
        ]},
        { season: 'Đời Thường', items: [
            { title: 'Dạo Phố', description: 'Đi bộ tự nhiên trên đường phố.', prompt: 'A model walking casually on a city street.' },
            { title: 'Năng Động', description: 'Đi bộ nhanh, phong cách thể thao.', prompt: 'A model walking briskly with athletic energy.' }
        ]}
    ],

    // Seasonal Prompts - Restored & Expanded
    seasonalPromptsBaseData: [
      { season: 'Mùa Xuân & Tết Nguyên Đán', items: [
          { title: 'Tết Truyền Thống', description: 'Không gian nhà cổ, cành đào, bánh chưng, câu đối đỏ.', prompt: '' },
          { title: 'Vườn Xuân Rực Rỡ', description: 'Vườn hoa xuân khoe sắc, bướm lượn, nắng ấm.', prompt: '' },
          { title: 'Phố Ông Đồ', description: 'Phố cổ với giấy đỏ, mực tàu, nét đẹp văn hóa.', prompt: '' }
      ]},
      { season: 'Mùa Hè & Du Lịch', items: [
          { title: 'Bãi Biển Nhiệt Đới', description: 'Biển xanh, cát trắng, nắng vàng, hàng dừa.', prompt: '' },
          { title: 'Hồ Bơi Resort', description: 'Sang trọng, mát mẻ, cocktail, ghế dài.', prompt: '' },
          { title: 'Dã Ngoại Mùa Hè', description: 'Thảm cỏ xanh, giỏ đồ ăn, không khí trong lành.', prompt: '' }
      ]},
      { season: 'Mùa Thu & Lãng Mạn', items: [
          { title: 'Thu Hà Nội', description: 'Lá vàng rơi, phố cổ rêu phong, nắng hanh vàng.', prompt: '' },
          { title: 'Góc Cafe Chill', description: 'Quán cafe yên tĩnh, sách, nhạc nhẹ, tông màu nâu ấm.', prompt: '' },
          { title: 'Sân Trường', description: 'Hàng ghế đá, sân trường rợp bóng cây, hoài niệm.', prompt: '' }
      ]},
      { season: 'Mùa Đông & Lễ Hội', items: [
          { title: 'Giáng Sinh Ấm Áp', description: 'Cây thông Noel, lò sưởi, hộp quà, tuyết trắng.', prompt: '' },
          { title: 'Dạ Tiệc Cuối Năm', description: 'Ánh đèn lung linh, pháo hoa, ly rượu vang, sang trọng.', prompt: '' },
          { title: 'Mùa Đông Tuyết Phủ', description: 'Cảnh tuyết trắng xóa, rừng thông, áo len, khăn quàng.', prompt: '' }
      ]},
      { season: 'Sự Kiện Đặc Biệt', items: [
          { title: 'Valentine Lãng Mạn', description: 'Hoa hồng, nến, socola, tông màu đỏ hồng.', prompt: '' },
          { title: 'Quốc Tế Phụ Nữ', description: 'Tràn ngập hoa tươi, quà tặng, tôn vinh vẻ đẹp phái nữ.', prompt: '' },
          { title: 'Mùa Cưới', description: 'Cổng hoa, lễ đường, không gian tiệc cưới lộng lẫy.', prompt: '' }
      ]}
    ],

    // Advertising Backdrops - Restored & Expanded
    advertisingBackdropPrompts: [
      { season: 'Studio Chuyên Nghiệp', items: [
          { title: 'Tối Giản (Minimalist)', description: 'Nền trơn, màu sắc trung tính, tập trung hoàn toàn vào sản phẩm.', prompt: '' },
          { title: 'High-Key (Sáng Sủa)', description: 'Ánh sáng mạnh, nền trắng/sáng, hiện đại, sạch sẽ.', prompt: '' },
          { title: 'Low-Key (Huyền Bí)', description: 'Nền tối, ánh sáng tương phản cao, sang trọng, ấn tượng.', prompt: '' }
      ]},
      { season: 'Phong Cách & Chất Liệu', items: [
          { title: 'Luxury (Sang Trọng)', description: 'Đá cẩm thạch, chi tiết vàng kim, nội thất cao cấp.', prompt: '' },
          { title: 'Industrial (Công Nghiệp)', description: 'Tường bê tông, kim loại, phong cách bụi bặm, cá tính.', prompt: '' },
          { title: 'Vintage (Cổ Điển)', description: 'Gỗ mộc, tông màu ấm, đồ nội thất xưa cũ.', prompt: '' },
          { title: 'Pastel (Ngọt Ngào)', description: 'Màu kẹo ngọt, mềm mại, dễ thương, trẻ trung.', prompt: '' }
      ]},
      { season: 'Thiên Nhiên & Đời Sống', items: [
          { title: 'Thành Thị (Urban)', description: 'Đường phố hiện đại, tòa nhà kính, năng động.', prompt: '' },
          { title: 'Khu Vườn Nắng', description: 'Cây xanh, hoa lá, ánh nắng tự nhiên.', prompt: '' },
          { title: 'Bầu Trời (Sky)', description: 'Mây trắng, trời xanh, không gian mở, tự do.', prompt: '' }
      ]},
      { season: 'Nghệ Thuật & Trừu Tượng', items: [
          { title: 'Neon Cyberpunk', description: 'Ánh sáng neon, màu sắc rực rỡ, tương lai.', prompt: '' },
          { title: 'Hình Khối (Geometric)', description: 'Các khối hình học, bố cục lạ mắt, nghệ thuật.', prompt: '' }
      ]}
    ],
    
    modelSeasonalPrompt: (title: string, description: string) => `một người mẫu mặc sản phẩm trong bối cảnh ${title}, với không khí ${description}`,
    productSeasonalPrompt: (title: string, description: string) => `sản phẩm được đặt trong bối cảnh ${title}, với không khí ${description}`,
  },
};

export type Language = keyof typeof translations;

export const getTranslator = (language: Language) => {
    const langData = translations[language] || translations.vi;
    
    return (key: any, ...args: any[]): any => {
        const value = langData[key as keyof typeof langData];

        if (typeof value === 'function') {
            return (value as (...args: any[]) => any)(...args);
        }
        
        if (typeof value === 'string') {
            return value.replace(/{(\d)}/g, (match, index) => {
                return typeof args[index] !== 'undefined' ? args[index] : match;
            });
        }
        
        return value !== undefined ? value : `[${key}]`;
    };
};
