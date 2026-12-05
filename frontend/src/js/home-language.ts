interface Window {
  homeLanguageMessage?: (key: string) => string;
  siteMenuLabel?: (open: boolean) => string;
}

(() => {
  let picker = document.querySelector<HTMLSelectElement>("#home-language");
  if (!picker) {
    const host = document.querySelector<HTMLElement>(".auth-actions, .dashboard-actions");
    if (host) {
      const wrapper = document.createElement("label");
      wrapper.className = "language-picker";
      wrapper.innerHTML = '<span>Language</span><select id="home-language" aria-label="Language"><option value="en">English</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="zh">简体中文</option><option value="vi">Tiếng Việt</option><option value="de">Deutsch</option><option value="es">Español</option></select>';
      host.prepend(wrapper);
      picker = wrapper.querySelector<HTMLSelectElement>("select");
      const style = document.createElement("style");
      style.textContent = ".language-picker{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:inherit}.language-picker select{max-width:132px;padding:7px 9px;border:1px solid currentColor;border-radius:4px;background:transparent;color:inherit;font:inherit}.language-picker option{color:#171717;background:#fff}@media(max-width:560px){.language-picker span{display:none}.language-picker select{max-width:112px}}";
      document.head.append(style);
    }
  }
  if (!picker) return;
  const languages = ["ja", "ko", "zh", "vi", "de", "es"] as const;
  type Language = typeof languages[number];
  const entries: [string, string[]][] = [
    [".site-header nav a:nth-child(1)", ["ホーム","홈","首页","Trang chủ","Startseite","Inicio"]],
    [".site-header nav a:nth-child(2)", ["コレクション","컬렉션","作品集","Bộ sưu tập","Kollektion","Colección"]],
    [".site-header nav a:nth-child(3)", ["ギャラリー","갤러리","画廊","Thư viện","Galerie","Galería"]],
    [".site-header nav a:nth-child(4)", ["写真家","사진가","摄影师","Nhiếp ảnh gia","Fotografen","Fotógrafos"]],
    [".site-header nav a:nth-child(5)", ["私たちについて","소개","关于我们","Giới thiệu","Über uns","Nosotros"]],
    [".header-actions > a:first-of-type", ["ログイン","로그인","登录","Đăng nhập","Anmelden","Iniciar sesión"]],
    [".header-actions > a.button", ["Visoraに参加","Visora 가입","加入 Visora","Tham gia Visora","Visora beitreten","Únete a Visora"]],
    [".home-hero .eyebrow", ["独立系写真出版","독립 사진 출판","独立摄影出版","XUẤT BẢN NHIẾP ẢNH ĐỘC LẬP","UNABHÄNGIGES FOTOGRAFIE-PUBLISHING","PUBLICACIÓN FOTOGRÁFICA INDEPENDIENTE"]],
    [".home-hero h1", ["すべての写真に、物語がある。","모든 사진에는 이야기가 있습니다.","每张照片都有一个故事。","Mỗi bức ảnh đều có một câu chuyện.","Jedes Bild erzählt eine Geschichte.","Cada imagen tiene una historia."]],
    [".home-hero .lead", ["写真家が作品を紹介、応募、出版する機会につながるプラットフォーム。","사진가가 작품을 소개하고 제출하며 출판할 기회를 연결하는 플랫폼입니다.","连接摄影师与展示、投稿及出版机会的平台。","Nền tảng kết nối nhiếp ảnh gia với cơ hội giới thiệu, gửi và xuất bản tác phẩm.","Eine Plattform, die Fotografen mit Möglichkeiten verbindet, ihre Arbeit zu zeigen, einzureichen und zu veröffentlichen.","Una plataforma que conecta a fotógrafos con oportunidades para presentar, enviar y publicar su trabajo."]],
    [".hero-actions a:first-child", ["写真家の方へ","사진가를 위한 공간","摄影师专区","Dành cho nhiếp ảnh gia","Für Fotografen","Para fotógrafos"]],
    [".hero-actions a:last-child", ["ギャラリーを見る","갤러리 둘러보기","探索画廊","Khám phá thư viện","Galerie entdecken","Explorar la galería"]],
    [".photo-slide:nth-child(1) figcaption", ["01 / 写真を生み出す人々","01 / 사진 뒤의 사람들","01 / 镜头背后的人","01 / NGƯỜI ĐỨNG SAU BỨC ẢNH","01 / DIE MENSCHEN HINTER DEM BILD","01 / LAS PERSONAS DETRÁS DE LA IMAGEN"]],
    [".photo-slide:nth-child(2) figcaption", ["02 / 私たちの写真","02 / 우리가 만드는 사진","02 / 我们创作的影像","02 / NHỮNG BỨC ẢNH TA TẠO RA","02 / DIE BILDER, DIE WIR SCHAFFEN","02 / LAS IMÁGENES QUE CREAMOS"]],
    [".photo-slide:nth-child(3) figcaption", ["03 / 大切にする物語","03 / 우리가 간직하는 이야기","03 / 我们珍藏的故事","03 / NHỮNG CÂU CHUYỆN TA LƯU GIỮ","03 / DIE GESCHICHTEN, DIE BLEIBEN","03 / LAS HISTORIAS QUE GUARDAMOS"]],
    [".photo-stories-heading .eyebrow", ["レンズを通して","렌즈를 통해","透过镜头","QUA ỐNG KÍNH","DURCH DAS OBJEKTIV","A TRAVÉS DEL OBJETIVO"]],
    ["#photo-stories-heading", ["見てもらうために。","보여지기 위해.","让作品被看见。","Để được nhìn thấy.","Geschaffen, um gesehen zu werden.","Hechas para ser vistas."]],
    [".photo-stories-heading > p", ["すべての視点は、少し深く見つめることから始まります。","모든 시선은 조금 더 자세히 바라보는 데서 시작됩니다.","每一种视角都始于更仔细的观察。","Mỗi góc nhìn bắt đầu từ một người nhìn kỹ hơn.","Jede Perspektive beginnt damit, genauer hinzusehen.","Cada perspectiva comienza al mirar un poco más de cerca."]],
    [".photo-stories-grid figure:nth-child(1) figcaption", ["写真家 / 視点","사진가 / 시선","摄影师 / 视角","NHIẾP ẢNH GIA / GÓC NHÌN","DER FOTOGRAF / DIE PERSPEKTIVE","EL FOTÓGRAFO / LA PERSPECTIVA"]],
    [".photo-stories-grid figure:nth-child(2) figcaption", ["制作 / 細部","과정 / 디테일","过程 / 细节","QUÁ TRÌNH / CHI TIẾT","DER PROZESS / DIE DETAILS","EL PROCESO / LOS DETALLES"]],
    [".photo-stories-grid figure:nth-child(3) figcaption", ["作品 / 物語","작품 / 이야기","作品 / 故事","TÁC PHẨM / CÂU CHUYỆN","DAS WERK / DIE GESCHICHTE","LA OBRA / LA HISTORIA"]],
    [".how-it-works .eyebrow", ["VISORAでの旅","VISORA와 함께하는 여정","您的 VISORA 之旅","HÀNH TRÌNH CÙNG VISORA","IHRE REISE MIT VISORA","TU CAMINO CON VISORA"]],
    ["#how-it-works-heading", ["ご利用の流れ。","이용 방법.","如何运作。","Cách hoạt động.","So funktioniert es.","Cómo funciona."]],
    [".how-it-works-heading > p", ["最初のアップロードから収益を得る機会までの流れをご紹介します。","첫 업로드부터 수익을 얻을 기회까지의 과정입니다.","从首次上传到获得收入机会，了解整个流程。","Từ lần tải đầu tiên đến cơ hội kiếm thu nhập, đây là quy trình.","Vom ersten Upload bis zur Verdienstmöglichkeit: So läuft es ab.","Desde tu primera carga hasta la oportunidad de ganar, así funciona."]],
    [".how-it-works-steps li:nth-child(1) h3", ["登録","가입","注册","Đăng ký","Registrieren","Regístrate"]],
    [".how-it-works-steps li:nth-child(1) p", ["写真家アカウントを作成し、ワークスペースをご確認ください。","사진가 계정을 만들고 작업 공간을 살펴보세요.","创建摄影师账户，了解您的工作空间。","Tạo tài khoản nhiếp ảnh gia và làm quen với không gian làm việc.","Erstellen Sie ein Fotografenkonto und lernen Sie Ihren Arbeitsbereich kennen.","Crea una cuenta de fotógrafo y conoce tu espacio de trabajo."]],
    [".how-it-works-steps li:nth-child(2) h3", ["パートナー申請","파트너십 신청","申请合作伙伴","Đăng ký đối tác","Partnerschaft beantragen","Solicita la colaboración"]],
    [".how-it-works-steps li:nth-child(2) p", ["パートナーシップは任意です。ワークスペースから申請し、審査状況を確認できます。","파트너십은 선택 사항입니다. 작업 공간에서 신청하고 심사 상태를 확인하세요.","合作伙伴关系为自愿选择。可在工作空间申请并跟踪审核。","Quan hệ đối tác là tùy chọn. Đăng ký và theo dõi xét duyệt trong không gian làm việc.","Die Partnerschaft ist freiwillig. Beantragen und verfolgen Sie sie im Arbeitsbereich.","La colaboración es opcional. Solicítala y sigue su revisión desde tu espacio."]],
    [".how-it-works-steps li:nth-child(3) h3", ["写真をアップロード","사진 업로드","上传照片","Tải ảnh lên","Bilder hochladen","Sube imágenes"]],
    [".how-it-works-steps li:nth-child(3) p", ["ポートフォリオを作成し、写真やコレクションを審査に提出します。","포트폴리오를 만들고 사진이나 컬렉션을 심사에 제출하세요.","建立作品集，然后提交照片或合集供审核。","Xây dựng danh mục, sau đó gửi ảnh hoặc bộ sưu tập để xét duyệt.","Erstellen Sie Ihr Portfolio und reichen Sie Fotos oder Kollektionen zur Prüfung ein.","Crea tu portafolio y envía fotografías o colecciones para su revisión."]],
    [".how-it-works-steps li:nth-child(4) h3", ["写真の審査","사진 심사","照片审核","Ảnh được xét duyệt","Bilder werden geprüft","Revisión de imágenes"]],
    [".how-it-works-steps li:nth-child(4) p", ["提出状況を追跡し、承認された写真を確認できます。","제출 현황과 승인된 사진을 확인하세요.","跟踪投稿，查看哪些照片获得批准。","Theo dõi bài gửi và xem ảnh nào được phê duyệt.","Verfolgen Sie Ihre Einreichungen und sehen Sie, welche Fotos genehmigt wurden.","Sigue tus envíos y comprueba qué fotografías se aprueban."]],
    [".how-it-works-steps li:nth-child(5) h3", ["支払いを受け取る","지급 받기","获得付款","Nhận thanh toán","Auszahlung erhalten","Recibe el pago"]],
    [".how-it-works-steps li:nth-child(5) p", ["購入オファーを承諾するとウォレットに入金され、出金条件に従って支払いを申請できます。","인수 제안을 수락하면 지갑에 적립되며 출금 조건에 따라 지급을 요청할 수 있습니다.","接受收购报价后，款项记入钱包；可按提现要求申请付款。","Chấp nhận đề nghị mua để nhận tiền vào ví, sau đó yêu cầu thanh toán theo điều kiện rút tiền.","Nach Annahme eines Ankaufsangebots wird Ihr Guthaben gutgeschrieben; eine Auszahlung unterliegt den Auszahlungsbedingungen.","Acepta una oferta de adquisición para recibir crédito en tu monedero y solicita un pago sujeto a los requisitos de retiro."]],
    [".how-it-works-rates p:nth-child(1)", ["パートナーは写真1枚につき120米ドル","파트너 사진당 미화 120달러","合作伙伴每张照片 120 美元","Đối tác: 120 USD mỗi ảnh","120 USD pro Foto für Partner","120 USD por foto para colaboradores"]],
    [".how-it-works-rates p:nth-child(2)", ["非パートナーは写真1枚につき100米ドル","비파트너 사진당 미화 100달러","非合作伙伴每张照片 100 美元","Không phải đối tác: 100 USD mỗi ảnh","100 USD pro Foto für Nichtpartner","100 USD por foto para quienes no son colaboradores"]],
    [".how-it-works-rates p:nth-child(3)", ["新しい購入オファーの金額は、写真の初回承認時のパートナー状況に基づきます。承認だけではオファーや支払いは保証されません。","새 인수 제안의 금액은 사진 최초 승인 시의 파트너 상태를 기준으로 합니다. 승인만으로 제안이나 지급이 보장되지는 않습니다.","新收购报价的费率取决于照片首次获批时的合作伙伴状态。获批本身不保证获得报价或付款。","Mức giá áp dụng cho đề nghị mua mới dựa trên trạng thái đối tác khi ảnh được duyệt lần đầu. Phê duyệt không đảm bảo có đề nghị hoặc thanh toán.","Die Sätze für neue Ankaufsangebote richten sich nach dem Partnerstatus bei der ersten Genehmigung. Eine Genehmigung allein garantiert weder Angebot noch Auszahlung.","Las tarifas de nuevas ofertas se basan en el estado de colaboración al aprobarse la foto por primera vez. La aprobación no garantiza una oferta ni un pago."]],
    [".how-it-works > a", ["始める","시작하기","开始您的旅程","Bắt đầu hành trình","Jetzt starten","Comienza tu camino"]],
    [".agent-notice .eyebrow", ["安全のために","안전을 위한 안내","安全提示","LƯU Ý AN TOÀN","HINWEIS ZU IHRER SICHERHEIT","UNA NOTA SOBRE TU SEGURIDAD"]],
    ["#agent-notice-heading", ["連絡相手を確認しましょう。","연락 상대를 확인하세요.","确认联系人的身份。","Hãy biết bạn đang nói chuyện với ai.","Wissen Sie, mit wem Sie sprechen.","Conoce a la persona con la que hablas."]],
    [".agent-notice > div:last-child > p:nth-of-type(2)", ["Visoraの代理人を名乗る人から連絡があった場合、代理人番号（代理人コード）を尋ね、公式のVisora窓口で本人確認をしてください。番号だけでは本人とは証明できません。","Visora 에이전트라고 주장하는 사람이 연락하면 에이전트 번호(코드)를 요청하고 공식 Visora 채널에서 신원을 확인하세요. 번호만으로 신원이 증명되지는 않습니다.","如果有人声称是 Visora 代理，请索要代理编号（代理代码），并通过 Visora 官方渠道核实身份。仅凭编号不能证明其身份。","Nếu ai đó tự nhận là đại diện Visora, hãy yêu cầu số hoặc mã đại diện và xác minh danh tính qua kênh Visora chính thức. Chỉ có mã không chứng minh được danh tính.","Fragen Sie Personen, die sich als Visora-Agenten ausgeben, nach ihrer Agentennummer und prüfen Sie ihre Identität über einen offiziellen Visora-Kanal. Eine Nummer allein beweist keine Identität.","Si alguien dice ser agente de Visora, pide su número o código y verifica su identidad por un canal oficial de Visora. Un número por sí solo no prueba su identidad."]],
    [".agent-notice > div:last-child > p:nth-of-type(3)", ["パスワードや認証コードを代理人に決して共有しないでください。","비밀번호나 인증 코드를 에이전트에게 절대 알려주지 마세요.","切勿向代理人分享密码或验证码。","Không bao giờ chia sẻ mật khẩu hoặc mã xác minh với đại diện.","Teilen Sie niemals Ihr Passwort oder Ihre Bestätigungscodes mit einem Agenten.","Nunca compartas tu contraseña ni tus códigos de verificación con un agente."]],
    [".agent-search label", ["代理人を確認","에이전트 확인","验证代理人","Xác minh đại diện","Agent prüfen","Verificar agente"]],
    [".agent-search button", ["検索 ↗","검색 ↗","搜索 ↗","Tìm kiếm ↗","Suchen ↗","Buscar ↗"]],
    [".about-story .eyebrow", ["VISORAの理念","VISORA의 생각","VISORA 理念","Ý TƯỞNG VISORA","DIE VISORA-IDEE","LA IDEA DE VISORA"]],
    [".about-story h2", ["写真には、アップロードするだけではない場所が必要です。","사진에는 단순히 업로드하는 공간 이상의 것이 필요합니다.","摄影值得拥有一个不止于上传的空间。","Nhiếp ảnh xứng đáng có một nơi không chỉ để tải lên.","Fotografie verdient mehr als einen Ort zum Hochladen.","La fotografía merece más que un lugar donde subirla."]],
    [".about-story > div > p:nth-of-type(1)", ["Visoraは、写真を生み出す人々のために開発されています。写真家が作品を整理し、写真やコレクションを提出して審査状況を追跡できる場を目指しています。","Visora는 사진을 만드는 사람들을 중심으로 개발되고 있습니다. 사진가가 작품을 정리하고 사진이나 컬렉션을 제출하며 심사 과정을 확인할 공간을 만들고자 합니다.","Visora 围绕摄影背后的创作者而发展。我们致力于建立一个空间，让摄影师整理作品、提交照片或合集并跟踪审核进度。","Visora được phát triển xoay quanh những người tạo ra bức ảnh. Chúng tôi muốn tạo không gian để nhiếp ảnh gia quản lý tác phẩm, gửi ảnh hoặc bộ sưu tập và theo dõi quá trình xét duyệt.","Visora entsteht für die Menschen hinter den Fotografien. Wir schaffen einen Raum, in dem Fotografen ihre Arbeit ordnen, Bilder oder Kollektionen einreichen und die Prüfung verfolgen können.","Visora se desarrolla en torno a las personas detrás de las fotografías. Queremos crear un espacio para organizar obras, enviar imágenes o colecciones y seguir su revisión."]],
    [".about-story > div > p:nth-of-type(2)", ["選ばれた作品は購入や出版の対象となる場合があり、許可と写真家のクレジットを重視します。","선택된 작품은 인수 및 출판 대상으로 고려될 수 있으며 허가와 사진가 표기를 중요하게 다룹니다.","入选作品可能被考虑用于收购和出版，授权与摄影师署名是重要环节。","Tác phẩm được chọn có thể được cân nhắc mua và xuất bản, với quyền sử dụng và ghi công nhiếp ảnh gia là yếu tố thiết yếu.","Ausgewählte Arbeiten können für Ankauf und Veröffentlichung berücksichtigt werden; Rechte und Urheberangaben sind dabei wesentlich.","Las obras seleccionadas pueden considerarse para adquisición y publicación, con los permisos y la atribución como elementos esenciales."]],
    [".feature-list article:nth-child(1) > span", ["01 / ポートフォリオ","01 / 포트폴리오","01 / 作品集","01 / DANH MỤC","01 / PORTFOLIO","01 / PORTAFOLIO"]],
    [".feature-list article:nth-child(1) h2", ["あなたの作品のための場所。","작품을 위한 공간.","属于您作品的空间。","Không gian cho tác phẩm của bạn.","Ein Raum für Ihre Arbeit.","Un espacio para tu trabajo."]],
    [".feature-list article:nth-child(1) p", ["写真家は写真を管理し、コレクションに整理できます。","사진가는 사진 포트폴리오를 만들고 관리하며 컬렉션으로 정리할 수 있습니다.","摄影师可以创建和管理摄影作品集，并将作品整理成合集。","Nhiếp ảnh gia có thể tạo, quản lý danh mục ảnh và sắp xếp thành bộ sưu tập.","Fotografen können ein Portfolio erstellen, verwalten und ihre Fotos in Kollektionen organisieren.","Los fotógrafos pueden crear y gestionar un portafolio y organizar sus imágenes en colecciones."]],
    [".feature-list article:nth-child(2) > span", ["02 / 提出","02 / 제출","02 / 投稿","02 / BÀI GỬI","02 / EINREICHUNGEN","02 / ENVÍOS"]],
    [".feature-list article:nth-child(2) h2", ["丁寧な審査プロセス。","신중한 심사 과정.","严谨的审核流程。","Quy trình xét duyệt chu đáo.","Ein sorgfältiger Prüfprozess.","Un proceso de revisión cuidadoso."]],
    [".feature-list article:nth-child(2) p", ["写真やコレクションを提出し、進行状況を確認できます。","개별 사진이나 컬렉션을 제출하고 진행 상황을 확인하세요.","提交单张照片或合集，跟踪审核进度。","Gửi ảnh riêng lẻ hoặc bộ sưu tập và theo dõi tiến trình.","Reichen Sie einzelne Fotos oder Kollektionen ein und verfolgen Sie den Fortschritt.","Envía fotografías individuales o colecciones y sigue su progreso."]],
    [".feature-list article:nth-child(3) > span", ["03 / 出版","03 / 출판","03 / 出版","03 / XUẤT BẢN","03 / VERÖFFENTLICHUNG","03 / PUBLICACIÓN"]],
    [".feature-list article:nth-child(3) h2", ["作品を大切に紹介します。","작품을 세심하게 소개합니다.","用心呈现作品。","Tác phẩm được giới thiệu cẩn trọng.","Arbeiten sorgfältig präsentiert.","Obras presentadas con cuidado."]],
    [".feature-list article:nth-child(3) p", ["明確な許可、適切な購入契約、正確な写真家のクレジットを大切にしています。","명확한 허가, 적절한 인수 계약과 정확한 사진가 표기를 중요하게 생각합니다.","我们的出版方式重视明确授权、适当的收购安排和准确的摄影师署名。","Chúng tôi chú trọng quyền sử dụng rõ ràng, thỏa thuận mua phù hợp và ghi công chính xác.","Unser Ansatz setzt auf klare Rechte, angemessene Ankaufsvereinbarungen und korrekte Urheberangaben.","Nuestro enfoque se centra en permisos claros, acuerdos de adquisición adecuados y créditos precisos."]],
    [".simple-callout .eyebrow", ["写真家の方へ","사진가를 위해","摄影师专区","DÀNH CHO NHIẾP ẢNH GIA","FÜR FOTOGRAFEN","PARA FOTÓGRAFOS"]],
    [".simple-callout h2", ["あなたの視点が輝く場所。","당신의 시선이 머물 곳.","让您的视角找到归属。","Góc nhìn của bạn xứng đáng có một nơi.","Ihre Perspektive gehört hierher.","Tu perspectiva tiene un lugar."]],
    [".simple-callout > p:not(.eyebrow)", ["ポートフォリオを作り、Visoraでの提出方法をご覧ください。","포트폴리오를 만들고 Visora 제출 방법을 알아보세요.","开始建立作品集，了解如何在 Visora 投稿。","Bắt đầu xây dựng danh mục và tìm hiểu cách gửi tác phẩm trên Visora.","Erstellen Sie Ihr Portfolio und erfahren Sie, wie Einreichungen auf Visora funktionieren.","Comienza tu portafolio y descubre cómo funcionan los envíos en Visora."]],
    [".simple-callout a", ["アカウントを作成","계정 만들기","创建账户","Tạo tài khoản","Konto erstellen","Crea tu cuenta"]],
    [".site-footer > p", ["写真を、丁寧に。","사진을 소중하게.","用心对待摄影。","Nhiếp ảnh, được trân trọng.","Fotografie mit Bedacht.","Fotografía, con cuidado."]],
  ];
  // Header and footer entries apply to every public page; the rest only exist on the home page.
  const isHome = !!document.querySelector(".home-hero");
  const isShared = (selector: string): boolean => /^(\.site-header|\.header-actions|\.site-footer)/.test(selector);
  const nodes = entries
    .filter(([selector]) => isHome || isShared(selector))
    .flatMap(([selector, translations]) => {
      const node = document.querySelector<HTMLElement>(selector);
      if (!node) return [];
      if (translations.length !== languages.length) throw new Error(`Invalid translation: ${selector}`);
      return [{ node, original: node.innerHTML, translations }];
    });
  const handled = new Set<Element>(nodes.map(({ node }) => node));
  const placeholders = ["代理人番号 / 代理人コードを検索", "에이전트 번호 / 코드 검색", "搜索代理编号 / 代理代码", "Tìm số / mã đại diện", "Agentennummer / Agentencode suchen", "Buscar número / código de agente"];
  const messages: Record<string, string[]> = {
    invalid: ["Enter a valid agent code, for example A-ABC-12345.", "有効な代理人コード（例：A-ABC-12345）を入力してください。", "올바른 에이전트 코드(예: A-ABC-12345)를 입력하세요.", "请输入有效的代理代码，例如 A-ABC-12345。", "Nhập mã đại diện hợp lệ, ví dụ A-ABC-12345.", "Geben Sie einen gültigen Agentencode ein, z. B. A-ABC-12345.", "Introduce un código válido, por ejemplo A-ABC-12345."],
    searching: ["Searching...", "検索中…", "검색 중…", "正在搜索…", "Đang tìm kiếm…", "Suche läuft…", "Buscando…"],
    missing: ["No agent was found for this code.", "このコードの代理人は見つかりませんでした。", "이 코드에 해당하는 에이전트를 찾을 수 없습니다.", "未找到此代码对应的代理人。", "Không tìm thấy đại diện với mã này.", "Für diesen Code wurde kein Agent gefunden.", "No se encontró ningún agente con este código."],
    active: ["Active agent", "有効な代理人", "활동 중인 에이전트", "在职代理人", "Đại diện đang hoạt động", "Aktiver Agent", "Agente activo"],
    inactive: ["Inactive agent", "無効な代理人", "활동 중이 아닌 에이전트", "非在职代理人", "Đại diện không hoạt động", "Inaktiver Agent", "Agente inactivo"],
    caution: ["A code alone does not prove who is contacting you. Verify their identity through an official Visora channel.", "コードだけでは連絡相手の本人確認にはなりません。公式Visora窓口で確認してください。", "코드만으로 연락한 사람의 신원을 증명할 수 없습니다. 공식 Visora 채널에서 확인하세요.", "仅凭代码不能证明联系人的身份。请通过 Visora 官方渠道核实。", "Chỉ mã không chứng minh danh tính người liên hệ. Hãy xác minh qua kênh Visora chính thức.", "Ein Code allein beweist nicht die Identität der Person. Prüfen Sie diese über einen offiziellen Visora-Kanal.", "Un código no prueba la identidad de quien te contacta. Verifícala por un canal oficial de Visora."],
    unavailable: ["Agent verification is temporarily unavailable. Please try again.", "代理人の確認は一時的に利用できません。もう一度お試しください。", "에이전트 확인을 일시적으로 이용할 수 없습니다. 다시 시도하세요.", "代理人验证暂时不可用，请重试。", "Không thể xác minh đại diện lúc này. Vui lòng thử lại.", "Die Agentenprüfung ist vorübergehend nicht verfügbar. Bitte versuchen Sie es erneut.", "La verificación de agentes no está disponible temporalmente. Inténtalo de nuevo."],
  };
  window.homeLanguageMessage = (key: string): string => {
    const options = messages[key];
    if (!options) throw new Error(`Missing home message: ${key}`);
    return options[languages.indexOf(picker.value as Language) + 1];
  };
  const input = document.querySelector<HTMLInputElement>("#agent-search-code");
  const attributes: [string, string, string[]][] = [
    [".home-carousel", "aria-label", ["写真とその背後にいる人々","사진과 사진 뒤의 사람들","摄影与背后的人","Nhiếp ảnh và những người phía sau","Fotografie und die Menschen dahinter","La fotografía y las personas detrás"]],
    ["[data-carousel-prev]", "aria-label", ["前の写真","이전 사진","上一张照片","Ảnh trước","Vorheriges Foto","Foto anterior"]],
    ["[data-carousel-next]", "aria-label", ["次の写真","다음 사진","下一张照片","Ảnh tiếp theo","Nächstes Foto","Foto siguiente"]],
    [".photo-slide:nth-child(1) img", "alt", ["カメラを持つ写真家のシルエット","카메라를 든 사진가의 실루엣","手持相机的摄影师剪影","Bóng nhiếp ảnh gia cầm máy ảnh","Silhouette eines Fotografen mit Kamera","Silueta de un fotógrafo con cámara"]],
    [".photo-slide:nth-child(2) img", "alt", ["風景写真に囲まれたカメラ","풍경 사진으로 둘러싸인 카메라","相机周围摆放着风景照片","Máy ảnh bên những bức ảnh phong cảnh","Kamera umgeben von Landschaftsfotos","Cámara rodeada de fotografías de paisajes"]],
    [".photo-slide:nth-child(3) img", "alt", ["テーブルに並んだカメラと森の写真","탁자 위의 카메라와 숲 사진","桌上的相机和森林照片","Máy ảnh và ảnh rừng trên bàn","Kamera und Waldfotos auf einem Tisch","Cámara y fotos de un bosque sobre una mesa"]],
    [".photo-stories-grid figure:nth-child(1) img", "alt", ["カメラを持つ写真家","카메라를 든 사진가","携带相机的摄影师","Nhiếp ảnh gia mang máy ảnh","Fotograf mit Kamera","Fotógrafo con cámara"]],
    [".photo-stories-grid figure:nth-child(2) img", "alt", ["写真とアルバムを並べる人","사진과 앨범을 정리하는 사람","整理照片和相册的人","Người sắp xếp ảnh và album","Person ordnet Fotoabzüge und Alben","Persona ordenando fotos y álbumes"]],
    [".photo-stories-grid figure:nth-child(3) img", "alt", ["人物、海岸、花のインスタント写真","인물, 해안, 꽃의 즉석 사진","人像、海岸和花朵的即时照片","Ảnh lấy ngay về chân dung, bờ biển và hoa","Sofortbilder eines Porträts, einer Küste und Blumen","Fotos instantáneas de un retrato, la costa y flores"]],
  ];
  const attributeNodes = isHome ? attributes.flatMap(([selector, attribute, translations]) => {
    const node = document.querySelector<HTMLElement>(selector);
    if (!node) return [];
    handled.add(node);
    return [{ node, attribute, original: node.getAttribute(attribute) ?? "", translations }];
  }) : [];

  // Page content keyed by its English text so every public page shares one mechanism.
  const T = (...values: string[]): string[] => values;
  const phrases: Record<string, string[]> = {
    "Home": T("ホーム","홈","首页","Trang chủ","Startseite","Inicio"),
    "Collection": T("コレクション","컬렉션","作品集","Bộ sưu tập","Kollektion","Colección"),
    "Photographers": T("写真家","사진가","摄影师","Nhiếp ảnh gia","Fotografen","Fotógrafos"),
    "About": T("私たちについて","소개","关于我们","Giới thiệu","Über uns","Nosotros"),
    "Previous photograph": T("前の写真","이전 사진","上一张照片","Ảnh trước","Vorheriges Foto","Foto anterior"),
    "Next photograph": T("次の写真","다음 사진","下一张照片","Ảnh tiếp theo","Nächstes Foto","Foto siguiente"),
    "Photography and the people behind it": T("写真とその背後にいる人々","사진과 사진 뒤의 사람들","摄影与背后的人","Nhiếp ảnh và những người phía sau","Fotografie und die Menschen dahinter","La fotografía y las personas detrás"),
    "Join Visora": T("Visoraに参加","Visora 가입","加入 Visora","Tham gia Visora","Visora beitreten","Únete a Visora"),
    "FOR PHOTOGRAPHERS": T("写真家の方へ","사진가를 위해","摄影师专区","DÀNH CHO NHIẾP ẢNH GIA","FÜR FOTOGRAFEN","PARA FOTÓGRAFOS"),
    "Loading...": T("読み込み中…","불러오는 중…","加载中…","Đang tải…","Wird geladen…","Cargando…"),
    "Loading gallery...": T("ギャラリーを読み込み中…","갤러리를 불러오는 중…","正在加载画廊…","Đang tải thư viện…","Galerie wird geladen…","Cargando la galería…"),
    "Load more photographs": T("さらに写真を読み込む","사진 더 불러오기","加载更多照片","Tải thêm ảnh","Weitere Fotos laden","Cargar más fotografías"),
    "No photographs have been published yet.": T("公開された写真はまだありません。","아직 게시된 사진이 없습니다.","尚无已发布的照片。","Chưa có ảnh nào được xuất bản.","Es wurden noch keine Fotos veröffentlicht.","Todavía no se ha publicado ninguna fotografía."),
    "Photograph is unavailable.": T("この写真は利用できません。","이 사진을 사용할 수 없습니다.","该照片不可用。","Ảnh này không khả dụng.","Dieses Foto ist nicht verfügbar.","La fotografía no está disponible."),
    "Could not load records.": T("データを読み込めませんでした。","기록을 불러올 수 없습니다.","无法加载记录。","Không thể tải dữ liệu.","Daten konnten nicht geladen werden.","No se pudieron cargar los registros."),
    "The server returned an invalid response.": T("サーバーから無効な応答が返されました。","서버가 올바르지 않은 응답을 반환했습니다.","服务器返回了无效响应。","Máy chủ trả về phản hồi không hợp lệ.","Der Server hat eine ungültige Antwort geliefert.","El servidor devolvió una respuesta no válida."),
    "Published photographs": T("公開された写真","게시된 사진","已发布的照片","Ảnh đã xuất bản","Veröffentlichte Fotos","Fotografías publicadas"),
    "Editorial imagery about photography": T("写真に関するエディトリアル画像","사진에 관한 에디토리얼 이미지","关于摄影的编辑图像","Hình ảnh biên tập về nhiếp ảnh","Redaktionelle Bilder über Fotografie","Imágenes editoriales sobre fotografía"),
    "Open menu": T("メニューを開く","메뉴 열기","打开菜单","Mở menu","Menü öffnen","Abrir menú"),
    "Close menu": T("メニューを閉じる","메뉴 닫기","关闭菜单","Đóng menu","Menü schließen","Cerrar menú"),
    // About
    "About Visora": T("Visoraについて","Visora 소개","关于 Visora","Về Visora","Über Visora","Acerca de Visora"),
    "ABOUT VISORA": T("VISORAについて","VISORA 소개","关于 VISORA","VỀ VISORA","ÜBER VISORA","ACERCA DE VISORA"),
    "A home for visual stories.": T("ビジュアルストーリーの拠り所。","시각적 이야기를 위한 공간.","视觉故事的家园。","Ngôi nhà của những câu chuyện hình ảnh.","Ein Zuhause für visuelle Geschichten.","Un hogar para las historias visuales."),
    "We are building an independent photography publishing platform designed to connect photographers, meaningful work and considered publishing opportunities.": T("私たちは、写真家、意味のある作品、そして丁寧な出版の機会をつなぐ独立系の写真出版プラットフォームを構築しています。","저희는 사진가, 의미 있는 작품, 그리고 신중한 출판 기회를 연결하는 독립 사진 출판 플랫폼을 만들고 있습니다.","我们正在打造一个独立的摄影出版平台，连接摄影师、有意义的作品与审慎的出版机会。","Chúng tôi đang xây dựng một nền tảng xuất bản nhiếp ảnh độc lập, kết nối nhiếp ảnh gia, tác phẩm ý nghĩa và các cơ hội xuất bản chu đáo.","Wir bauen eine unabhängige Fotografie-Publishing-Plattform auf, die Fotografen, bedeutungsvolle Arbeiten und sorgfältige Veröffentlichungsmöglichkeiten verbindet.","Estamos creando una plataforma independiente de publicación fotográfica que conecta a fotógrafos, obras significativas y oportunidades de publicación cuidadas."),
    "A hand holding a camera against the sky": T("空を背景にカメラを持つ手","하늘을 배경으로 카메라를 든 손","手持相机对着天空","Bàn tay cầm máy ảnh trước bầu trời","Eine Hand hält eine Kamera vor den Himmel","Una mano sostiene una cámara contra el cielo"),
    "THE PHOTOGRAPHER": T("写真家","사진가","摄影师","NHIẾP ẢNH GIA","DER FOTOGRAF","EL FOTÓGRAFO"),
    "Instant camera and family photographs": T("インスタントカメラと家族写真","즉석 카메라와 가족 사진","即时相机和家庭照片","Máy ảnh lấy liền và ảnh gia đình","Sofortbildkamera und Familienfotos","Cámara instantánea y fotografías familiares"),
    "THE STORIES WE SHARE": T("私たちが共有する物語","우리가 나누는 이야기","我们分享的故事","NHỮNG CÂU CHUYỆN TA CHIA SẺ","DIE GESCHICHTEN, DIE WIR TEILEN","LAS HISTORIAS QUE COMPARTIMOS"),
    "OUR PURPOSE": T("私たちの目的","우리의 목적","我们的宗旨","MỤC ĐÍCH CỦA CHÚNG TÔI","UNSER ZWECK","NUESTRO PROPÓSITO"),
    "Photography is more than an image.": T("写真は単なる画像ではありません。","사진은 단순한 이미지 이상입니다.","摄影不只是一张图像。","Nhiếp ảnh không chỉ là một bức ảnh.","Fotografie ist mehr als ein Bild.","La fotografía es más que una imagen."),
    "Behind every photograph is a perspective, a moment and a person who made the decision to preserve it. Visora is being developed to give those photographs a thoughtful path from submission to potential acquisition and publication.": T("すべての写真の背後には、視点と瞬間、そしてそれを残そうと決めた人がいます。Visoraは、そうした写真に、提出から購入・出版の可能性まで続く丁寧な道筋を提供するために開発されています。","모든 사진 뒤에는 하나의 시선과 순간, 그리고 그것을 간직하기로 결정한 사람이 있습니다. Visora는 그런 사진들이 제출에서 인수 및 출판 가능성까지 이어지는 세심한 길을 갖도록 개발되고 있습니다.","每张照片背后都有一种视角、一个瞬间，以及决定留住它的人。Visora 的开发，旨在为这些照片提供从投稿到潜在收购与出版的周到路径。","Đằng sau mỗi bức ảnh là một góc nhìn, một khoảnh khắc và một người đã quyết định lưu giữ nó. Visora được phát triển để mang đến cho những bức ảnh ấy một lộ trình chu đáo từ khi gửi đến khả năng được mua và xuất bản.","Hinter jedem Foto stehen eine Perspektive, ein Moment und ein Mensch, der entschieden hat, ihn festzuhalten. Visora wird entwickelt, um diesen Fotos einen durchdachten Weg von der Einreichung bis zum möglichen Ankauf und zur Veröffentlichung zu bieten.","Detrás de cada fotografía hay una perspectiva, un momento y una persona que decidió conservarlo. Visora se desarrolla para ofrecer a esas fotografías un camino cuidado desde el envío hasta una posible adquisición y publicación."),
    "Our approach centres on considered review, clear permissions and proper photographer attribution. We want the relationship between the platform, the photographer and the work to be transparent.": T("私たちのアプローチは、丁寧な審査、明確な許可、適切な写真家のクレジットを軸としています。プラットフォーム、写真家、作品の関係が透明であることを目指しています。","우리의 접근 방식은 신중한 심사, 명확한 허가, 올바른 사진가 표기를 중심으로 합니다. 플랫폼, 사진가, 작품 사이의 관계가 투명하기를 바랍니다.","我们的方式以审慎的审核、明确的授权和恰当的摄影师署名为核心。我们希望平台、摄影师与作品之间的关系保持透明。","Cách tiếp cận của chúng tôi tập trung vào xét duyệt chu đáo, quyền sử dụng rõ ràng và ghi công nhiếp ảnh gia đúng cách. Chúng tôi muốn mối quan hệ giữa nền tảng, nhiếp ảnh gia và tác phẩm minh bạch.","Unser Ansatz beruht auf sorgfältiger Prüfung, klaren Rechten und korrekter Urheberangabe. Das Verhältnis zwischen Plattform, Fotograf und Werk soll transparent sein.","Nuestro enfoque se centra en una revisión cuidadosa, permisos claros y la atribución correcta del fotógrafo. Queremos que la relación entre la plataforma, el fotógrafo y la obra sea transparente."),
    "COMPANY INFORMATION": T("会社情報","회사 정보","公司信息","THÔNG TIN CÔNG TY","UNTERNEHMENSINFORMATIONEN","INFORMACIÓN DE LA EMPRESA"),
    "Built with an international outlook.": T("国際的な視野で築かれています。","국제적인 관점으로 만들어졌습니다.","以国际视野打造。","Được xây dựng với tầm nhìn quốc tế.","Mit internationalem Blick aufgebaut.","Creada con una visión internacional."),
    "Visora is registered in the United Kingdom and is an affiliate of Bexhill Photographic Limited.": T("Visoraは英国で登録されており、Bexhill Photographic Limitedの関連会社です。","Visora는 영국에 등록되어 있으며 Bexhill Photographic Limited의 계열사입니다.","Visora 在英国注册，是 Bexhill Photographic Limited 的关联公司。","Visora được đăng ký tại Vương quốc Anh và là công ty liên kết của Bexhill Photographic Limited.","Visora ist im Vereinigten Königreich registriert und ein verbundenes Unternehmen der Bexhill Photographic Limited.","Visora está registrada en el Reino Unido y es una filial de Bexhill Photographic Limited."),
    "Bexhill Photographic Limited was incorporated in May 2003, with company number 04752835. It is based in East Sussex, with an office at 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD.": T("Bexhill Photographic Limitedは2003年5月に設立され、会社番号は<strong>04752835</strong>です。本社はイースト・サセックスにあり、事務所の所在地は31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JDです。","Bexhill Photographic Limited는 2003년 5월에 설립되었으며 회사 번호는 <strong>04752835</strong>입니다. 이스트서식스에 위치하며 사무실 주소는 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD입니다.","Bexhill Photographic Limited 成立于 2003 年 5 月，公司编号为 <strong>04752835</strong>。公司位于东萨塞克斯郡，办公地址为 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD。","Bexhill Photographic Limited được thành lập vào tháng 5 năm 2003, số công ty <strong>04752835</strong>. Công ty đặt tại East Sussex, văn phòng tại 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD.","Die Bexhill Photographic Limited wurde im Mai 2003 gegründet und hat die Firmennummer <strong>04752835</strong>. Sie hat ihren Sitz in East Sussex, mit Büro in 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD.","Bexhill Photographic Limited se constituyó en mayo de 2003, con número de empresa <strong>04752835</strong>. Tiene su sede en East Sussex, con oficina en 31 Sackville Road, Bexhill-on-Sea, East Sussex, TN39 3JD."),
    "THE VISORA APPROACH": T("VISORAのアプローチ","VISORA의 접근 방식","VISORA 的理念","CÁCH TIẾP CẬN CỦA VISORA","DER VISORA-ANSATZ","EL ENFOQUE DE VISORA"),
    "Thoughtful work. Clear relationships.": T("思慮深い仕事。明確な関係。","사려 깊은 작업. 명확한 관계.","用心的工作，清晰的关系。","Công việc chu đáo. Mối quan hệ rõ ràng.","Durchdachte Arbeit. Klare Beziehungen.","Trabajo reflexivo. Relaciones claras."),
    "We believe photographers should understand how their work is reviewed, how permissions are handled and how their contributions are credited.": T("写真家は、作品がどのように審査され、許可がどう扱われ、貢献がどのようにクレジットされるかを理解できるべきだと私たちは考えています。","사진가는 자신의 작품이 어떻게 심사되는지, 허가가 어떻게 처리되는지, 기여가 어떻게 표기되는지 이해할 수 있어야 한다고 믿습니다.","我们相信，摄影师应当了解作品如何被审核、授权如何处理，以及贡献如何署名。","Chúng tôi tin rằng nhiếp ảnh gia nên hiểu tác phẩm được xét duyệt thế nào, quyền sử dụng được xử lý ra sao và đóng góp được ghi công như thế nào.","Wir sind überzeugt, dass Fotografen verstehen sollten, wie ihre Arbeit geprüft wird, wie Rechte gehandhabt werden und wie ihre Beiträge genannt werden.","Creemos que los fotógrafos deben entender cómo se revisa su trabajo, cómo se gestionan los permisos y cómo se acreditan sus contribuciones."),
    "Discover the platform": T("プラットフォームを知る","플랫폼 알아보기","了解平台","Khám phá nền tảng","Plattform entdecken","Descubre la plataforma"),
    // Collection
    "Collection | Visora": T("コレクション | Visora","컬렉션 | Visora","作品集 | Visora","Bộ sưu tập | Visora","Kollektion | Visora","Colección | Visora"),
    "THE VISORA COLLECTION": T("VISORAコレクション","VISORA 컬렉션","VISORA 作品集","BỘ SƯU TẬP VISORA","DIE VISORA-KOLLEKTION","LA COLECCIÓN VISORA"),
    "Perspectives worth keeping.": T("残す価値のある視点。","간직할 가치가 있는 시선.","值得珍藏的视角。","Những góc nhìn đáng lưu giữ.","Perspektiven, die es wert sind, bewahrt zu werden.","Perspectivas que merece la pena conservar."),
    "A growing collection of photography selected for its perspective, craft and story.": T("視点、技術、物語の観点から選ばれた、成長を続ける写真コレクション。","시선, 완성도, 이야기를 기준으로 선별한, 계속 성장하는 사진 컬렉션.","一个不断增长的摄影合集，依据视角、技艺与故事精心挑选。","Bộ sưu tập nhiếp ảnh ngày càng lớn, được chọn lọc theo góc nhìn, kỹ thuật và câu chuyện.","Eine wachsende Fotosammlung, ausgewählt nach Perspektive, Handwerk und Geschichte.","Una colección fotográfica en crecimiento, seleccionada por su perspectiva, oficio e historia."),
    "Camera and instant photographs in a warm setting": T("温かみのある空間にあるカメラとインスタント写真","따뜻한 분위기 속의 카메라와 즉석 사진","温暖环境中的相机与即时照片","Máy ảnh và ảnh lấy liền trong không gian ấm áp","Kamera und Sofortbilder in warmer Umgebung","Cámara y fotos instantáneas en un ambiente cálido"),
    "EDITORIAL IMAGERY / THE CAMERA": T("エディトリアル画像 / カメラ","에디토리얼 이미지 / 카메라","编辑图像 / 相机","HÌNH ẢNH BIÊN TẬP / MÁY ẢNH","REDAKTIONELLE BILDER / DIE KAMERA","IMÁGENES EDITORIALES / LA CÁMARA"),
    "Hand holding three instant photographs": T("3枚のインスタント写真を持つ手","즉석 사진 세 장을 든 손","手持三张即时照片","Bàn tay cầm ba bức ảnh lấy liền","Hand mit drei Sofortbildern","Mano sosteniendo tres fotos instantáneas"),
    "EDITORIAL IMAGERY / THE COLLECTION": T("エディトリアル画像 / コレクション","에디토리얼 이미지 / 컬렉션","编辑图像 / 作品集","HÌNH ẢNH BIÊN TẬP / BỘ SƯU TẬP","REDAKTIONELLE BILDER / DIE KOLLEKTION","IMÁGENES EDITORIALES / LA COLECCIÓN"),
    "COLLECTION / 001": T("コレクション / 001","컬렉션 / 001","作品集 / 001","BỘ SƯU TẬP / 001","KOLLEKTION / 001","COLECCIÓN / 001"),
    "The collection is taking shape.": T("コレクションは形になりつつあります。","컬렉션이 형태를 갖춰 가고 있습니다.","作品集正在成形。","Bộ sưu tập đang dần thành hình.","Die Kollektion nimmt Gestalt an.","La colección está tomando forma."),
    "Photographs will appear here after review, rights clearance and publication approval. We believe every image deserves accurate attribution and a clear story.": T("写真は、審査、権利の確認、出版承認を経てここに掲載されます。すべての画像に正確なクレジットと明確な物語がふさわしいと私たちは考えています。","사진은 심사, 권리 확인 및 출판 승인 후 이곳에 표시됩니다. 모든 이미지에는 정확한 표기와 분명한 이야기가 있어야 한다고 믿습니다.","照片将在审核、版权确认和出版批准后出现在这里。我们相信每张图像都值得准确的署名和清晰的故事。","Ảnh sẽ xuất hiện tại đây sau khi được xét duyệt, xác nhận quyền và phê duyệt xuất bản. Chúng tôi tin mỗi bức ảnh xứng đáng được ghi công chính xác và có một câu chuyện rõ ràng.","Fotos erscheinen hier nach Prüfung, Rechteklärung und Veröffentlichungsfreigabe. Wir glauben, dass jedes Bild eine korrekte Urheberangabe und eine klare Geschichte verdient.","Las fotografías aparecerán aquí tras la revisión, la autorización de derechos y la aprobación de publicación. Creemos que cada imagen merece una atribución precisa y una historia clara."),
    "Share your photography": T("あなたの写真を共有する","내 사진 공유하기","分享您的摄影作品","Chia sẻ ảnh của bạn","Teilen Sie Ihre Fotografie","Comparte tu fotografía"),
    // Gallery
    "Gallery | Visora": T("ギャラリー | Visora","갤러리 | Visora","画廊 | Visora","Thư viện | Visora","Galerie | Visora","Galería | Visora"),
    "VISORA GALLERY": T("VISORAギャラリー","VISORA 갤러리","VISORA 画廊","THƯ VIỆN VISORA","VISORA-GALERIE","GALERÍA VISORA"),
    "Photography, shared.": T("共有される写真。","함께 나누는 사진.","分享摄影。","Nhiếp ảnh, được chia sẻ.","Fotografie, geteilt.","Fotografía, compartida."),
    "Works shared with permission from their photographers.": T("写真家の許可を得て共有された作品。","사진가의 허락을 받아 공유된 작품.","经摄影师许可分享的作品。","Tác phẩm được chia sẻ với sự cho phép của nhiếp ảnh gia.","Mit Erlaubnis der Fotografen geteilte Werke.","Obras compartidas con permiso de sus fotógrafos."),
    "Cameras, film and portrait photographs arranged on a table": T("テーブルに並んだカメラ、フィルム、ポートレート写真","탁자 위에 놓인 카메라, 필름, 인물 사진","桌上摆放的相机、胶片和人像照片","Máy ảnh, phim và ảnh chân dung bày trên bàn","Kameras, Filme und Porträtfotos auf einem Tisch","Cámaras, película y retratos dispuestos sobre una mesa"),
    "EDITORIAL IMAGERY / BEHIND THE LENS": T("エディトリアル画像 / レンズの裏側","에디토리얼 이미지 / 렌즈 뒤","编辑图像 / 镜头背后","HÌNH ẢNH BIÊN TẬP / SAU ỐNG KÍNH","REDAKTIONELLE BILDER / HINTER DEM OBJEKTIV","IMÁGENES EDITORIALES / TRAS EL OBJETIVO"),
    "Cameras and instant portraits arranged on a wooden surface": T("木製の台に並んだカメラとインスタントのポートレート","나무 표면에 놓인 카메라와 즉석 인물 사진","木质表面上摆放的相机和即时人像","Máy ảnh và ảnh chân dung lấy liền trên mặt gỗ","Kameras und Sofortbild-Porträts auf einer Holzfläche","Cámaras y retratos instantáneos sobre una superficie de madera"),
    "EDITORIAL IMAGERY / PORTRAITS": T("エディトリアル画像 / ポートレート","에디토리얼 이미지 / 인물 사진","编辑图像 / 人像","HÌNH ẢNH BIÊN TẬP / CHÂN DUNG","REDAKTIONELLE BILDER / PORTRÄTS","IMÁGENES EDITORIALES / RETRATOS"),
    // Photographers
    "For Photographers | Visora": T("写真家の方へ | Visora","사진가를 위해 | Visora","摄影师专区 | Visora","Dành cho nhiếp ảnh gia | Visora","Für Fotografen | Visora","Para fotógrafos | Visora"),
    "Your work. Your perspective.": T("あなたの作品。あなたの視点。","당신의 작품. 당신의 시선.","您的作品，您的视角。","Tác phẩm của bạn. Góc nhìn của bạn.","Ihre Arbeit. Ihre Perspektive.","Tu trabajo. Tu perspectiva."),
    "A dedicated workspace to organise your photography, submit work for consideration and follow its progress.": T("写真を整理し、作品を審査に提出し、その進捗を確認できる専用ワークスペース。","사진을 정리하고, 작품을 심사에 제출하고, 진행 상황을 확인할 수 있는 전용 작업 공간.","专属工作空间，用于整理摄影作品、提交审核并跟踪进度。","Không gian làm việc riêng để sắp xếp ảnh, gửi tác phẩm xét duyệt và theo dõi tiến trình.","Ein eigener Arbeitsbereich, um Ihre Fotografie zu ordnen, Arbeiten zur Prüfung einzureichen und den Fortschritt zu verfolgen.","Un espacio de trabajo dedicado para organizar tu fotografía, enviar obras a revisión y seguir su progreso."),
    "Create an account": T("アカウントを作成","계정 만들기","创建账户","Tạo tài khoản","Konto erstellen","Crea una cuenta"),
    "Already a member? Sign in": T("すでに会員の方はログイン","이미 회원이신가요? 로그인","已是会员？登录","Đã là thành viên? Đăng nhập","Schon Mitglied? Anmelden","¿Ya eres miembro? Inicia sesión"),
    "Camera and lenses arranged on a dark surface": T("暗い面に並んだカメラとレンズ","어두운 표면에 놓인 카메라와 렌즈","深色表面上摆放的相机和镜头","Máy ảnh và ống kính trên bề mặt tối","Kamera und Objektive auf dunklem Untergrund","Cámara y objetivos sobre una superficie oscura"),
    "YOUR PERSPECTIVE": T("あなたの視点","당신의 시선","您的视角","GÓC NHÌN CỦA BẠN","IHRE PERSPEKTIVE","TU PERSPECTIVA"),
    "Camera equipment and laptop on a desk": T("机の上のカメラ機材とノートパソコン","책상 위의 카메라 장비와 노트북","桌上的摄影器材和笔记本电脑","Thiết bị máy ảnh và laptop trên bàn","Kameraausrüstung und Laptop auf einem Schreibtisch","Equipo fotográfico y portátil sobre un escritorio"),
    "YOUR WORKSPACE": T("あなたのワークスペース","당신의 작업 공간","您的工作空间","KHÔNG GIAN LÀM VIỆC CỦA BẠN","IHR ARBEITSBEREICH","TU ESPACIO DE TRABAJO"),
    "Build your portfolio": T("ポートフォリオを作る","포트폴리오 만들기","建立您的作品集","Xây dựng danh mục của bạn","Portfolio aufbauen","Crea tu portafolio"),
    "Upload and organise photographs in your private portfolio. You remain in control of what you choose to submit.": T("非公開のポートフォリオに写真をアップロードして整理できます。何を提出するかは常にあなたが決めます。","비공개 포트폴리오에 사진을 업로드하고 정리하세요. 무엇을 제출할지는 언제나 직접 결정합니다.","在您的私人作品集中上传并整理照片。提交什么内容始终由您掌控。","Tải lên và sắp xếp ảnh trong danh mục riêng. Bạn luôn toàn quyền quyết định nội dung gửi đi.","Laden Sie Fotos in Ihr privates Portfolio hoch und ordnen Sie sie. Sie behalten die Kontrolle darüber, was Sie einreichen.","Sube y organiza fotografías en tu portafolio privado. Tú controlas qué decides enviar."),
    "Submit your work": T("作品を提出する","작품 제출하기","提交您的作品","Gửi tác phẩm của bạn","Arbeiten einreichen","Envía tu trabajo"),
    "Submit individual photographs or collections for review and potential acquisition or publication.": T("写真やコレクションを審査に提出し、購入や出版の可能性につなげます。","개별 사진이나 컬렉션을 심사에 제출하여 인수 또는 출판 가능성을 열어 보세요.","提交单张照片或合集以供审核，并有机会被收购或出版。","Gửi ảnh riêng lẻ hoặc bộ sưu tập để xét duyệt và có thể được mua hoặc xuất bản.","Reichen Sie einzelne Fotos oder Kollektionen zur Prüfung und für einen möglichen Ankauf oder eine Veröffentlichung ein.","Envía fotografías individuales o colecciones para su revisión y posible adquisición o publicación."),
    "Follow the process": T("進行状況を確認する","진행 과정 확인하기","跟踪进度","Theo dõi quy trình","Den Prozess verfolgen","Sigue el proceso"),
    "Use your account workspace to follow submission status and review updates.": T("アカウントのワークスペースで、提出状況や審査の更新を確認できます。","계정 작업 공간에서 제출 상태와 심사 업데이트를 확인하세요.","在账户工作空间中跟踪投稿状态和审核更新。","Dùng không gian làm việc của tài khoản để theo dõi trạng thái gửi và cập nhật xét duyệt.","Verfolgen Sie in Ihrem Arbeitsbereich den Einreichungsstatus und Prüfungsupdates.","Usa el espacio de trabajo de tu cuenta para seguir el estado de tus envíos y las novedades de la revisión."),
    "YOUR PHOTOGRAPHY, YOUR RIGHTS": T("あなたの写真、あなたの権利","당신의 사진, 당신의 권리","您的摄影，您的权利","ẢNH CỦA BẠN, QUYỀN CỦA BẠN","IHRE FOTOGRAFIE, IHRE RECHTE","TU FOTOGRAFÍA, TUS DERECHOS"),
    "Clear permissions. Proper recognition.": T("明確な許可。適切なクレジット。","명확한 허가. 올바른 표기.","清晰的授权，恰当的署名。","Quyền sử dụng rõ ràng. Ghi công đúng cách.","Klare Rechte. Angemessene Anerkennung.","Permisos claros. Reconocimiento adecuado."),
    "Uploading or submitting a photograph does not by itself transfer copyright or grant publication rights. Any acquisition or publication arrangement must be clearly agreed.": T("写真をアップロードまたは提出するだけでは、著作権の譲渡や出版権の付与にはなりません。購入や出版に関する取り決めは明確に合意される必要があります。","사진을 업로드하거나 제출하는 것만으로 저작권이 이전되거나 출판 권리가 부여되지는 않습니다. 인수 또는 출판 합의는 명확히 이루어져야 합니다.","仅上传或提交照片本身并不转让版权，也不授予出版权。任何收购或出版安排都必须明确约定。","Việc tải lên hoặc gửi ảnh tự nó không chuyển giao bản quyền hay cấp quyền xuất bản. Mọi thỏa thuận mua hoặc xuất bản phải được thống nhất rõ ràng.","Das Hochladen oder Einreichen eines Fotos überträgt für sich genommen weder das Urheberrecht noch Veröffentlichungsrechte. Jede Ankaufs- oder Veröffentlichungsvereinbarung muss klar vereinbart werden.","Subir o enviar una fotografía no transfiere por sí solo los derechos de autor ni concede derechos de publicación. Cualquier acuerdo de adquisición o publicación debe pactarse de forma clara."),
    // Authentication and workspace interface
    "Back to home": T("ホームに戻る","홈으로 돌아가기","返回首页","Quay lại trang chủ","Zur Startseite","Volver al inicio"),
    "Visora home": T("Visoraホーム","Visora 홈","Visora 首页","Trang chủ Visora","Visora-Startseite","Inicio de Visora"),

    "Sign in.": T("ログイン。","로그인.","登录。","Đăng nhập.","Anmelden.","Iniciar sesión."),
    "Sign in": T("ログイン","로그인","登录","Đăng nhập","Anmelden","Iniciar sesión"),
    "Access your account and continue where you left off.": T("アカウントにアクセスして、前回の続きから始めましょう。","계정에 로그인하고 이전에 하던 작업을 이어가세요.","登录您的账户，继续上次的操作。","Truy cập tài khoản và tiếp tục công việc trước đó.","Greifen Sie auf Ihr Konto zu und machen Sie dort weiter, wo Sie aufgehört haben.","Accede a tu cuenta y continúa donde lo dejaste."),
    "Continue ?": T("続行 →","계속 →","继续 →","Tiếp tục →","Weiter →","Continuar →"),
    "Join the platform.": T("プラットフォームに参加。","플랫폼에 가입하세요.","加入平台。","Tham gia nền tảng.","Der Plattform beitreten.","Únete a la plataforma."),
    "New here?": T("初めてですか？","처음이신가요?","新用户？","Bạn mới ở đây?","Neu hier?","¿Eres nuevo?"),
    "Already registered?": T("すでに登録済みですか？","이미 등록하셨나요?","已经注册？","Đã đăng ký?","Bereits registriert?","¿Ya te registraste?"),
    "there": T("お客様","여러분","您","bạn","Sie","tú"),

    "Your account": T("あなたのアカウント","내 계정","您的账户","Tài khoản của bạn","Ihr Konto","Tu cuenta"),
    "Agent code": T("エージェントコード","에이전트 코드","代理代码","Mã đại diện","Agentencode","Código de agente"),
    "Photography, considered.": T("写真を、丁寧に。","사진을 소중하게.","用心对待摄影。","Nhiếp ảnh, được trân trọng.","Fotografie mit Bedacht.","Fotografía, con cuidado."),
    "Pending submissions and offers do not reserve places. Become an approved partner to submit or accept offers beyond this limit.": T("審査中の提出物やオファーは枠を確保しません。この上限を超えて提出またはオファーを承諾するには、承認済みパートナーになる必要があります。","대기 중인 제출물과 제안은 한도를 예약하지 않습니다. 이 한도를 넘어 제출하거나 제안을 수락하려면 승인된 파트너가 되어야 합니다.","待处理的投稿和报价不会预留名额。若要超过此额度提交或接受报价，请成为获批合作伙伴。","Bài gửi và đề nghị đang chờ không giữ chỗ. Để gửi hoặc chấp nhận đề nghị vượt quá giới hạn này, hãy trở thành đối tác được phê duyệt.","Ausstehende Einreichungen und Angebote reservieren keine Plätze. Werden Sie genehmigter Partner, um dieses Limit zu überschreiten.","Los envíos y ofertas pendientes no reservan plazas. Conviértete en colaborador aprobado para enviar o aceptar ofertas por encima de este límite."),
    "Platform workspace": T("プラットフォームワークスペース","플랫폼 작업 공간","平台工作空间","Không gian nền tảng","Plattform-Arbeitsbereich","Espacio de la plataforma"),
    "Agents": T("エージェント","에이전트","代理","Đại diện","Agenten","Agentes"),
    "Pending review": T("審査待ち","검토 대기","待审核","Chờ xét duyệt","Ausstehende Prüfung","Pendiente de revisión"),
    "Account details .": T("アカウント詳細。","계정 정보.","账户详情。","Chi tiết tài khoản.","Kontodetails.","Datos de la cuenta."),
    "Account code": T("アカウントコード","계정 코드","账户代码","Mã tài khoản","Kontocode","Código de cuenta"),
    "Photographers and agents .": T("写真家とエージェント。","사진가 및 에이전트.","摄影师和代理。","Nhiếp ảnh gia và đại diện.","Fotografen und Agenten.","Fotógrafos y agentes."),
    "Set a temporary password and share it securely with the agent. Ask them to change it after signing in. The email is marked confirmed when the account is created.": T("一時パスワードを設定してエージェントと安全に共有し、ログイン後に変更するよう伝えてください。アカウント作成時にメールは確認済みとして設定されます。","임시 비밀번호를 설정해 에이전트와 안전하게 공유하고 로그인 후 변경하도록 안내하세요. 계정 생성 시 이메일은 확인된 것으로 표시됩니다.","设置临时密码并安全地分享给代理，要求其登录后更改。创建账户时，邮箱会标记为已验证。","Đặt mật khẩu tạm thời và chia sẻ an toàn với đại diện. Yêu cầu họ đổi mật khẩu sau khi đăng nhập. Email được đánh dấu đã xác nhận khi tạo tài khoản.","Legen Sie ein temporäres Passwort fest und teilen Sie es sicher mit dem Agenten. Er soll es nach der Anmeldung ändern. Die E-Mail wird bei Kontoerstellung als bestätigt markiert.","Establece una contraseña temporal y compártela de forma segura con el agente. Pídele que la cambie al iniciar sesión. El correo se marca como confirmado al crear la cuenta."),
    "Public display name": T("公開表示名","공개 표시 이름","公开显示名称","Tên hiển thị công khai","Öffentlicher Anzeigename","Nombre público"),
    "Temporary password": T("一時パスワード","임시 비밀번호","临时密码","Mật khẩu tạm thời","Temporäres Passwort","Contraseña temporal"),
    "Refresh accounts": T("アカウントを更新","계정 새로고침","刷新账户","Làm mới tài khoản","Konten aktualisieren","Actualizar cuentas"),
    "Load more accounts": T("さらにアカウントを読み込む","계정 더 불러오기","加载更多账户","Tải thêm tài khoản","Weitere Konten laden","Cargar más cuentas"),
    "Create an offer from an accepted submission in submission review . Agreement terms cannot be edited after sending.": T("提出審査で承認された作品からオファーを作成します。送信後に契約条件を編集することはできません。","제출 검토에서 승인된 작품으로 제안을 만드세요. 전송 후 계약 조건은 수정할 수 없습니다.","从投稿审核中已接受的作品创建报价。发送后无法编辑协议条款。","Tạo đề nghị từ bài gửi đã được chấp nhận trong phần xét duyệt. Không thể chỉnh sửa điều khoản sau khi gửi.","Erstellen Sie ein Angebot aus einer angenommenen Einreichung. Vertragsbedingungen können nach dem Versand nicht mehr bearbeitet werden.","Crea una oferta a partir de un envío aceptado. Los términos del acuerdo no se pueden editar después del envío."),
    "Refresh offers": T("オファーを更新","제안 새로고침","刷新报价","Làm mới đề nghị","Angebote aktualisieren","Actualizar ofertas"),
    "Load more offers": T("さらにオファーを読み込む","제안 더 불러오기","加载更多报价","Tải thêm đề nghị","Weitere Angebote laden","Cargar más ofertas"),
    "Publish from an accepted offer with gallery permission. Originals are publicly accessible.": T("ギャラリー公開の許可を得た承認済みオファーから公開します。オリジナル画像は一般公開されます。","갤러리 공개 권한이 있는 승인된 제안에서 게시하세요. 원본은 공개적으로 접근할 수 있습니다.","从已接受且获得画廊许可的报价中发布。原图将公开访问。","Xuất bản từ đề nghị đã được chấp nhận và có quyền hiển thị trong thư viện. Ảnh gốc sẽ được công khai.","Veröffentlichen Sie aus einem angenommenen Angebot mit Galerie-Berechtigung. Originale sind öffentlich zugänglich.","Publica desde una oferta aceptada con permiso de galería. Los originales son de acceso público."),
    "Refresh publications": T("公開履歴を更新","게시 새로고침","刷新发布记录","Làm mới xuất bản","Veröffentlichungen aktualisieren","Actualizar publicaciones"),
    "Load more publications": T("さらに公開履歴を読み込む","게시 내역 더 불러오기","加载更多发布记录","Tải thêm nội dung đã xuất bản","Weitere Veröffentlichungen laden","Cargar más publicaciones"),
    "First-time approved photographs since partnership approval, for the current Monday–Monday UTC week.": T("パートナー承認後に初めて承認された写真の数です。現在の月曜から月曜までのUTC週を対象とします。","파트너십 승인 이후 처음 승인된 사진 수이며, 현재 월요일부터 다음 월요일까지의 UTC 주간을 기준으로 합니다.","自合作伙伴资格获批以来首次通过审核的照片数量，按当前周一至下周一的 UTC 周期统计。","Số ảnh được duyệt lần đầu kể từ khi tư cách đối tác được phê duyệt, tính theo tuần UTC từ thứ Hai đến thứ Hai hiện tại.","Erstmalig genehmigte Fotos seit der Partnerschaftsgenehmigung für die aktuelle UTC-Woche von Montag bis Montag.","Fotografías aprobadas por primera vez desde la aprobación de la colaboración, para la semana UTC actual de lunes a lunes."),
    "Refresh progress": T("進捗を更新","진행 상황 새로고침","刷新进度","Làm mới tiến độ","Fortschritt aktualisieren","Actualizar progreso"),
    "Load more partners": T("さらにパートナーを読み込む","파트너 더 불러오기","加载更多合作伙伴","Tải thêm đối tác","Weitere Partner laden","Cargar más colaboradores"),
    "Fee recipient account": T("手数料受取人アカウント","수수료 수령인 계정","费用接收方账户","Tài khoản người nhận phí","Konto des Gebührenempfängers","Cuenta del destinatario de la tarifa"),
    "Requests and receipts": T("申請と領収書","요청 및 영수증","申请与收据","Yêu cầu và biên nhận","Anträge und Belege","Solicitudes y recibos"),
    "Review requests and verify payment and refund receipts.": T("申請を確認し、支払いと返金の領収書を検証します。","요청을 검토하고 결제 및 환불 영수증을 확인하세요.","审核申请并核验付款和退款收据。","Xem xét yêu cầu và xác minh biên nhận thanh toán, hoàn tiền.","Prüfen Sie Anträge und verifizieren Sie Zahlungs- und Rückerstattungsbelege.","Revisa las solicitudes y verifica los recibos de pago y reembolso."),
    "Refresh withdrawals": T("出金を更新","출금 새로고침","刷新提现","Làm mới rút tiền","Auszahlungen aktualisieren","Actualizar retiros"),
    "Load more withdrawals": T("さらに出金を読み込む","출금 더 불러오기","加载更多提现记录","Tải thêm yêu cầu rút tiền","Weitere Auszahlungen laden","Cargar más retiros"),
    "Set the destination used by the public partnership purchase link. You can change it here whenever the destination changes.": T("公開パートナーシップ購入リンクで使用する購入先を設定します。購入先が変更された場合は、ここでいつでも更新できます。","공개 파트너십 구매 링크에 사용할 목적지를 설정하세요. 목적지가 변경되면 여기에서 언제든지 바꿀 수 있습니다.","设置公开合作伙伴购买链接使用的目标地址。目标地址变更时，可随时在此更新。","Đặt điểm đến được sử dụng trong liên kết mua đối tác công khai. Bạn có thể thay đổi tại đây bất cứ khi nào điểm đến thay đổi.","Legen Sie das Ziel für den öffentlichen Partnerschafts-Kauflink fest. Sie können es hier jederzeit ändern.","Establece el destino del enlace público de compra de colaboración. Puedes cambiarlo aquí cuando sea necesario."),
    "Purchase URL": T("購入URL","구매 URL","购买网址","URL mua hàng","Kauf-URL","URL de compra"),
    "Use a checkout page that clearly identifies the product being purchased. Leave blank to disable the public purchase link.": T("購入する商品が明確に表示されるチェックアウトページを使用してください。空欄にすると公開購入リンクが無効になります。","구매할 상품이 명확히 표시되는 결제 페이지를 사용하세요. 비워 두면 공개 구매 링크가 비활성화됩니다.","请使用清楚标明所购商品的结账页面。留空可禁用公开购买链接。","Sử dụng trang thanh toán xác định rõ sản phẩm được mua. Để trống để tắt liên kết mua công khai.","Verwenden Sie eine Checkout-Seite, die das gekaufte Produkt eindeutig ausweist. Lassen Sie das Feld leer, um den öffentlichen Kauflink zu deaktivieren.","Usa una página de pago que identifique claramente el producto. Déjalo en blanco para desactivar el enlace público de compra."),
    "Wallet address photographers pay partnership fees to. Only USDT on the TRON (TRC20) network is supported.": T("写真家がパートナーシップ料金を支払うウォレットアドレスです。TRON（TRC20）ネットワーク上のUSDTのみ対応しています。","사진가가 파트너십 비용을 지불하는 지갑 주소입니다. TRON(TRC20) 네트워크의 USDT만 지원됩니다.","摄影师支付合作伙伴费用的钱包地址。仅支持 TRON（TRC20）网络上的 USDT。","Địa chỉ ví để nhiếp ảnh gia thanh toán phí đối tác. Chỉ hỗ trợ USDT trên mạng TRON (TRC20).","Wallet-Adresse, an die Fotografen Partnerschaftsgebühren zahlen. Unterstützt wird ausschließlich USDT im TRON-Netzwerk (TRC20).","Dirección de cartera a la que los fotógrafos pagan las cuotas de colaboración. Solo se admite USDT en la red TRON (TRC20)."),
    "Partnership price in USDT (optional)": T("パートナーシップ料金（USDT・任意）","파트너십 가격(USDT, 선택 사항)","合作伙伴费用（USDT，可选）","Giá đối tác bằng USDT (không bắt buộc)","Partnerschaftspreis in USDT (optional)","Precio de colaboración en USDT (opcional)"),
    "Upload PDF agreements (up to 2 MB). Previous uploads are retained.": T("PDF契約書をアップロードしてください（最大2MB）。以前のアップロードも保持されます。","PDF 계약서를 업로드하세요(최대 2MB). 이전 업로드 파일도 보관됩니다.","上传 PDF 协议（最大 2 MB）。以前上传的文件会保留。","Tải thỏa thuận PDF lên (tối đa 2 MB). Các tệp đã tải trước đó vẫn được giữ lại.","Laden Sie PDF-Vereinbarungen hoch (bis zu 2 MB). Frühere Uploads bleiben erhalten.","Sube acuerdos en PDF (hasta 2 MB). Se conservan las cargas anteriores."),
    "Partnership agreement PDF": T("パートナーシップ契約書PDF","파트너십 계약 PDF","合作伙伴协议 PDF","PDF thỏa thuận đối tác","Partnerschaftsvereinbarung (PDF)","PDF del acuerdo de colaboración"),
    "Acquisition agreement PDF": T("購入契約書PDF","인수 계약 PDF","收购协议 PDF","PDF thỏa thuận mua tác phẩm","Ankaufsvereinbarung (PDF)","PDF del acuerdo de adquisición"),
    "Stored for the planned automatic-acquisition workflow; current offers still use their own terms.": T("将来の自動購入ワークフロー用に保存されます。現在のオファーには引き続き個別の条件が適用されます。","향후 자동 인수 워크플로를 위해 저장됩니다. 현재 제안에는 계속 각 제안의 약관이 적용됩니다.","此文件为计划中的自动收购流程保存；当前报价仍使用各自的条款。","Được lưu cho quy trình mua tự động dự kiến; các đề nghị hiện tại vẫn áp dụng điều khoản riêng.","Wird für den geplanten automatischen Ankaufsablauf gespeichert; aktuelle Angebote verwenden weiterhin ihre eigenen Bedingungen.","Se guarda para el flujo previsto de adquisición automática; las ofertas actuales siguen utilizando sus propios términos."),
    "Profile photo (JPEG, PNG or WebP, up to 2 MB)": T("プロフィール写真（JPEG、PNG、WebP、最大2MB）","프로필 사진(JPEG, PNG 또는 WebP, 최대 2MB)","头像（JPEG、PNG 或 WebP，最大 2 MB）","Ảnh hồ sơ (JPEG, PNG hoặc WebP, tối đa 2 MB)","Profilfoto (JPEG, PNG oder WebP, bis zu 2 MB)","Foto de perfil (JPEG, PNG o WebP, hasta 2 MB)"),
    "Account type": T("アカウント種別","계정 유형","账户类型","Loại tài khoản","Kontotyp","Tipo de cuenta"),
    "Public identity": T("公開プロフィール","공개 프로필","公开身份","Danh tính công khai","Öffentliche Identität","Identidad pública"),
    "Display name": T("表示名","표시 이름","显示名称","Tên hiển thị","Anzeigename","Nombre visible"),
    "Only your display name and profile photo are shown, on the Photographers page. You can change this at any time.": T("写真家ページに表示されるのは表示名とプロフィール写真のみです。いつでも変更できます。","사진가 페이지에는 표시 이름과 프로필 사진만 표시됩니다. 언제든지 변경할 수 있습니다.","摄影师页面只显示您的显示名称和头像。您可以随时更改。","Chỉ tên hiển thị và ảnh hồ sơ của bạn xuất hiện trên trang Nhiếp ảnh gia. Bạn có thể thay đổi bất cứ lúc nào.","Auf der Fotografenseite werden nur Ihr Anzeigename und Profilfoto angezeigt. Sie können dies jederzeit ändern.","En la página de fotógrafos solo se muestran tu nombre visible y foto de perfil. Puedes cambiarlo en cualquier momento."),
    "New email address": T("新しいメールアドレス","새 이메일 주소","新电子邮箱","Địa chỉ email mới","Neue E-Mail-Adresse","Nueva dirección de correo"),
    "Current password": T("現在のパスワード","현재 비밀번호","当前密码","Mật khẩu hiện tại","Aktuelles Passwort","Contraseña actual"),
    "Retry pending original cleanup": T("保留中のオリジナル整理を再試行","대기 중인 원본 정리 재시도","重试待处理原图清理","Thử dọn dẹp bản gốc đang chờ","Ausstehende Originalbereinigung erneut versuchen","Reintentar limpieza de originales pendientes"),
    "JPEG, PNG or WebP; maximum 50 MB per image, stored in original quality. Select up to 50 at once.": T("JPEG、PNG、WebPに対応。画像1枚あたり最大50MB、オリジナル品質で保存されます。一度に最大50枚選択できます。","JPEG, PNG 또는 WebP 형식이며 이미지당 최대 50MB, 원본 품질로 저장됩니다. 한 번에 최대 50장까지 선택할 수 있습니다.","支持 JPEG、PNG 或 WebP；每张图片最大 50 MB，以原始质量存储。一次最多选择 50 张。","JPEG, PNG hoặc WebP; tối đa 50 MB mỗi ảnh, lưu ở chất lượng gốc. Chọn tối đa 50 ảnh cùng lúc.","JPEG, PNG oder WebP; maximal 50 MB pro Bild, Speicherung in Originalqualität. Wählen Sie bis zu 50 gleichzeitig aus.","JPEG, PNG o WebP; máximo 50 MB por imagen, almacenada en calidad original. Selecciona hasta 50 a la vez."),
    "Optional details below apply to every photograph in this batch. You can edit each photograph later in your portfolio.": T("以下の詳細はこのバッチ内のすべての写真に適用されます。各写真の詳細は後でポートフォリオから編集できます。","아래 선택 세부정보는 이 업로드 묶음의 모든 사진에 적용됩니다. 각 사진은 나중에 포트폴리오에서 수정할 수 있습니다.","以下可选详情将应用于此批次中的所有照片。您之后可以在作品集中编辑每张照片。","Các chi tiết tùy chọn bên dưới áp dụng cho mọi ảnh trong đợt này. Bạn có thể chỉnh sửa từng ảnh sau trong danh mục.","Die folgenden optionalen Angaben gelten für alle Fotos in diesem Stapel. Sie können jedes Foto später in Ihrem Portfolio bearbeiten.","Los detalles opcionales siguientes se aplican a todas las fotografías de este lote. Puedes editar cada una más tarde en tu portafolio."),
    "Bring related photographs together and give each story a place of its own.": T("関連する写真をまとめ、それぞれの物語に専用の場所を作りましょう。","관련 사진을 모아 각 이야기에 고유한 공간을 만들어 보세요.","将相关照片整理在一起，让每个故事都有自己的位置。","Gom các ảnh liên quan và dành cho mỗi câu chuyện một không gian riêng.","Fassen Sie zusammengehörige Fotos zusammen und geben Sie jeder Geschichte ihren eigenen Platz.","Reúne fotografías relacionadas y da a cada historia su propio espacio."),
    "The photograph selector includes the photos loaded in your portfolio. Load more there to add older work.": T("写真選択欄にはポートフォリオで読み込まれた写真が表示されます。古い作品を追加するには、そこでさらに読み込んでください。","사진 선택기에는 포트폴리오에 불러온 사진이 포함됩니다. 오래된 작품을 추가하려면 포트폴리오에서 더 불러오세요.","照片选择器会显示作品集中已加载的照片。若要添加较早的作品，请先在那里加载更多。","Bộ chọn ảnh gồm các ảnh đã tải trong danh mục. Hãy tải thêm ở đó để thêm tác phẩm cũ hơn.","Der Fotoauswahldialog enthält die in Ihrem Portfolio geladenen Fotos. Laden Sie dort weitere, um ältere Arbeiten hinzuzufügen.","El selector incluye las fotos cargadas en tu portafolio. Carga más allí para añadir trabajos anteriores."),
    "Non-partners can have up to 160 photos acquired. Each submission must fit within the remaining allowance; pending work does not reserve places.": T("非パートナーは最大160枚まで購入対象にできます。各提出は残り枠内である必要があり、審査中の作品は枠を確保しません。","비파트너는 최대 160장의 사진을 인수할 수 있습니다. 각 제출은 남은 한도 내에 있어야 하며 대기 중인 작업은 자리를 예약하지 않습니다.","非合作伙伴最多可有 160 张照片被收购。每次投稿必须符合剩余额度；待处理作品不会预留名额。","Người không phải đối tác có thể được mua tối đa 160 ảnh. Mỗi lần gửi phải nằm trong hạn mức còn lại; tác phẩm đang chờ không giữ chỗ.","Nicht-Partner können bis zu 160 erworbene Fotos haben. Jede Einreichung muss in das verbleibende Kontingent passen; ausstehende Arbeiten reservieren keine Plätze.","Los no colaboradores pueden tener hasta 160 fotos adquiridas. Cada envío debe ajustarse al cupo restante; el trabajo pendiente no reserva plazas."),
    "Select one or more photographs below.": T("以下から1枚以上の写真を選択してください。","아래에서 사진을 한 장 이상 선택하세요.","请在下方选择一张或多张照片。","Chọn một hoặc nhiều ảnh bên dưới.","Wählen Sie unten ein oder mehrere Fotos aus.","Selecciona una o varias fotografías a continuación."),
    "Follow the journey of work you have shared for review.": T("審査に提出した作品の進捗を確認できます。","심사를 위해 공유한 작품의 진행 상황을 확인하세요.","跟踪您提交审核的作品进度。","Theo dõi hành trình của tác phẩm bạn đã gửi để xét duyệt.","Verfolgen Sie den Weg Ihrer zur Prüfung eingereichten Arbeiten.","Sigue el recorrido de los trabajos que has compartido para revisión."),
    "Refresh to see the latest review.": T("最新の審査状況を見るには更新してください。","최신 검토 내용을 보려면 새로고침하세요.","刷新以查看最新审核结果。","Làm mới để xem kết quả xét duyệt mới nhất.","Aktualisieren Sie, um die neueste Prüfung zu sehen.","Actualiza para ver la revisión más reciente."),
    "Keep track of your balance and manage withdrawal requests in one place.": T("残高の確認と出金申請の管理を一か所で行えます。","잔액을 확인하고 출금 요청을 한곳에서 관리하세요.","在同一处跟踪余额并管理提现申请。","Theo dõi số dư và quản lý yêu cầu rút tiền tại một nơi.","Behalten Sie Ihr Guthaben im Blick und verwalten Sie Auszahlungsanträge an einem Ort.","Controla tu saldo y gestiona las solicitudes de retiro en un solo lugar."),
    "Loading purchase link...": T("購入リンクを読み込んでいます…","구매 링크를 불러오는 중…","正在加载购买链接…","Đang tải liên kết mua hàng…","Kauflink wird geladen…","Cargando enlace de compra…"),
    "Pay for partnership in USDT ↗": T("USDTでパートナーシップ料金を支払う ↗","USDT로 파트너십 비용 결제 ↗","使用 USDT 支付合作伙伴费用 ↗","Thanh toán phí đối tác bằng USDT ↗","Partnerschaft mit USDT bezahlen ↗","Pagar la colaboración en USDT ↗"),
    "Download partnership agreement ↓": T("パートナーシップ契約書をダウンロード ↓","파트너십 계약서 다운로드 ↓","下载合作伙伴协议 ↓","Tải thỏa thuận đối tác xuống ↓","Partnerschaftsvereinbarung herunterladen ↓","Descargar acuerdo de colaboración ↓"),
    "Submit either your purchased card code or an image of the card. Administrators can view it for manual review; records are retained for audit.": T("購入したカードコードまたはカード画像を提出してください。管理者が手動審査のために確認し、記録は監査用に保持されます。","구매한 카드 코드 또는 카드 이미지를 제출하세요. 관리자가 수동 검토를 위해 확인하며 기록은 감사를 위해 보관됩니다.","请提交购买的卡片代码或卡片图片。管理员可查看并进行人工审核；记录将保留以供审计。","Gửi mã thẻ đã mua hoặc hình ảnh thẻ. Quản trị viên có thể xem để xét duyệt thủ công; hồ sơ được lưu để kiểm toán.","Reichen Sie entweder Ihren gekauften Kartencode oder ein Kartenbild ein. Administratoren können es manuell prüfen; die Datensätze bleiben für Audits erhalten.","Envía el código de tarjeta comprado o una imagen de la tarjeta. Los administradores podrán revisarlo manualmente; los registros se conservan para auditoría."),
    "Card code": T("カードコード","카드 코드","卡片代码","Mã thẻ","Kartencode","Código de tarjeta"),
    "Card image (JPEG, PNG or WebP, up to 2 MB)": T("カード画像（JPEG、PNG、WebP、最大2MB）","카드 이미지(JPEG, PNG 또는 WebP, 최대 2MB)","卡片图片（JPEG、PNG 或 WebP，最大 2 MB）","Hình ảnh thẻ (JPEG, PNG hoặc WebP, tối đa 2 MB)","Kartenbild (JPEG, PNG oder WebP, bis zu 2 MB)","Imagen de tarjeta (JPEG, PNG o WebP, hasta 2 MB)"),
    "See updates from your partnership review here.": T("パートナーシップ審査の更新はこちらで確認できます。","파트너십 검토 업데이트를 여기에서 확인하세요.","在此查看合作伙伴审核的最新进展。","Xem cập nhật xét duyệt đối tác tại đây.","Hier sehen Sie Neuigkeiten zur Partnerschaftsprüfung.","Consulta aquí las novedades de la revisión de colaboración."),
    "Refresh applications": T("申請を更新","신청 새로고침","刷新申请","Làm mới đơn đăng ký","Anträge aktualisieren","Actualizar solicitudes"),
    "Load more applications": T("さらに申請を読み込む","신청 더 불러오기","加载更多申请","Tải thêm đơn đăng ký","Weitere Anträge laden","Cargar más solicitudes"),
    "Your display name, account status and profile photo can be shown publicly when someone searches your agent code.": T("エージェントコードが検索された場合、表示名、アカウント状態、プロフィール写真が公開されることがあります。","누군가 에이전트 코드를 검색하면 표시 이름, 계정 상태 및 프로필 사진이 공개될 수 있습니다.","有人搜索您的代理代码时，您的显示名称、账户状态和头像可能会公开显示。","Tên hiển thị, trạng thái tài khoản và ảnh hồ sơ của bạn có thể được công khai khi ai đó tìm mã đại diện.","Wenn jemand nach Ihrem Agentencode sucht, können Ihr Anzeigename, Kontostatus und Profilfoto öffentlich angezeigt werden.","Tu nombre visible, estado de cuenta y foto de perfil pueden mostrarse públicamente cuando alguien busca tu código de agente."),
    "View referral activity ↗": T("紹介活動を見る ↗","추천 활동 보기 ↗","查看推荐活动 ↗","Xem hoạt động giới thiệu ↗","Empfehlungsaktivität ansehen ↗","Ver actividad de referencias ↗"),
    "View your agent code ↗": T("エージェントコードを見る ↗","에이전트 코드 보기 ↗","查看代理代码 ↗","Xem mã đại diện ↗","Agentencode ansehen ↗","Ver tu código de agente ↗"),
    "Account settings": T("アカウント設定","계정 설정","账户设置","Cài đặt tài khoản","Kontoeinstellungen","Configuración de cuenta"),
    "Have accepted submissions": T("承認された提出物","승인된 제출물","已接受的投稿","Bài gửi đã được chấp nhận","Angenommene Einreichungen","Envíos aceptados"),
    "Load more photographers": T("さらに写真家を読み込む","사진가 더 불러오기","加载更多摄影师","Tải thêm nhiếp ảnh gia","Weitere Fotografen laden","Cargar más fotógrafos"),

    "Visora works with licensing libraries, distribution platforms and commissioned-shoot studios across the United States and Europe.": T("Visoraは、米国と欧州のライセンスライブラリ、配信プラットフォーム、撮影スタジオと協力しています。","Visora는 미국과 유럽 전역의 라이선스 라이브러리, 배포 플랫폼 및 촬영 스튜디오와 협력합니다.","Visora 与美国和欧洲的授权图库、分发平台及委托拍摄工作室合作。","Visora hợp tác với các thư viện cấp phép, nền tảng phân phối và studio chụp theo yêu cầu tại Hoa Kỳ và châu Âu.","Visora arbeitet mit Lizenzbibliotheken, Vertriebsplattformen und Auftragsstudios in den USA und Europa zusammen.","Visora trabaja con bibliotecas de licencias, plataformas de distribución y estudios de fotografía por encargo en Estados Unidos y Europa."),
    "A modern licensing platform that curates authentic, non-staged photography from commercial artists rather than traditional stock contributors. Its focus is ad agencies and brand campaigns.": T("従来のストック写真投稿者ではなく、商業写真家による自然で演出されていない写真を厳選する、現代的なライセンスプラットフォームです。広告代理店やブランドキャンペーンを主な対象としています。","전통적인 스톡 사진 제공자가 아닌 상업 사진작가의 진정성 있고 연출되지 않은 사진을 선별하는 현대적인 라이선스 플랫폼입니다. 광고 대행사와 브랜드 캠페인에 중점을 둡니다.","这是一个现代授权平台，精选商业摄影师拍摄的真实、非摆拍照片，而非传统图库投稿者的作品。其重点服务于广告代理机构和品牌活动。","Đây là nền tảng cấp phép hiện đại tuyển chọn ảnh chân thực, không dàn dựng từ các nhiếp ảnh gia thương mại thay vì cộng tác viên ảnh stock truyền thống. Nền tảng tập trung vào các agency quảng cáo và chiến dịch thương hiệu.","Eine moderne Lizenzplattform, die authentische, nicht inszenierte Fotografie von kommerziellen Künstlern kuratiert statt auf traditionelle Stock-Fotografen zu setzen. Sie richtet sich an Werbeagenturen und Markenkampagnen.","Una plataforma de licencias moderna que selecciona fotografías auténticas y no posadas de artistas comerciales, en lugar de colaboradores tradicionales de stock. Se centra en agencias publicitarias y campañas de marca."),
    "A next-generation artist agency and licensing library that connects commercial buyers directly to the archives of more than 600 contemporary image makers.": T("600人以上の現代写真家のアーカイブに商業バイヤーを直接つなぐ、次世代のアーティストエージェンシー兼ライセンスライブラリです。","600명이 넘는 현대 이미지 제작자의 아카이브에 상업 구매자를 직접 연결하는 차세대 아티스트 에이전시이자 라이선스 라이브러리입니다.","新一代艺术家代理机构与授权图库，直接连接商业买家与600多位当代影像创作者的作品档案。","Đại lý nghệ sĩ và thư viện cấp phép thế hệ mới, kết nối trực tiếp người mua thương mại với kho lưu trữ của hơn 600 nhà sáng tạo hình ảnh đương đại.","Eine Künstleragentur und Lizenzbibliothek der nächsten Generation, die kommerzielle Käufer direkt mit den Archiven von mehr als 600 zeitgenössischen Bildschaffenden verbindet.","Una agencia de artistas y biblioteca de licencias de nueva generación que conecta directamente a compradores comerciales con los archivos de más de 600 creadores de imágenes contemporáneos."),
    "A fast-growing distribution startup that lets creators upload photos once, then distributes and licenses them across multiple global marketplaces.": T("急成長中の配信スタートアップで、クリエイターは写真を一度アップロードするだけで、世界中の複数のマーケットプレイスに配信・ライセンスできます。","빠르게 성장하는 배포 스타트업으로, 창작자는 사진을 한 번 업로드하면 여러 글로벌 마켓플레이스에 배포 및 라이선스할 수 있습니다.","一家快速发展的分发初创公司，创作者只需上传一次照片，即可在多个全球市场进行分发和授权。","Startup phân phối phát triển nhanh, cho phép nhà sáng tạo chỉ tải ảnh lên một lần rồi phân phối và cấp phép trên nhiều thị trường toàn cầu.","Ein schnell wachsendes Vertriebs-Startup, bei dem Kreative Fotos einmal hochladen und sie anschließend über mehrere globale Marktplätze vertreiben und lizenzieren lassen können.","Una startup de distribución en rápido crecimiento que permite a los creadores subir fotos una sola vez y distribuirlas y licenciarlas en múltiples mercados globales."),
    "An emerging visual platform specialising in curated, AI-generated stock imagery designed for modern marketing campaigns and UI/UX teams.": T("現代のマーケティングキャンペーンやUI/UXチーム向けに、厳選されたAI生成ストック画像を専門とする新興ビジュアルプラットフォームです。","현대적인 마케팅 캠페인과 UI/UX 팀을 위한 큐레이션된 AI 생성 스톡 이미지를 전문으로 하는 신흥 비주얼 플랫폼입니다.","一个新兴视觉平台，专注于精选 AI 生成图库图像，服务于现代营销活动和 UI/UX 团队。","Nền tảng hình ảnh mới nổi chuyên về hình ảnh stock do AI tạo được tuyển chọn, dành cho các chiến dịch tiếp thị hiện đại và nhóm UI/UX.","Eine aufstrebende visuelle Plattform, die sich auf kuratierte, KI-generierte Stockbilder für moderne Marketingkampagnen und UI/UX-Teams spezialisiert.","Una plataforma visual emergente especializada en imágenes de stock generadas por IA y seleccionadas para campañas de marketing modernas y equipos de UI/UX."),
    "A fast-scaling virtual content studio where brands ship products and direct custom photo and video shoots live online, with fast turnaround times.": T("ブランドが商品を送り、オンラインでカスタム写真・動画撮影をリアルタイムに指示できる、短納期のバーチャルコンテンツスタジオです。","브랜드가 제품을 보내고 온라인에서 맞춤 사진 및 영상 촬영을 실시간으로 지휘할 수 있는 빠르게 성장하는 가상 콘텐츠 스튜디오입니다.","一家快速扩张的虚拟内容工作室，品牌可寄送产品并在线实时指导定制照片和视频拍摄，交付周期短。","Studio nội dung trực tuyến phát triển nhanh, nơi thương hiệu gửi sản phẩm và trực tiếp chỉ đạo buổi chụp ảnh, quay video tùy chỉnh qua mạng với thời gian hoàn thành nhanh.","Ein schnell wachsendes virtuelles Content-Studio, in dem Marken Produkte einsenden und individuelle Foto- und Videoshootings live online steuern können – mit kurzen Bearbeitungszeiten.","Un estudio virtual de contenido en rápido crecimiento donde las marcas envían productos y dirigen sesiones personalizadas de fotografía y vídeo en directo por internet, con entregas rápidas."),
    "A European startup that uses AI-driven workflows to connect global enterprise brands, including hospitality and food delivery companies, with local photographers for standardised shoots.": T("ホスピタリティやフードデリバリー企業を含む世界的な大手ブランドと、標準化された撮影を行う地域の写真家をAIワークフローでつなぐ欧州のスタートアップです。","호스피탈리티 및 음식 배달 기업을 포함한 글로벌 대기업 브랜드와 현지 사진작가를 AI 기반 워크플로로 연결해 표준화된 촬영을 진행하는 유럽 스타트업입니다.","一家欧洲初创公司，利用 AI 工作流程将包括酒店餐饮和食品配送企业在内的全球企业品牌与当地摄影师连接起来，完成标准化拍摄。","Startup châu Âu sử dụng quy trình làm việc dựa trên AI để kết nối các thương hiệu doanh nghiệp toàn cầu, bao gồm ngành khách sạn và giao đồ ăn, với nhiếp ảnh gia địa phương cho các buổi chụp tiêu chuẩn hóa.","Ein europäisches Startup, das mithilfe KI-gestützter Workflows globale Unternehmensmarken – darunter Gastronomie- und Lieferdienste – für standardisierte Shootings mit lokalen Fotografen verbindet.","Una startup europea que utiliza flujos de trabajo basados en IA para conectar marcas empresariales globales, incluidas empresas hoteleras y de reparto de comida, con fotógrafos locales para sesiones estandarizadas."),
    "A growing photography marketplace that connects businesses, venues and experiences with local photographers to capture on-the-spot commercial and consumer content.": T("企業、会場、体験サービスと地域の写真家をつなぎ、その場で商用・消費者向けコンテンツを撮影する成長中の写真マーケットプレイスです。","기업, 장소 및 경험 서비스를 현지 사진작가와 연결해 현장에서 상업 및 소비자 콘텐츠를 촬영하는 성장 중인 사진 마켓플레이스입니다.","一个不断发展的摄影市场，将企业、场所和体验活动与当地摄影师连接起来，现场拍摄商业和消费者内容。","Thị trường nhiếp ảnh đang phát triển, kết nối doanh nghiệp, địa điểm và trải nghiệm với nhiếp ảnh gia địa phương để ghi lại nội dung thương mại và tiêu dùng ngay tại chỗ.","Ein wachsender Fotografie-Marktplatz, der Unternehmen, Veranstaltungsorte und Erlebnisse mit lokalen Fotografen verbindet, um kommerzielle und private Inhalte direkt vor Ort aufzunehmen.","Un mercado fotográfico en crecimiento que conecta empresas, lugares y experiencias con fotógrafos locales para capturar contenido comercial y de consumo en el momento."),
    "The client": T("クライアント","고객","客户","Khách hàng","Der Kunde","El cliente"),
    "Who they serve": T("対象顧客","대상 고객","服务对象","Đối tượng phục vụ","Zielgruppe","A quién sirven"),
    "Their focus": T("重点分野","중점 분야","关注重点","Trọng tâm","Schwerpunkt","Su enfoque"),
    "Working with Visora": T("Visoraとの協業","Visora와 협력","与 Visora 合作","Hợp tác với Visora","Zusammenarbeit mit Visora","Trabajar con Visora"),
    "Authentic, non-staged photography from commercial artists": T("商業写真家による自然で演出されていない写真","상업 사진작가의 진정성 있고 연출되지 않은 사진","来自商业摄影师的真实、非摆拍摄影作品","Ảnh chân thực, không dàn dựng từ nhiếp ảnh gia thương mại","Authentische, nicht inszenierte Fotografie von kommerziellen Künstlern","Fotografía auténtica y no posada de artistas comerciales"),
    "Stills is a modern licensing platform. Rather than drawing on traditional stock contributors, it curates photography from commercial artists, with an emphasis on authentic, non-staged imagery.": T("Stillsは現代的なライセンスプラットフォームです。従来のストック写真投稿者に頼るのではなく、商業写真家の作品から自然で演出されていない画像を重視して厳選しています。","Stills는 현대적인 라이선스 플랫폼입니다. 전통적인 스톡 사진 제공자 대신 상업 사진작가의 작품을 큐레이션하며 진정성 있고 연출되지 않은 이미지에 중점을 둡니다.","Stills 是一个现代授权平台。它不依赖传统图库投稿者，而是精选商业摄影师的作品，强调真实、非摆拍的图像。","Stills là nền tảng cấp phép hiện đại. Thay vì dựa vào cộng tác viên ảnh stock truyền thống, nền tảng tuyển chọn ảnh từ nhiếp ảnh gia thương mại, nhấn mạnh hình ảnh chân thực, không dàn dựng.","Stills ist eine moderne Lizenzplattform. Statt auf traditionelle Stock-Beitragende zu setzen, kuratiert sie Fotografie kommerzieller Künstler mit Schwerpunkt auf authentischen, nicht inszenierten Bildern.","Stills es una plataforma de licencias moderna. En lugar de recurrir a colaboradores tradicionales de stock, selecciona fotografías de artistas comerciales y prioriza imágenes auténticas y no posadas."),
    "Ad agencies and brand campaigns.": T("広告代理店とブランドキャンペーン。","광고 대행사 및 브랜드 캠페인.","广告代理机构和品牌活动。","Các agency quảng cáo và chiến dịch thương hiệu.","Werbeagenturen und Markenkampagnen.","Agencias publicitarias y campañas de marca."),
    "Its curated approach is built for ad agencies and brand campaigns, where imagery needs to feel real rather than staged.": T("厳選された写真は、演出よりもリアリティが求められる広告代理店やブランドキャンペーン向けに構成されています。","큐레이션 방식은 연출보다 현실감 있는 이미지가 필요한 광고 대행사와 브랜드 캠페인에 맞춰져 있습니다.","其精选方式面向广告代理机构和品牌活动，这些场景需要真实而非摆拍的图像。","Cách tuyển chọn hướng đến agency quảng cáo và chiến dịch thương hiệu, nơi hình ảnh cần chân thực thay vì dàn dựng.","Der kuratierte Ansatz richtet sich an Werbeagenturen und Markenkampagnen, bei denen Bilder echt statt inszeniert wirken sollen.","Su enfoque curado está pensado para agencias publicitarias y campañas de marca que necesitan imágenes reales en lugar de posadas."),
    "Stills is one of the companies Visora works with in the licensing and distribution space.": T("Stillsは、ライセンスおよび配信分野でVisoraが協力する企業の一つです。","Stills는 Visora가 라이선스 및 배포 분야에서 협력하는 기업 중 하나입니다.","Stills 是 Visora 在授权与分发领域合作的公司之一。","Stills là một trong những công ty Visora hợp tác trong lĩnh vực cấp phép và phân phối.","Stills gehört zu den Unternehmen, mit denen Visora im Bereich Lizenzierung und Vertrieb zusammenarbeitet.","Stills es una de las empresas con las que Visora trabaja en el ámbito de licencias y distribución."),
    "Direct access to the archives of 600+ image makers": T("600人以上のクリエイターのアーカイブに直接アクセス","600명 이상의 이미지 제작자 아카이브에 직접 접근","直接访问600多位影像创作者的档案","Truy cập trực tiếp kho lưu trữ của hơn 600 nhà sáng tạo hình ảnh","Direkter Zugriff auf die Archive von über 600 Bildschaffenden","Acceso directo a los archivos de más de 600 creadores de imágenes"),
    "Kintzing is a next-generation artist agency and licensing library. It connects commercial buyers directly to the archives of more than 600 contemporary image makers.": T("Kintzingは次世代のアーティストエージェンシー兼ライセンスライブラリです。商業バイヤーを600人以上の現代クリエイターのアーカイブに直接つなぎます。","Kintzing은 차세대 아티스트 에이전시이자 라이선스 라이브러리입니다. 상업 구매자를 600명이 넘는 현대 이미지 제작자의 아카이브에 직접 연결합니다.","Kintzing 是新一代艺术家代理机构与授权图库，直接连接商业买家与600多位当代影像创作者的档案。","Kintzing là đại lý nghệ sĩ và thư viện cấp phép thế hệ mới, kết nối người mua thương mại trực tiếp với kho lưu trữ của hơn 600 nhà sáng tạo hình ảnh đương đại.","Kintzing ist eine Künstleragentur und Lizenzbibliothek der nächsten Generation. Sie verbindet kommerzielle Käufer direkt mit den Archiven von mehr als 600 zeitgenössischen Bildschaffenden.","Kintzing es una agencia de artistas y biblioteca de licencias de nueva generación. Conecta directamente a compradores comerciales con los archivos de más de 600 creadores de imágenes contemporáneos."),
    "Commercial buyers.": T("商業バイヤー。","상업 구매자.","商业买家。","Người mua thương mại.","Kommerzielle Käufer.","Compradores comerciales."),
    "By linking buyers straight to artists' archives, it offers a library of cutting-edge contemporary work.": T("買い手をアーティストのアーカイブに直接つなぐことで、最先端の現代作品を揃えたライブラリを提供します。","구매자를 아티스트 아카이브에 직접 연결해 최신 현대 작품 라이브러리를 제공합니다.","通过将买家直接连接到艺术家的档案，它提供了前沿当代作品库。","Bằng cách kết nối người mua trực tiếp với kho lưu trữ của nghệ sĩ, nền tảng cung cấp thư viện tác phẩm đương đại tiên tiến.","Durch die direkte Verbindung von Käufern mit Künstlerarchiven bietet die Plattform eine Bibliothek mit zeitgenössischen Spitzenwerken.","Al conectar directamente a los compradores con los archivos de los artistas, ofrece una biblioteca de obras contemporáneas de vanguardia."),
    "Kintzing is one of the companies Visora works with in the licensing and distribution space.": T("Kintzingは、ライセンスおよび配信分野でVisoraが協力する企業の一つです。","Kintzing은 Visora가 라이선스 및 배포 분야에서 협력하는 기업 중 하나입니다.","Kintzing 是 Visora 在授权与分发领域合作的公司之一。","Kintzing là một trong những công ty Visora hợp tác trong lĩnh vực cấp phép và phân phối.","Kintzing gehört zu den Unternehmen, mit denen Visora im Bereich Lizenzierung und Vertrieb zusammenarbeitet.","Kintzing es una de las empresas con las que Visora trabaja en el ámbito de licencias y distribución."),
    "Upload once, distribute across global marketplaces": T("一度のアップロードで世界のマーケットプレイスへ配信","한 번 업로드해 전 세계 마켓플레이스에 배포","上传一次，分发至全球市场","Tải lên một lần, phân phối trên các thị trường toàn cầu","Einmal hochladen, auf globalen Marktplätzen vertreiben","Sube una vez y distribuye en mercados globales"),
    "Wirestock is a fast-growing distribution startup. Creators upload their photos once, and Wirestock automatically distributes and licenses them across multiple global marketplaces.": T("Wirestockは急成長中の配信スタートアップです。クリエイターが写真を一度アップロードすると、複数の世界的マーケットプレイスへ自動配信・ライセンスされます。","Wirestock은 빠르게 성장하는 배포 스타트업입니다. 창작자가 사진을 한 번 업로드하면 여러 글로벌 마켓플레이스에 자동으로 배포 및 라이선스됩니다.","Wirestock 是一家快速发展的分发初创公司。创作者只需上传一次照片，Wirestock 就会自动在多个全球市场分发并授权。","Wirestock là startup phân phối phát triển nhanh. Nhà sáng tạo chỉ cần tải ảnh lên một lần, Wirestock sẽ tự động phân phối và cấp phép trên nhiều thị trường toàn cầu.","Wirestock ist ein schnell wachsendes Vertriebs-Startup. Kreative laden ihre Fotos einmal hoch; Wirestock vertreibt und lizenziert sie automatisch auf mehreren globalen Marktplätzen.","Wirestock es una startup de distribución en rápido crecimiento. Los creadores suben sus fotos una vez y Wirestock las distribuye y licencia automáticamente en múltiples mercados globales."),
    "Creators and the marketplaces that license their work.": T("クリエイターと、その作品をライセンスするマーケットプレイス。","창작자와 그들의 작품을 라이선스하는 마켓플레이스.","创作者及授权其作品的市场平台。","Nhà sáng tạo và các thị trường cấp phép tác phẩm của họ.","Kreative und Marktplätze, die ihre Arbeit lizenzieren.","Creadores y mercados que licencian su trabajo."),
    "Its model removes the need for creators to manage each marketplace separately.": T("この仕組みにより、クリエイターが各マーケットプレイスを個別に管理する必要がなくなります。","이 모델은 창작자가 각 마켓플레이스를 개별적으로 관리할 필요를 없애줍니다.","这种模式免去了创作者分别管理每个市场平台的需要。","Mô hình này giúp nhà sáng tạo không cần quản lý từng thị trường riêng lẻ.","Das Modell erspart Kreativen die separate Verwaltung jedes einzelnen Marktplatzes.","Su modelo evita que los creadores tengan que gestionar cada mercado por separado."),
    "Wirestock is one of the companies Visora works with in the licensing and distribution space.": T("Wirestockは、ライセンスおよび配信分野でVisoraが協力する企業の一つです。","Wirestock은 Visora가 라이선스 및 배포 분야에서 협력하는 기업 중 하나입니다.","Wirestock 是 Visora 在授权与分发领域合作的公司之一。","Wirestock là một trong những công ty Visora hợp tác trong lĩnh vực cấp phép và phân phối.","Wirestock gehört zu den Unternehmen, mit denen Visora im Bereich Lizenzierung und Vertrieb zusammenarbeitet.","Wirestock es una de las empresas con las que Visora trabaja en el ámbito de licencias y distribución."),
    "Curated, AI-generated stock imagery": T("厳選されたAI生成ストック画像","큐레이션된 AI 생성 스톡 이미지","精选的 AI 生成图库图像","Hình ảnh stock do AI tạo được tuyển chọn","Kuratierte, KI-generierte Stockbilder","Imágenes de stock generadas por IA y seleccionadas"),
    "Lummi is an emerging visual platform specialising in curated, AI-generated stock imagery.": T("Lummiは、厳選されたAI生成ストック画像を専門とする新興ビジュアルプラットフォームです。","Lummi는 큐레이션된 AI 생성 스톡 이미지를 전문으로 하는 신흥 비주얼 플랫폼입니다.","Lummi 是一个新兴视觉平台，专注于精选的 AI 生成图库图像。","Lummi là nền tảng hình ảnh mới nổi chuyên về hình ảnh stock do AI tạo được tuyển chọn.","Lummi ist eine aufstrebende visuelle Plattform, die sich auf kuratierte, KI-generierte Stockbilder spezialisiert.","Lummi es una plataforma visual emergente especializada en imágenes de stock generadas por IA y seleccionadas."),
    "Marketing campaigns and UI/UX teams.": T("マーケティングキャンペーンとUI/UXチーム。","마케팅 캠페인 및 UI/UX 팀.","营销活动和 UI/UX 团队。","Các chiến dịch tiếp thị và nhóm UI/UX.","Marketingkampagnen und UI/UX-Teams.","Campañas de marketing y equipos de UI/UX."),
    "Its imagery is designed for modern marketing campaigns and for UI/UX teams.": T("画像は、現代のマーケティングキャンペーンやUI/UXチーム向けに設計されています。","이미지는 현대적인 마케팅 캠페인과 UI/UX 팀을 위해 제작되었습니다.","其图像专为现代营销活动和 UI/UX 团队设计。","Hình ảnh được thiết kế cho các chiến dịch tiếp thị hiện đại và nhóm UI/UX.","Die Bilder sind für moderne Marketingkampagnen und UI/UX-Teams konzipiert.","Sus imágenes están diseñadas para campañas de marketing modernas y equipos de UI/UX."),
    "Lummi is one of the companies Visora works with in the licensing and distribution space.": T("Lummiは、ライセンスおよび配信分野でVisoraが協力する企業の一つです。","Lummi는 Visora가 라이선스 및 배포 분야에서 협력하는 기업 중 하나입니다.","Lummi 是 Visora 在授权与分发领域合作的公司之一。","Lummi là một trong những công ty Visora hợp tác trong lĩnh vực cấp phép và phân phối.","Lummi gehört zu den Unternehmen, mit denen Visora im Bereich Lizenzierung und Vertrieb zusammenarbeitet.","Lummi es una de las empresas con las que Visora trabaja en el ámbito de licencias y distribución."),
    "Live-directed custom photo and video shoots": T("ライブ指示によるカスタム写真・動画撮影","실시간 디렉팅 맞춤 사진 및 영상 촬영","实时指导的定制照片和视频拍摄","Buổi chụp ảnh và quay video tùy chỉnh được chỉ đạo trực tiếp","Live gesteuerte individuelle Foto- und Videoshootings","Sesiones personalizadas de fotografía y vídeo dirigidas en directo"),
    "soona is a fast-scaling virtual content studio. Brands ship their products to soona and direct custom photo and video shoots live online.": T("soonaは急成長中のバーチャルコンテンツスタジオです。ブランドは商品をsoonaへ送り、オンラインでカスタム写真・動画撮影をリアルタイムに指示します。","soona는 빠르게 성장하는 가상 콘텐츠 스튜디오입니다. 브랜드는 제품을 soona로 보내고 온라인에서 맞춤 사진 및 영상 촬영을 실시간으로 지휘합니다.","soona 是一家快速扩张的虚拟内容工作室。品牌将产品寄给 soona，并在线实时指导定制照片和视频拍摄。","soona là studio nội dung trực tuyến phát triển nhanh. Thương hiệu gửi sản phẩm đến soona và trực tiếp chỉ đạo buổi chụp ảnh, quay video tùy chỉnh qua mạng.","soona ist ein schnell wachsendes virtuelles Content-Studio. Marken senden ihre Produkte an soona und steuern individuelle Foto- und Videoshootings live online.","soona es un estudio virtual de contenido en rápido crecimiento. Las marcas envían sus productos a soona y dirigen sesiones personalizadas de fotografía y vídeo en directo por internet."),
    "Brands, including e-commerce brands.": T("ECブランドを含むブランド企業。","전자상거래 브랜드를 포함한 브랜드.","品牌，包括电商品牌。","Các thương hiệu, bao gồm thương hiệu thương mại điện tử.","Marken, einschließlich E-Commerce-Marken.","Marcas, incluidas las de comercio electrónico."),
    "Fast turnaround times are central to how brands commission content through the platform.": T("短い納期は、ブランドがこのプラットフォームでコンテンツを依頼する際の重要な特徴です。","빠른 제작 기간은 브랜드가 이 플랫폼을 통해 콘텐츠를 의뢰하는 핵심 요소입니다.","快速交付是品牌通过该平台委托内容制作的核心特点。","Thời gian hoàn thành nhanh là yếu tố cốt lõi khi thương hiệu đặt nội dung qua nền tảng.","Kurze Bearbeitungszeiten sind ein zentrales Merkmal, wenn Marken über die Plattform Inhalte beauftragen.","Los plazos de entrega rápidos son fundamentales para que las marcas encarguen contenido a través de la plataforma."),
    "soona is one of the companies Visora works with in the shoot and studio space.": T("soonaは、撮影・スタジオ分野でVisoraが協力する企業の一つです。","soona는 Visora가 촬영 및 스튜디오 분야에서 협력하는 기업 중 하나입니다.","soona 是 Visora 在拍摄与工作室领域合作的公司之一。","soona là một trong những công ty Visora hợp tác trong lĩnh vực chụp ảnh và studio.","soona gehört zu den Unternehmen, mit denen Visora im Shooting- und Studio-Bereich zusammenarbeitet.","soona es una de las empresas con las que Visora trabaja en el ámbito de sesiones y estudios."),
    "AI-driven workflows for standardised shoots": T("標準化撮影のためのAIワークフロー","표준화된 촬영을 위한 AI 워크플로","用于标准化拍摄的 AI 工作流程","Quy trình AI cho các buổi chụp tiêu chuẩn hóa","KI-gestützte Workflows für standardisierte Shootings","Flujos de trabajo basados en IA para sesiones estandarizadas"),
    "Ocus is a European startup that uses AI-driven workflows to connect global enterprise brands with local photographers.": T("Ocusは、AIワークフローを使って世界的な企業ブランドと地域の写真家をつなぐ欧州のスタートアップです。","Ocus는 AI 기반 워크플로를 사용해 글로벌 기업 브랜드와 현지 사진작가를 연결하는 유럽 스타트업입니다.","Ocus 是一家欧洲初创公司，利用 AI 工作流程将全球企业品牌与当地摄影师连接起来。","Ocus là startup châu Âu sử dụng quy trình làm việc dựa trên AI để kết nối thương hiệu doanh nghiệp toàn cầu với nhiếp ảnh gia địa phương.","Ocus ist ein europäisches Startup, das mithilfe KI-gestützter Workflows globale Unternehmensmarken mit lokalen Fotografen verbindet.","Ocus es una startup europea que utiliza flujos de trabajo basados en IA para conectar marcas empresariales globales con fotógrafos locales."),
    "Global enterprise brands, including hospitality and food delivery companies.": T("ホスピタリティやフードデリバリー企業を含む世界的な大手ブランド。","호스피탈리티 및 음식 배달 기업을 포함한 글로벌 대기업 브랜드.","全球企业品牌，包括酒店餐饮和食品配送公司。","Các thương hiệu doanh nghiệp toàn cầu, bao gồm công ty khách sạn và giao đồ ăn.","Globale Unternehmensmarken, darunter Gastronomie- und Lieferdienste.","Marcas empresariales globales, incluidas empresas hoteleras y de reparto de comida."),
    "Its workflows are designed for standardised shoots that can be repeated across many locations.": T("ワークフローは、多数の場所で繰り返し実施できる標準化された撮影向けに設計されています。","워크플로는 여러 지역에서 반복할 수 있는 표준화된 촬영을 위해 설계되었습니다.","其工作流程专为可在多个地点重复进行的标准化拍摄而设计。","Quy trình được thiết kế cho các buổi chụp tiêu chuẩn hóa có thể lặp lại tại nhiều địa điểm.","Die Workflows sind für standardisierte Shootings konzipiert, die an vielen Standorten wiederholt werden können.","Sus flujos de trabajo están diseñados para sesiones estandarizadas que pueden repetirse en múltiples ubicaciones."),
    "Ocus is one of the companies Visora works with in the shoot and studio space.": T("Ocusは、撮影・スタジオ分野でVisoraが協力する企業の一つです。","Ocus는 Visora가 촬영 및 스튜디오 분야에서 협력하는 기업 중 하나입니다.","Ocus 是 Visora 在拍摄与工作室领域合作的公司之一。","Ocus là một trong những công ty Visora hợp tác trong lĩnh vực chụp ảnh và studio.","Ocus gehört zu den Unternehmen, mit denen Visora im Shooting- und Studio-Bereich zusammenarbeitet.","Ocus es una de las empresas con las que Visora trabaja en el ámbito de sesiones y estudios."),
    "On-the-spot commercial and consumer content": T("現場で撮影する商用・消費者向けコンテンツ","현장에서 촬영하는 상업 및 소비자 콘텐츠","现场拍摄的商业和消费者内容","Nội dung thương mại và tiêu dùng được ghi lại tại chỗ","Kommerzielle und private Inhalte direkt vor Ort","Contenido comercial y de consumo capturado en el momento"),
    "Smiler is a growing photography marketplace. It connects businesses, venues and experiences with local photographers.": T("Smilerは成長中の写真マーケットプレイスです。企業、会場、体験サービスと地域の写真家をつなぎます。","Smiler는 성장 중인 사진 마켓플레이스입니다. 기업, 장소 및 경험 서비스를 현지 사진작가와 연결합니다.","Smiler 是一个不断发展的摄影市场，将企业、场所和体验活动与当地摄影师连接起来。","Smiler là thị trường nhiếp ảnh đang phát triển, kết nối doanh nghiệp, địa điểm và trải nghiệm với nhiếp ảnh gia địa phương.","Smiler ist ein wachsender Fotografie-Marktplatz. Er verbindet Unternehmen, Veranstaltungsorte und Erlebnisse mit lokalen Fotografen.","Smiler es un mercado fotográfico en crecimiento que conecta empresas, lugares y experiencias con fotógrafos locales."),
    "Businesses, venues and experiences.": T("企業、会場、体験サービス。","기업, 장소 및 경험 서비스.","企业、场所和体验活动。","Doanh nghiệp, địa điểm và trải nghiệm.","Unternehmen, Veranstaltungsorte und Erlebnisse.","Empresas, lugares y experiencias."),
    "Photographers capture on-the-spot commercial and consumer content for the businesses they are matched with.": T("写真家は、マッチングされた企業向けに、その場で商用・消費者向けコンテンツを撮影します。","사진작가는 연결된 기업을 위해 현장에서 상업 및 소비자 콘텐츠를 촬영합니다.","摄影师为匹配到的企业现场拍摄商业和消费者内容。","Nhiếp ảnh gia ghi lại nội dung thương mại và tiêu dùng ngay tại chỗ cho các doanh nghiệp được kết nối.","Fotografen erstellen für die vermittelten Unternehmen kommerzielle und private Inhalte direkt vor Ort.","Los fotógrafos capturan contenido comercial y de consumo en el momento para las empresas con las que se les conecta."),
    "Smiler is one of the companies Visora works with in the shoot and studio space.": T("Smilerは、撮影・スタジオ分野でVisoraが協力する企業の一つです。","Smiler는 Visora가 촬영 및 스튜디오 분야에서 협력하는 기업 중 하나입니다.","Smiler 是 Visora 在拍摄与工作室领域合作的公司之一。","Smiler là một trong những công ty Visora hợp tác trong lĩnh vực chụp ảnh và studio.","Smiler gehört zu den Unternehmen, mit denen Visora im Shooting- und Studio-Bereich zusammenarbeitet.","Smiler es una de las empresas con las que Visora trabaja en el ámbito de sesiones y estudios."),
    "Looking for photography?": T("写真撮影をお探しですか？","사진 촬영을 찾고 계신가요?","正在寻找摄影服务？","Bạn đang tìm dịch vụ nhiếp ảnh?","Suchen Sie Fotografie?","¿Buscas servicios de fotografía?"),
    "Get in touch to talk about how Visora can support your catalogue or campaigns.": T("カタログやキャンペーンをVisoraがどのように支援できるか、ぜひお問い合わせください。","Visora가 카탈로그나 캠페인을 어떻게 지원할 수 있는지 문의해 주세요.","欢迎联系我们，讨论 Visora 如何支持您的图库或营销活动。","Hãy liên hệ để trao đổi về cách Visora có thể hỗ trợ danh mục hoặc chiến dịch của bạn.","Kontaktieren Sie uns, um zu besprechen, wie Visora Ihren Katalog oder Ihre Kampagnen unterstützen kann.","Ponte en contacto para hablar de cómo Visora puede apoyar tu catálogo o tus campañas."),

    "Agent verification request failed": T("エージェント確認リクエストに失敗しました","에이전트 확인 요청에 실패했습니다","代理验证请求失败","Yêu cầu xác minh đại diện không thành công","Die Agentenprüfungsanfrage ist fehlgeschlagen","La solicitud de verificación del agente ha fallado"),
    "Invalid agent response": T("エージェントから無効な応答が返されました","에이전트 응답이 유효하지 않습니다","代理返回了无效响应","Phản hồi đại diện không hợp lệ","Ungültige Agentenantwort","Respuesta del agente no válida"),
    "Invalid agent photo": T("エージェント写真が無効です","에이전트 사진이 유효하지 않습니다","代理照片无效","Ảnh đại diện không hợp lệ","Ungültiges Agentenfoto","Foto del agente no válida"),
    "Agent search failed.": T("エージェント検索に失敗しました。","에이전트 검색에 실패했습니다.","代理搜索失败。","Tìm kiếm đại diện không thành công.","Agentensuche fehlgeschlagen.","La búsqueda de agentes ha fallado."),
    "Cannot reach the authentication service. Start the backend and check the allowed frontend origin.": T("認証サービスに接続できません。バックエンドを起動し、許可されたフロントエンドのオリジンを確認してください。","인증 서비스에 연결할 수 없습니다. 백엔드를 시작하고 허용된 프런트엔드 출처를 확인하세요.","无法连接身份验证服务。请启动后端并检查允许的前端来源。","Không thể kết nối dịch vụ xác thực. Hãy khởi động backend và kiểm tra nguồn frontend được phép.","Der Authentifizierungsdienst ist nicht erreichbar. Starten Sie das Backend und prüfen Sie den zulässigen Frontend-Ursprung.","No se puede acceder al servicio de autenticación. Inicia el backend y comprueba el origen frontend permitido."),
    "Cloudflare human verification is unavailable.": T("Cloudflareの本人確認を利用できません。","Cloudflare 사람 확인을 사용할 수 없습니다.","Cloudflare 人工验证不可用。","Xác minh người dùng Cloudflare hiện không khả dụng.","Die Cloudflare-Menschprüfung ist nicht verfügbar.","La verificación humana de Cloudflare no está disponible."),
    "Human verification is unavailable.": T("本人確認を利用できません。","사람 확인을 사용할 수 없습니다.","人工验证不可用。","Xác minh người dùng hiện không khả dụng.","Die Menschprüfung ist nicht verfügbar.","La verificación humana no está disponible."),
    "My dashboard": T("マイダッシュボード","내 대시보드","我的控制面板","Bảng điều khiển của tôi","Mein Dashboard","Mi panel"),
    "Enter your email address above, then choose Forgot your password.": T("上にメールアドレスを入力し、「パスワードをお忘れですか？」を選択してください。","위에 이메일 주소를 입력한 다음 비밀번호를 잊으셨나요?를 선택하세요.","请先在上方输入电子邮箱，然后选择“忘记密码？”。","Nhập địa chỉ email ở trên, sau đó chọn Quên mật khẩu?","Geben Sie oben Ihre E-Mail-Adresse ein und wählen Sie dann „Passwort vergessen?“.","Introduce tu correo electrónico arriba y luego selecciona ¿Olvidaste tu contraseña?"),
    "This reset link is invalid or has expired. Request a new one from the sign-in page.": T("このリセットリンクは無効か、有効期限が切れています。ログインページから新しいリンクをリクエストしてください。","이 재설정 링크가 유효하지 않거나 만료되었습니다. 로그인 페이지에서 새 링크를 요청하세요.","此重置链接无效或已过期。请在登录页面重新申请。","Liên kết đặt lại này không hợp lệ hoặc đã hết hạn. Hãy yêu cầu liên kết mới từ trang đăng nhập.","Dieser Link zum Zurücksetzen ist ungültig oder abgelaufen. Fordern Sie auf der Anmeldeseite einen neuen an.","Este enlace de restablecimiento no es válido o ha caducado. Solicita uno nuevo desde la página de inicio de sesión."),
    "Size unavailable": T("サイズを取得できません","크기를 사용할 수 없음","尺寸不可用","Kích thước không khả dụng","Größe nicht verfügbar","Tamaño no disponible"),
    "Portfolio photograph": T("ポートフォリオ写真","포트폴리오 사진","作品集照片","Ảnh trong danh mục","Portfoliofoto","Fotografía del portafolio"),
    "Preview unavailable": T("プレビューを利用できません","미리보기를 사용할 수 없음","预览不可用","Bản xem trước không khả dụng","Vorschau nicht verfügbar","Vista previa no disponible"),
    "Untitled photograph": T("無題の写真","제목 없는 사진","无标题照片","Ảnh chưa có tiêu đề","Unbenanntes Foto","Fotografía sin título"),
    "Proof deleted by an administrator; the application record is retained.": T("管理者が証明書類を削除しました。申請記録は保持されます。","관리자가 증빙 자료를 삭제했으며 신청 기록은 유지됩니다.","管理员已删除证明材料；申请记录仍会保留。","Quản trị viên đã xóa bằng chứng; hồ sơ đơn đăng ký vẫn được giữ.","Ein Administrator hat den Nachweis gelöscht; der Antragsdatensatz bleibt erhalten.","Un administrador eliminó la prueba; el registro de la solicitud se conserva."),
    "Wallet address copied. Open your wallet, choose USDT on TRC20, paste it and send the partnership fee.": T("ウォレットアドレスをコピーしました。ウォレットを開き、TRC20のUSDTを選択して貼り付け、パートナーシップ料金を送金してください。","지갑 주소가 복사되었습니다. 지갑을 열고 TRC20 USDT를 선택한 뒤 붙여넣어 파트너십 비용을 보내세요.","钱包地址已复制。请打开钱包，选择 TRC20 网络上的 USDT，粘贴地址并支付合作伙伴费用。","Đã sao chép địa chỉ ví. Mở ví, chọn USDT trên TRC20, dán địa chỉ và gửi phí đối tác.","Wallet-Adresse kopiert. Öffnen Sie Ihr Wallet, wählen Sie USDT auf TRC20, fügen Sie die Adresse ein und senden Sie die Partnerschaftsgebühr.","Dirección de cartera copiada. Abre tu cartera, elige USDT en TRC20, pega la dirección y envía la cuota de colaboración."),
    "Agent creation could not be confirmed. Check accounts before retrying.": T("エージェント作成を確認できませんでした。再試行する前にアカウントを確認してください。","에이전트 생성을 확인할 수 없습니다. 다시 시도하기 전에 계정을 확인하세요.","无法确认代理创建结果。重试前请检查账户列表。","Không thể xác nhận việc tạo đại diện. Hãy kiểm tra tài khoản trước khi thử lại.","Die Agentenerstellung konnte nicht bestätigt werden. Prüfen Sie die Konten, bevor Sie es erneut versuchen.","No se pudo confirmar la creación del agente. Revisa las cuentas antes de volver a intentarlo."),
    "Some uploads could not be confirmed; check your portfolio.": T("一部のアップロードを確認できませんでした。ポートフォリオを確認してください。","일부 업로드를 확인할 수 없습니다. 포트폴리오를 확인하세요.","部分上传无法确认；请检查您的作品集。","Không thể xác nhận một số nội dung tải lên; hãy kiểm tra danh mục.","Einige Uploads konnten nicht bestätigt werden; prüfen Sie Ihr Portfolio.","No se pudieron confirmar algunas cargas; revisa tu portafolio."),
    "Back to website": T("ウェブサイトに戻る","웹사이트로 돌아가기","返回网站","Quay lại trang web","Zur Website","Volver al sitio web"),
    "Sign out": T("ログアウト","로그아웃","退出登录","Đăng xuất","Abmelden","Cerrar sesión"),
    "Your workspace": T("ワークスペース","내 작업 공간","您的工作空间","Không gian làm việc","Ihr Arbeitsbereich","Tu espacio de trabajo"),
    "Overview": T("概要","개요","概览","Tổng quan","Übersicht","Resumen"),
    "Account": T("アカウント","계정","账户","Tài khoản","Konto","Cuenta"),
    "Portfolio": T("ポートフォリオ","포트폴리오","作品集","Danh mục","Portfolio","Portafolio"),
    "Upload": T("アップロード","업로드","上传","Tải lên","Hochladen","Subir"),
    "Collections": T("コレクション","컬렉션","合集","Bộ sưu tập","Kollektionen","Colecciones"),
    "Submit work": T("作品を提出","작품 제출","提交作品","Gửi tác phẩm","Arbeit einreichen","Enviar trabajo"),
    "Submission history": T("提出履歴","제출 내역","投稿记录","Lịch sử gửi","Einreichungsverlauf","Historial de envíos"),
    "Wallet": T("ウォレット","지갑","钱包","Ví","Wallet","Cartera"),
    "Acquisitions": T("購入","인수","收购","Mua tác phẩm","Ankäufe","Adquisiciones"),
    "Publications": T("出版物","출판물","出版物","Ấn phẩm","Veröffentlichungen","Publicaciones"),
    "Partnership": T("パートナーシップ","파트너십","合作伙伴关系","Đối tác","Partnerschaft","Colaboración"),
    "Welcome back,": T("おかえりなさい、","다시 오셨군요,","欢迎回来，","Chào mừng trở lại,","Willkommen zurück,","Te damos la bienvenida,"),
    "Your photography workspace at a glance.": T("写真ワークスペースの概要。","사진 작업 공간을 한눈에 확인하세요.","快速查看您的摄影工作空间。","Tổng quan không gian làm việc nhiếp ảnh của bạn.","Ihr Fotografie-Arbeitsbereich auf einen Blick.","Tu espacio de fotografía de un vistazo."),
    "Add photographs": T("写真を追加","사진 추가","添加照片","Thêm ảnh","Fotos hinzufügen","Añadir fotografías"),
    "View portfolio": T("ポートフォリオを見る","포트폴리오 보기","查看作品集","Xem danh mục","Portfolio ansehen","Ver portafolio"),
    "Photographs": T("写真","사진","照片","Ảnh","Fotografien","Fotografías"),
    "Submissions": T("提出","제출","投稿","Bài gửi","Einreichungen","Envíos"),
    "Pending": T("保留中","대기 중","待处理","Đang chờ","Ausstehend","Pendiente"),
    "In review": T("審査中","검토 중","审核中","Đang xét duyệt","In Prüfung","En revisión"),
    "Accepted": T("承認済み","승인됨","已接受","Đã chấp nhận","Angenommen","Aceptado"),
    "Rejected": T("却下","거절됨","已拒绝","Bị từ chối","Abgelehnt","Rechazado"),
    "PARTNER PROGRESS": T("パートナーの進捗","파트너 진행 상황","合作伙伴进度","TIẾN ĐỘ ĐỐI TÁC","PARTNERFORTSCHRITT","PROGRESO DE COLABORACIÓN"),
    "NON-PARTNER PROGRESS": T("非パートナーの進捗","비파트너 진행 상황","非合作伙伴进度","TIẾN ĐỘ KHÔNG PHẢI ĐỐI TÁC","FORTSCHRITT OHNE PARTNERSCHAFT","PROGRESO SIN COLABORACIÓN"),
    "ACCOUNT DETAILS": T("アカウント詳細","계정 정보","账户详情","CHI TIẾT TÀI KHOẢN","KONTODETAILS","DATOS DE LA CUENTA"),
    "Account details": T("アカウント詳細","계정 정보","账户详情","Chi tiết tài khoản","Kontodetails","Datos de la cuenta"),
    "Save changes": T("変更を保存","변경 사항 저장","保存更改","Lưu thay đổi","Änderungen speichern","Guardar cambios"),
    "Save": T("保存","저장","保存","Lưu","Speichern","Guardar"),
    "Cancel": T("キャンセル","취소","取消","Hủy","Abbrechen","Cancelar"),
    "Refresh": T("更新","새로고침","刷新","Làm mới","Aktualisieren","Actualizar"),
    "AGENT WORKSPACE": T("エージェントワークスペース","에이전트 작업 공간","代理工作空间","KHÔNG GIAN ĐẠI DIỆN","AGENTEN-ARBEITSBEREICH","ESPACIO DEL AGENTE"),
    "Connect photographers with opportunities and follow your referral activity.": T("写真家を機会につなぎ、紹介活動を確認できます。","사진가에게 기회를 연결하고 추천 활동을 확인하세요.","为摄影师对接机会并跟踪您的推荐活动。","Kết nối nhiếp ảnh gia với cơ hội và theo dõi hoạt động giới thiệu.","Verbinden Sie Fotografen mit Möglichkeiten und verfolgen Sie Ihre Empfehlungen.","Conecta a fotógrafos con oportunidades y sigue tu actividad de referidos."),
    "Referrals": T("紹介","추천","推荐","Giới thiệu","Empfehlungen","Referencias"),
    "View referral activity": T("紹介活動を見る","추천 활동 보기","查看推荐活动","Xem hoạt động giới thiệu","Empfehlungsaktivität ansehen","Ver actividad de referencias"),
    "View your agent code": T("エージェントコードを見る","에이전트 코드 보기","查看代理代码","Xem mã đại diện","Agentencode ansehen","Ver tu código de agente"),
    "PLATFORM ADMINISTRATION": T("プラットフォーム管理","플랫폼 관리","平台管理","QUẢN TRỊ NỀN TẢNG","PLATTFORMVERWALTUNG","ADMINISTRACIÓN DE LA PLATAFORMA"),
    "Photographers and agents": T("写真家とエージェント","사진가 및 에이전트","摄影师和代理","Nhiếp ảnh gia và đại diện","Fotografen und Agenten","Fotógrafos y agentes"),
    "Submission review": T("提出物の審査","제출물 검토","投稿审核","Xét duyệt bài gửi","Einreichungsprüfung","Revisión de envíos"),
    "Partnership review": T("パートナーシップ審査","파트너십 검토","合作伙伴审核","Xét duyệt đối tác","Partnerschaftsprüfung","Revisión de colaboraciones"),
    "Withdrawals": T("出金","출금","提现","Rút tiền","Auszahlungen","Retiros"),
    "Partnership settings": T("パートナーシップ設定","파트너십 설정","合作伙伴设置","Cài đặt đối tác","Partnerschaftseinstellungen","Configuración de colaboración"),
    "Review submissions, manage acquisitions and oversee publications.": T("提出物を審査し、購入を管理し、出版物を監督します。","제출물을 검토하고 인수를 관리하며 출판물을 감독하세요.","审核投稿、管理收购并监督出版。","Xét duyệt bài gửi, quản lý việc mua tác phẩm và giám sát xuất bản.","Prüfen Sie Einreichungen, verwalten Sie Ankäufe und betreuen Sie Veröffentlichungen.","Revisa envíos, gestiona adquisiciones y supervisa publicaciones."),
    "Email address": T("メールアドレス","이메일 주소","电子邮箱","Địa chỉ email","E-Mail-Adresse","Correo electrónico"),
    "Password": T("パスワード","비밀번호","密码","Mật khẩu","Passwort","Contraseña"),
    "Forgot your password?": T("パスワードをお忘れですか？","비밀번호를 잊으셨나요?","忘记密码？","Quên mật khẩu?","Passwort vergessen?","¿Olvidaste tu contraseña?"),
    "Continue": T("続行","계속","继续","Tiếp tục","Weiter","Continuar"),
    "Full name": T("氏名","성명","全名","Họ và tên","Vollständiger Name","Nombre completo"),
    "Photographer / studio name": T("写真家 / スタジオ名","사진가 / 스튜디오 이름","摄影师 / 工作室名称","Tên nhiếp ảnh gia / studio","Fotografen- / Studioname","Nombre del fotógrafo / estudio"),
    "Photographer referral code": T("写真家紹介コード","사진가 추천 코드","摄影师推荐代码","Mã giới thiệu nhiếp ảnh gia","Fotografen-Empfehlungscode","Código de referencia del fotógrafo"),
    "Agent referral code": T("エージェント紹介コード","에이전트 추천 코드","代理推荐代码","Mã giới thiệu đại diện","Agenten-Empfehlungscode","Código de referencia del agente"),
    "Create your photographer account.": T("写真家アカウントを作成します。","사진가 계정을 만드세요.","创建您的摄影师账户。","Tạo tài khoản nhiếp ảnh gia của bạn.","Erstellen Sie Ihr Fotografenkonto.","Crea tu cuenta de fotógrafo."),
    "Agent accounts are created by Visora administrators.": T("エージェントアカウントはVisora管理者が作成します。","에이전트 계정은 Visora 관리자가 생성합니다.","代理账户由 Visora 管理员创建。","Tài khoản đại diện do quản trị viên Visora tạo.","Agentenkonten werden von Visora-Administratoren erstellt.","Las cuentas de agente las crean los administradores de Visora."),
    "Create account": T("アカウントを作成","계정 만들기","创建账户","Tạo tài khoản","Konto erstellen","Crear cuenta"),
    "ACCOUNT RECOVERY": T("アカウント復旧","계정 복구","账户恢复","KHÔI PHỤC TÀI KHOẢN","KONTO-WIEDERHERSTELLUNG","RECUPERACIÓN DE CUENTA"),
    "Reset password.": T("パスワードをリセット。","비밀번호 재설정.","重置密码。","Đặt lại mật khẩu.","Passwort zurücksetzen.","Restablecer contraseña."),
    "Choose a new password for your account.": T("アカウントの新しいパスワードを設定してください。","계정의 새 비밀번호를 선택하세요.","为您的账户设置新密码。","Chọn mật khẩu mới cho tài khoản của bạn.","Wählen Sie ein neues Passwort für Ihr Konto.","Elige una nueva contraseña para tu cuenta."),
    "New password": T("新しいパスワード","새 비밀번호","新密码","Mật khẩu mới","Neues Passwort","Nueva contraseña"),
    "Confirm new password": T("新しいパスワードを確認","새 비밀번호 확인","确认新密码","Xác nhận mật khẩu mới","Neues Passwort bestätigen","Confirmar nueva contraseña"),
    "Update password": T("パスワードを更新","비밀번호 업데이트","更新密码","Cập nhật mật khẩu","Passwort aktualisieren","Actualizar contraseña"),

    "Sign in | Visora": T("ログイン | Visora","로그인 | Visora","登录 | Visora","Đăng nhập | Visora","Anmelden | Visora","Iniciar sesión | Visora"),
    "Create an account | Visora": T("アカウント作成 | Visora","계정 만들기 | Visora","创建账户 | Visora","Tạo tài khoản | Visora","Konto erstellen | Visora","Crear cuenta | Visora"),
    "Reset password | Visora": T("パスワード再設定 | Visora","비밀번호 재설정 | Visora","重置密码 | Visora","Đặt lại mật khẩu | Visora","Passwort zurücksetzen | Visora","Restablecer contraseña | Visora"),
    "Photographer workspace | Visora": T("写真家ワークスペース | Visora","사진가 작업 공간 | Visora","摄影师工作空间 | Visora","Không gian nhiếp ảnh gia | Visora","Fotografen-Arbeitsbereich | Visora","Espacio del fotógrafo | Visora"),
    "Agent workspace | Visora": T("エージェントワークスペース | Visora","에이전트 작업 공간 | Visora","代理工作空间 | Visora","Không gian đại diện | Visora","Agenten-Arbeitsbereich | Visora","Espacio del agente | Visora"),
    "Administration | Visora": T("管理 | Visora","관리 | Visora","管理后台 | Visora","Quản trị | Visora","Verwaltung | Visora","Administración | Visora"),
    "Clients | Visora": T("クライアント | Visora","고객 | Visora","客户 | Visora","Khách hàng | Visora","Kunden | Visora","Clientes | Visora"),
    "OUR CLIENTS": T("クライアント","고객","我们的客户","KHÁCH HÀNG","UNSERE KUNDEN","NUESTROS CLIENTES"),
    "The companies": T("企業","기업","合作企业","Các công ty","Die Unternehmen","Las empresas"),
    "we work with.": T("私たちのパートナー。","함께하는 기업.","与我们合作的企业。","chúng tôi hợp tác.","mit denen wir arbeiten.","con las que trabajamos."),
    "Stills": T("Stills","Stills","Stills","Stills","Stills","Stills"),
    "Kintzing": T("Kintzing","Kintzing","Kintzing","Kintzing","Kintzing","Kintzing"),
    "Wirestock": T("Wirestock","Wirestock","Wirestock","Wirestock","Wirestock","Wirestock"),
    "Lummi": T("Lummi","Lummi","Lummi","Lummi","Lummi","Lummi"),
    "soona": T("soona","soona","soona","soona","soona","soona"),
    "Ocus": T("Ocus","Ocus","Ocus","Ocus","Ocus","Ocus"),
    "Smiler": T("Smiler","Smiler","Smiler","Smiler","Smiler","Smiler"),
    "clients": T("クライアント","고객","客户","khách hàng","Kunden","clientes"),
    "sectors": T("分野","분야","行业","lĩnh vực","Bereiche","sectores"),
    "countries and regions": T("国と地域","국가 및 지역","国家和地区","quốc gia và khu vực","Länder und Regionen","países y regiones"),
    "LICENSING & DISTRIBUTION PLATFORMS": T("ライセンス・配信プラットフォーム","라이선스 및 배포 플랫폼","授权与发行平台","NỀN TẢNG CẤP PHÉP & PHÂN PHỐI","LIZENZ- UND DISTRIBUTIONSPLATTFORMEN","PLATAFORMAS DE LICENCIAS Y DISTRIBUCIÓN"),
    "Where photography is licensed and distributed.": T("写真のライセンスと配信を行う場所。","사진 라이선스 및 배포가 이루어지는 곳.","摄影授权与发行的平台。","Nơi cấp phép và phân phối nhiếp ảnh.","Wo Fotografie lizenziert und vertrieben wird.","Donde se licencia y distribuye la fotografía."),
    "Where brands commission custom photography.": T("ブランドが撮影を依頼する場所。","브랜드가 맞춤 사진을 의뢰하는 곳.","品牌委托定制摄影的平台。","Nơi thương hiệu đặt chụp ảnh riêng.","Wo Marken individuelle Fotografie beauftragen.","Donde las marcas encargan fotografía personalizada."),
    "CASE STUDIES": T("事例紹介","사례 연구","案例研究","NGHIÊN CỨU ĐIỂN HÌNH","FALLSTUDIEN","CASOS DE ESTUDIO"),
    "Inside our client work.": T("クライアントとの取り組み。","고객 프로젝트 살펴보기.","深入了解我们的客户项目。","Khám phá các dự án khách hàng.","Einblick in unsere Kundenprojekte.","Conoce nuestro trabajo con clientes."),
    "Read the case study": T("事例を読む","사례 보기","阅读案例","Đọc nghiên cứu điển hình","Fallstudie lesen","Leer el caso de estudio"),
    "United States · Licensing platform": T("米国 · ライセンスプラットフォーム","미국 · 라이선스 플랫폼","美国 · 授权平台","Hoa Kỳ · Nền tảng cấp phép","USA · Lizenzplattform","Estados Unidos · Plataforma de licencias"),
    "United Kingdom · Artist agency and licensing library": T("英国 · アーティストエージェンシー・ライセンスライブラリ","영국 · 아티스트 에이전시 및 라이선스 라이브러리","英国 · 艺术家代理与授权图库","Vương quốc Anh · Đại lý nghệ sĩ và thư viện cấp phép","Vereinigtes Königreich · Künstleragentur und Lizenzbibliothek","Reino Unido · Agencia de artistas y biblioteca de licencias"),
    "United States · Distribution platform": T("米国 · 配信プラットフォーム","미국 · 배포 플랫폼","美国 · 分发平台","Hoa Kỳ · Nền tảng phân phối","USA · Vertriebsplattform","Estados Unidos · Plataforma de distribución"),
    "Global · Visual platform": T("グローバル · ビジュアルプラットフォーム","글로벌 · 비주얼 플랫폼","全球 · 视觉平台","Toàn cầu · Nền tảng hình ảnh","Global · Visuelle Plattform","Global · Plataforma visual"),
    "United States · Virtual content studio": T("米国 · バーチャルコンテンツスタジオ","미국 · 가상 콘텐츠 스튜디오","美国 · 虚拟内容工作室","Hoa Kỳ · Studio nội dung trực tuyến","USA · Virtuelles Content-Studio","Estados Unidos · Estudio de contenido virtual"),
    "France · Commissioned shoot platform": T("フランス · 撮影依頼プラットフォーム","프랑스 · 촬영 의뢰 플랫폼","法国 · 委托拍摄平台","Pháp · Nền tảng đặt chụp","Frankreich · Plattform für Auftragsfotografie","Francia · Plataforma de sesiones por encargo"),
    "Netherlands · Photography marketplace": T("オランダ · 写真マーケットプレイス","네덜란드 · 사진 마켓플레이스","荷兰 · 摄影市场","Hà Lan · Thị trường nhiếp ảnh","Niederlande · Fotografie-Marktplatz","Países Bajos · Mercado de fotografía"),
    "Show password": T("パスワードを表示","비밀번호 표시","显示密码","Hiện mật khẩu","Passwort anzeigen","Mostrar contraseña"),
    "Hide password": T("パスワードを隠す","비밀번호 숨기기","隐藏密码","Ẩn mật khẩu","Passwort verbergen","Ocultar contraseña"),
    "Loading human verification...": T("本人確認を読み込み中…","사람 확인을 불러오는 중…","正在加载人工验证…","Đang tải xác minh người dùng…","Menschliche Verifizierung wird geladen…","Cargando verificación humana…"),
    "Create account →": T("アカウントを作成 →","계정 만들기 →","创建账户 →","Tạo tài khoản →","Konto erstellen →","Crear cuenta →"),
    "Continue →": T("続行 →","계속 →","继续 →","Tiếp tục →","Weiter →","Continuar →"),
    "Both referral codes are optional. If provided, they will be verified against existing accounts. If you enter an agent code, that agent can see your display name and aggregate referral submission statistics.": T("紹介コードはどちらも任意です。入力された場合は既存アカウントと照合されます。エージェントコードを入力すると、そのエージェントは表示名と紹介投稿の集計統計を確認できます。","두 추천 코드는 모두 선택 사항이며 입력 시 기존 계정과 확인됩니다. 에이전트 코드를 입력하면 해당 에이전트가 표시 이름과 추천 제출 통계를 볼 수 있습니다.","两个推荐代码均为可选项。填写后将与现有账户核验。若填写代理代码，该代理可查看您的显示名称及汇总推荐投稿统计。","Cả hai mã giới thiệu đều không bắt buộc. Nếu nhập, mã sẽ được xác minh với tài khoản hiện có. Nếu nhập mã đại diện, người đó có thể xem tên hiển thị và thống kê tổng hợp bài gửi được giới thiệu.","Beide Empfehlungscodes sind optional und werden bei Angabe mit bestehenden Konten abgeglichen. Mit einem Agentencode kann der Agent Ihren Anzeigenamen und zusammengefasste Einreichungsstatistiken sehen.","Ambos códigos son opcionales y, si se facilitan, se verificarán con cuentas existentes. Si introduces un código de agente, podrá ver tu nombre visible y estadísticas agregadas de envíos referidos."),
    "Search agent number / agent code": T("代理人番号 / 代理人コードを検索","에이전트 번호 / 코드 검색","搜索代理编号 / 代理代码","Tìm số / mã đại diện","Agentennummer / Agentencode suchen","Buscar número / código de agente"),
    "Back to sign in": T("ログインに戻る","로그인으로 돌아가기","返回登录","Quay lại đăng nhập","Zur Anmeldung","Volver a iniciar sesión"),

    "Partner": T("パートナー","파트너","合作伙伴","Đối tác","Partner","Socio"),
    "PHOTOGRAPHER WORKSPACE": T("写真家ワークスペース","사진가 작업 공간","摄影师工作空间","KHÔNG GIAN NHIẾP ẢNH GIA","FOTOGRAFEN-ARBEITSBEREICH","ESPACIO DEL FOTÓGRAFO"),
    "Add photographs ↗": T("写真を追加 ↗","사진 추가 ↗","添加照片 ↗","Thêm ảnh ↗","Fotos hinzufügen ↗","Añadir fotografías ↗"),
    "Submit work ↗": T("作品を提出 ↗","작품 제출 ↗","提交作品 ↗","Gửi tác phẩm ↗","Arbeit einreichen ↗","Enviar trabajo ↗"),
    "View portfolio ↗": T("ポートフォリオを見る ↗","포트폴리오 보기 ↗","查看作品集 ↗","Xem danh mục ↗","Portfolio ansehen ↗","Ver portafolio ↗"),
    "Your weekly target": T("週間目標","주간 목표","每周目标","Mục tiêu hàng tuần","Ihr Wochenziel","Tu objetivo semanal"),
    "Approved photographs": T("承認済み写真","승인된 사진","已批准照片","Ảnh đã được phê duyệt","Genehmigte Fotos","Fotografías aprobadas"),
    "Only first-time approvals after partnership approval count. Pending or rejected photos do not count.": T("パートナー承認後に初めて承認された写真のみが対象です。保留中または却下された写真は含まれません。","파트너 승인 후 처음 승인된 사진만 집계됩니다. 대기 또는 거부된 사진은 포함되지 않습니다.","仅统计合作伙伴获批后首次通过审核的照片。待处理或被拒绝的照片不计入。","Chỉ tính ảnh được duyệt lần đầu sau khi tư cách đối tác được phê duyệt. Ảnh đang chờ hoặc bị từ chối không được tính.","Es zählen nur erstmalige Freigaben nach Genehmigung der Partnerschaft. Ausstehende oder abgelehnte Fotos zählen nicht.","Solo cuentan las primeras aprobaciones posteriores a la aprobación de la colaboración. Las fotos pendientes o rechazadas no cuentan."),
    "Your photo allowance": T("写真の提出枠","사진 제출 한도","照片额度","Hạn mức ảnh của bạn","Ihr Fotokontingent","Tu cupo de fotografías"),
    "Photos acquired through accepted offers": T("承諾されたオファーで購入された写真","수락된 제안으로 인수된 사진","通过已接受报价收购的照片","Ảnh được mua qua đề nghị đã chấp nhận","Über angenommene Angebote erworbene Fotos","Fotos adquiridas mediante ofertas aceptadas"),
    "Apply for partnership": T("パートナーシップを申請","파트너십 신청","申请合作伙伴资格","Đăng ký trở thành đối tác","Partnerschaft beantragen","Solicitar colaboración"),
    "Refresh statistics": T("統計を更新","통계 새로고침","刷新统计","Làm mới số liệu","Statistiken aktualisieren","Actualizar estadísticas"),
    "Make this workspace yours. Manage your profile and sign-in details here.": T("このワークスペースを自分仕様に。プロフィールとログイン情報を管理できます。","작업 공간을 나에게 맞게 설정하세요. 프로필과 로그인 정보를 관리할 수 있습니다.","自定义您的工作空间。在此管理个人资料和登录信息。","Tùy chỉnh không gian làm việc. Quản lý hồ sơ và thông tin đăng nhập tại đây.","Gestalten Sie Ihren Arbeitsbereich. Verwalten Sie hier Ihr Profil und Ihre Anmeldedaten.","Personaliza tu espacio. Gestiona aquí tu perfil y tus datos de acceso."),
    "Upload profile photo": T("プロフィール写真をアップロード","프로필 사진 업로드","上传头像","Tải ảnh hồ sơ lên","Profilfoto hochladen","Subir foto de perfil"),
    "Remove profile photo": T("プロフィール写真を削除","프로필 사진 삭제","删除头像","Xóa ảnh hồ sơ","Profilfoto entfernen","Eliminar foto de perfil"),
    "Save display name": T("表示名を保存","표시 이름 저장","保存显示名称","Lưu tên hiển thị","Anzeigenamen speichern","Guardar nombre visible"),
    "Public listing": T("公開リスト","공개 목록","公开展示","Danh sách công khai","Öffentliche Auflistung","Listado público"),
    "Save preference": T("設定を保存","환경설정 저장","保存偏好设置","Lưu tùy chọn","Einstellung speichern","Guardar preferencia"),
    "Change email": T("メールアドレスを変更","이메일 변경","更改邮箱","Đổi email","E-Mail ändern","Cambiar correo"),
    "Password & security": T("パスワードとセキュリティ","비밀번호 및 보안","密码与安全","Mật khẩu & bảo mật","Passwort & Sicherheit","Contraseña y seguridad"),
    "Change password": T("パスワードを変更","비밀번호 변경","更改密码","Đổi mật khẩu","Passwort ändern","Cambiar contraseña"),
    "YOUR PHOTOGRAPHY": T("あなたの写真","나의 사진","您的摄影作品","NHIẾP ẢNH CỦA BẠN","IHRE FOTOGRAFIE","TU FOTOGRAFÍA"),
    "My portfolio.": T("マイポートフォリオ。","내 포트폴리오.","我的作品集。","Danh mục của tôi.","Mein Portfolio.","Mi portafolio."),
    "Your private collection of uploaded photographs. Uploading work here does not automatically submit it for review.": T("アップロードした写真の非公開コレクションです。ここにアップロードしても審査には自動提出されません。","업로드한 사진의 비공개 컬렉션입니다. 여기에 업로드해도 자동으로 심사 제출되지 않습니다.","这是您上传照片的私人收藏。在此上传不会自动提交审核。","Bộ sưu tập ảnh riêng tư đã tải lên. Tải ảnh tại đây không tự động gửi để xét duyệt.","Ihre private Sammlung hochgeladener Fotos. Das Hochladen hier reicht sie nicht automatisch zur Prüfung ein.","Tu colección privada de fotografías subidas. Subir aquí no las envía automáticamente a revisión."),
    "PHOTOGRAPHS": T("写真","사진","照片","ẢNH","FOTOGRAFIEN","FOTOGRAFÍAS"),
    "THE START OF SOMETHING": T("新しい始まり","새로운 시작","一切的开始","KHỞI ĐẦU MỘT ĐIỀU MỚI","DER ANFANG VON ETWAS","EL COMIENZO DE ALGO"),
    "Add your work .": T("作品を追加。","작품 추가.","添加您的作品。","Thêm tác phẩm của bạn.","Fügen Sie Ihre Arbeit hinzu.","Añade tu trabajo."),
    "Choose up to 50 photographs. Uploading adds them to your private portfolio; it does not submit them for review.": T("最大50枚の写真を選択できます。アップロードすると非公開ポートフォリオに追加され、審査には提出されません。","최대 50장의 사진을 선택하세요. 업로드하면 비공개 포트폴리오에 추가되며 심사에 제출되지는 않습니다.","最多可选择50张照片。上传后会加入私人作品集，不会提交审核。","Chọn tối đa 50 ảnh. Tải lên sẽ thêm vào danh mục riêng, không gửi để xét duyệt.","Wählen Sie bis zu 50 Fotos. Der Upload fügt sie Ihrem privaten Portfolio hinzu und reicht sie nicht zur Prüfung ein.","Elige hasta 50 fotografías. Al subirlas se añaden a tu portafolio privado; no se envían a revisión."),
    "No photographs selected.": T("写真が選択されていません。","선택된 사진이 없습니다.","未选择照片。","Chưa chọn ảnh nào.","Keine Fotos ausgewählt.","No se han seleccionado fotografías."),
    "Shared title (optional)": T("共通タイトル（任意）","공통 제목(선택 사항)","统一标题（可选）","Tiêu đề chung (không bắt buộc)","Gemeinsamer Titel (optional)","Título compartido (opcional)"),
    "Description (optional)": T("説明（任意）","설명(선택 사항)","描述（可选）","Mô tả (không bắt buộc)","Beschreibung (optional)","Descripción (opcional)"),
    "Capture date (optional)": T("撮影日（任意）","촬영일(선택 사항)","拍摄日期（可选）","Ngày chụp (không bắt buộc)","Aufnahmedatum (optional)","Fecha de captura (opcional)"),
    "Location (optional)": T("場所（任意）","위치(선택 사항)","地点（可选）","Địa điểm (không bắt buộc)","Ort (optional)","Ubicación (opcional)"),
    "Keywords (optional, comma-separated)": T("キーワード（任意、カンマ区切り）","키워드(선택 사항, 쉼표로 구분)","关键词（可选，以逗号分隔）","Từ khóa (không bắt buộc, phân cách bằng dấu phẩy)","Stichwörter (optional, durch Kommas getrennt)","Palabras clave (opcional, separadas por comas)"),
    "Upload photographs": T("写真をアップロード","사진 업로드","上传照片","Tải ảnh lên","Fotos hochladen","Subir fotografías"),
    "CURATE YOUR WORK": T("作品を整理する","작품 정리","整理您的作品","SẮP XẾP TÁC PHẨM","ARBEIT KURATIEREN","ORGANIZA TU TRABAJO"),
    "Your collections .": T("あなたのコレクション。","나의 컬렉션.","您的合集。","Bộ sưu tập của bạn.","Ihre Kollektionen.","Tus colecciones."),
    "New collection": T("新しいコレクション","새 컬렉션","新建合集","Bộ sưu tập mới","Neue Kollektion","Nueva colección"),
    "Create collection": T("コレクションを作成","컬렉션 만들기","创建合集","Tạo bộ sưu tập","Kollektion erstellen","Crear colección"),
    "Submit work for review": T("作品を審査に提出","작품 심사 제출","提交作品审核","Gửi tác phẩm để xét duyệt","Arbeit zur Prüfung einreichen","Enviar trabajo para revisión"),
    "Submission title": T("提出タイトル","제출 제목","投稿标题","Tiêu đề bài gửi","Einreichungstitel","Título del envío"),
    "Cover note (optional)": T("補足メモ（任意）","추가 메모(선택 사항)","附言（可选）","Ghi chú (không bắt buộc)","Begleitnotiz (optional)","Nota de presentación (opcional)"),
    "Submit selected photographs": T("選択した写真を提出","선택한 사진 제출","提交所选照片","Gửi ảnh đã chọn","Ausgewählte Fotos einreichen","Enviar fotografías seleccionadas"),
    "Submit a collection": T("コレクションを提出","컬렉션 제출","提交合集","Gửi bộ sưu tập","Kollektion einreichen","Enviar una colección"),
    "Submit collection": T("コレクションを提出","컬렉션 제출","提交合集","Gửi bộ sưu tập","Kollektion einreichen","Enviar colección"),
    "YOUR REVIEW ACTIVITY": T("審査状況","검토 활동","审核动态","HOẠT ĐỘNG XÉT DUYỆT","IHRE PRÜFAKTIVITÄT","TU ACTIVIDAD DE REVISIÓN"),
    "Submission history .": T("提出履歴。","제출 내역.","投稿记录。","Lịch sử gửi.","Einreichungsverlauf.","Historial de envíos."),
    "Refresh submissions": T("提出状況を更新","제출 새로고침","刷新投稿","Làm mới bài gửi","Einreichungen aktualisieren","Actualizar envíos"),
    "Load more submissions": T("さらに提出を読み込む","제출 더 불러오기","加载更多投稿","Tải thêm bài gửi","Weitere Einreichungen laden","Cargar más envíos"),
    "YOUR FINANCES": T("財務","재정","财务","TÀI CHÍNH","IHRE FINANZEN","TUS FINANZAS"),
    "Your wallet .": T("あなたのウォレット。","내 지갑.","您的钱包。","Ví của bạn.","Ihre Wallet.","Tu cartera."),
    "Refresh balance ↻": T("残高を更新 ↻","잔액 새로고침 ↻","刷新余额 ↻","Làm mới số dư ↻","Guthaben aktualisieren ↻","Actualizar saldo ↻"),
    "Submit for verification": T("確認のため提出","확인을 위해 제출","提交验证","Gửi để xác minh","Zur Prüfung einreichen","Enviar para verificación"),
    "APPLICATION HISTORY": T("申請履歴","신청 내역","申请记录","LỊCH SỬ ĐĂNG KÝ","ANTRAGSVERLAUF","HISTORIAL DE SOLICITUDES"),
    "Track your application": T("申請状況を確認","신청 상태 추적","跟踪申请","Theo dõi đơn đăng ký","Antrag verfolgen","Seguimiento de tu solicitud"),
    "Referral activity": T("紹介活動","추천 활동","推荐活动","Hoạt động giới thiệu","Empfehlungsaktivität","Actividad de referencias"),
    "Counts show photographers registered with your agent code. Commissions are not enabled.": T("件数はあなたのエージェントコードで登録した写真家を示します。コミッション機能は有効ではありません。","집계는 에이전트 코드로 등록한 사진가 수를 나타냅니다. 수수료 기능은 활성화되어 있지 않습니다.","数量显示使用您的代理代码注册的摄影师人数。目前未启用佣金。","Số liệu thể hiện nhiếp ảnh gia đăng ký bằng mã đại diện của bạn. Hoa hồng chưa được kích hoạt.","Die Zahlen zeigen Fotografen, die mit Ihrem Agentencode registriert sind. Provisionen sind nicht aktiviert.","Las cifras muestran fotógrafos registrados con tu código de agente. Las comisiones no están habilitadas."),
    "Photographers referred": T("紹介した写真家","추천한 사진가","推荐的摄影师","Nhiếp ảnh gia được giới thiệu","Geworbene Fotografen","Fotógrafos referidos"),
    "Submitted work": T("提出された作品","제출한 작품","已提交作品","Tác phẩm đã gửi","Eingereichte Arbeiten","Trabajos enviados"),
    "Refresh referrals": T("紹介状況を更新","추천 새로고침","刷新推荐数据","Làm mới giới thiệu","Empfehlungen aktualisieren","Actualizar referencias"),
    "Review submissions ↗": T("提出物を審査 ↗","제출물 검토 ↗","审核投稿 ↗","Xét duyệt bài gửi ↗","Einreichungen prüfen ↗","Revisar envíos ↗"),
    "View accounts ↗": T("アカウントを見る ↗","계정 보기 ↗","查看账户 ↗","Xem tài khoản ↗","Konten ansehen ↗","Ver cuentas ↗"),
    "Manage withdrawals ↗": T("出金を管理 ↗","출금 관리 ↗","管理提现 ↗","Quản lý rút tiền ↗","Auszahlungen verwalten ↗","Gestionar retiros ↗"),
    "01 / YOUR ACCOUNT": T("01 / あなたのアカウント","01 / 내 계정","01 / 您的账户","01 / TÀI KHOẢN CỦA BẠN","01 / IHR KONTO","01 / TU CUENTA"),
    "Your administrator profile and workspace identity.": T("管理者プロフィールとワークスペース情報。","관리자 프로필 및 작업 공간 정보.","您的管理员资料和工作空间身份信息。","Hồ sơ quản trị viên và danh tính không gian làm việc.","Ihr Administratorprofil und Ihre Arbeitsbereichsidentität.","Tu perfil de administrador e identidad del espacio de trabajo."),
    "02 / PEOPLE": T("02 / メンバー","02 / 구성원","02 / 人员","02 / THÀNH VIÊN","02 / PERSONEN","02 / PERSONAS"),
    "Manage the people who make up your platform.": T("プラットフォームの利用者を管理します。","플랫폼 구성원을 관리하세요.","管理平台中的用户。","Quản lý những người sử dụng nền tảng.","Verwalten Sie die Personen Ihrer Plattform.","Gestiona a las personas de tu plataforma."),
    "AGENT MANAGEMENT": T("エージェント管理","에이전트 관리","代理管理","QUẢN LÝ ĐẠI DIỆN","AGENTENVERWALTUNG","GESTIÓN DE AGENTES"),
    "Create an agent account": T("エージェントアカウントを作成","에이전트 계정 만들기","创建代理账户","Tạo tài khoản đại diện","Agentenkonto erstellen","Crear cuenta de agente"),
    "Set a temporary password and share it securely with the agent. Ask them to change it after signing in.": T("一時パスワードを設定して安全に共有してください。ログイン後に変更するよう案内してください。","임시 비밀번호를 설정해 안전하게 전달하고 로그인 후 변경하도록 안내하세요.","设置临时密码并安全地分享给代理。请其登录后更改密码。","Đặt mật khẩu tạm thời và chia sẻ an toàn với đại diện. Yêu cầu họ đổi mật khẩu sau khi đăng nhập.","Legen Sie ein temporäres Passwort fest und teilen Sie es sicher mit dem Agenten. Er sollte es nach der Anmeldung ändern.","Establece una contraseña temporal y compártela de forma segura con el agente. Pídele que la cambie al iniciar sesión."),
    "Create agent": T("エージェントを作成","에이전트 생성","创建代理","Tạo đại diện","Agent erstellen","Crear agente"),
    "ACCOUNT DIRECTORY": T("アカウント一覧","계정 디렉터리","账户目录","DANH BẠ TÀI KHOẢN","KONTENVERZEICHNIS","DIRECTORIO DE CUENTAS"),
    "Platform accounts": T("プラットフォームアカウント","플랫폼 계정","平台账户","Tài khoản nền tảng","Plattformkonten","Cuentas de la plataforma"),
    "Review and manage photographer and agent accounts.": T("写真家とエージェントのアカウントを確認・管理します。","사진가 및 에이전트 계정을 검토하고 관리하세요.","审核并管理摄影师和代理账户。","Xem xét và quản lý tài khoản nhiếp ảnh gia và đại diện.","Prüfen und verwalten Sie Fotografen- und Agentenkonten.","Revisa y gestiona las cuentas de fotógrafos y agentes."),
    "03 / REVIEW": T("03 / 審査","03 / 검토","03 / 审核","03 / XÉT DUYỆT","03 / PRÜFUNG","03 / REVISIÓN"),
    "Review submissions .": T("提出物を審査。","제출물 검토.","审核投稿。","Xét duyệt bài gửi.","Einreichungen prüfen.","Revisar envíos."),
    "Consider the work shared by your photographers.": T("写真家が共有した作品を確認します。","사진가가 공유한 작품을 검토하세요.","审核摄影师分享的作品。","Xem xét tác phẩm do nhiếp ảnh gia chia sẻ.","Prüfen Sie die von Fotografen eingereichten Arbeiten.","Revisa el trabajo compartido por tus fotógrafos."),
    "SUBMISSION QUEUE": T("提出キュー","제출 대기열","投稿队列","HÀNG ĐỢI BÀI GỬI","EINREICHUNGSWARTESCHLANGE","COLA DE ENVÍOS"),
    "Work for review": T("審査対象の作品","검토할 작품","待审核作品","Tác phẩm cần xét duyệt","Zur Prüfung anstehende Arbeit","Trabajos por revisar"),
    "Accepted and rejected decisions are final.": T("承認または却下の決定は最終です。","승인 및 거부 결정은 최종입니다.","接受或拒绝的决定为最终决定。","Quyết định chấp nhận hoặc từ chối là quyết định cuối cùng.","Annahme- und Ablehnungsentscheidungen sind endgültig.","Las decisiones de aceptación y rechazo son definitivas."),
    "04 / ACQUISITIONS": T("04 / 購入","04 / 인수","04 / 收购","04 / MUA TÁC PHẨM","04 / ANKÄUFE","04 / ADQUISICIONES"),
    "Offers and agreements .": T("オファーと契約。","제안 및 계약.","报价与协议。","Đề nghị và thỏa thuận.","Angebote und Vereinbarungen.","Ofertas y acuerdos."),
    "Manage the agreements behind the work.": T("作品に関する契約を管理します。","작품 관련 계약을 관리하세요.","管理作品相关协议。","Quản lý các thỏa thuận liên quan đến tác phẩm.","Verwalten Sie die Vereinbarungen zu den Arbeiten.","Gestiona los acuerdos relacionados con el trabajo."),
    "Offer history": T("オファー履歴","제안 내역","报价记录","Lịch sử đề nghị","Angebotsverlauf","Historial de ofertas"),
    "05 / PUBLICATIONS": T("05 / 出版","05 / 출판","05 / 出版","05 / XUẤT BẢN","05 / VERÖFFENTLICHUNGEN","05 / PUBLICACIONES"),
    "Publication history .": T("出版履歴。","출판 내역.","出版记录。","Lịch sử xuất bản.","Veröffentlichungsverlauf.","Historial de publicaciones."),
    "See how photographs are presented to the world.": T("写真がどのように公開されるかを確認します。","사진이 세상에 어떻게 소개되는지 확인하세요.","查看照片如何呈现给公众。","Xem cách ảnh được giới thiệu đến công chúng.","Sehen Sie, wie Fotos der Öffentlichkeit präsentiert werden.","Mira cómo se presentan las fotografías al mundo."),
    "Published work": T("公開済み作品","게시된 작품","已发布作品","Tác phẩm đã xuất bản","Veröffentlichte Arbeiten","Trabajo publicado"),
    "06 / PARTNERSHIPS": T("06 / パートナーシップ","06 / 파트너십","06 / 合作伙伴","06 / ĐỐI TÁC","06 / PARTNERSCHAFTEN","06 / COLABORACIONES"),
    "Partnership review .": T("パートナーシップ審査。","파트너십 검토.","合作伙伴审核。","Xét duyệt đối tác.","Partnerschaftsprüfung.","Revisión de colaboraciones."),
    "Review applications and follow partner progress.": T("申請を審査し、パートナーの進捗を確認します。","신청서를 검토하고 파트너 진행 상황을 확인하세요.","审核申请并跟踪合作伙伴进度。","Xét duyệt đơn và theo dõi tiến độ đối tác.","Prüfen Sie Anträge und verfolgen Sie den Partnerfortschritt.","Revisa solicitudes y sigue el progreso de los colaboradores."),
    "Partnership applications": T("パートナーシップ申請","파트너십 신청서","合作伙伴申请","Đơn đăng ký đối tác","Partnerschaftsanträge","Solicitudes de colaboración"),
    "Verify the purchase independently before approval. Access to proof is recorded.": T("承認前に購入を独自に確認してください。証明情報へのアクセスは記録されます。","승인 전에 구매 사실을 독립적으로 확인하세요. 증빙 자료 접근은 기록됩니다.","批准前请独立核实购买情况。对证明材料的访问会被记录。","Tự xác minh giao dịch mua trước khi phê duyệt. Việc truy cập bằng chứng được ghi lại.","Prüfen Sie den Kauf vor der Genehmigung unabhängig. Der Zugriff auf Nachweise wird protokolliert.","Verifica la compra de forma independiente antes de aprobar. El acceso a las pruebas queda registrado."),
    "WEEKLY TARGETS": T("週間目標","주간 목표","每周目标","MỤC TIÊU HÀNG TUẦN","WOCHENZIELE","OBJETIVOS SEMANALES"),
    "Partner weekly progress": T("パートナーの週間進捗","파트너 주간 진행 상황","合作伙伴每周进度","Tiến độ hàng tuần của đối tác","Wöchentlicher Partnerfortschritt","Progreso semanal de colaboradores"),
    "07 / FINANCE": T("07 / 財務","07 / 재무","07 / 财务","07 / TÀI CHÍNH","07 / FINANZEN","07 / FINANZAS"),
    "Withdrawal management .": T("出金管理。","출금 관리.","提现管理。","Quản lý rút tiền.","Auszahlungsverwaltung.","Gestión de retiros."),
    "Manage fee settings and review withdrawal activity.": T("手数料設定と出金状況を管理します。","수수료 설정 및 출금 활동을 검토하세요.","管理费用设置并审核提现活动。","Quản lý cài đặt phí và xem xét hoạt động rút tiền.","Verwalten Sie Gebühreneinstellungen und prüfen Sie Auszahlungen.","Gestiona las tarifas y revisa la actividad de retiros."),
    "Fee recipient": T("手数料の受取人","수수료 수령인","费用接收方","Người nhận phí","Gebührenempfänger","Destinatario de la tarifa"),
    "Save fee recipient": T("手数料受取人を保存","수수료 수령인 저장","保存费用接收方","Lưu người nhận phí","Gebührenempfänger speichern","Guardar destinatario de tarifa"),
    "08 / SETTINGS": T("08 / 設定","08 / 설정","08 / 设置","08 / CÀI ĐẶT","08 / EINSTELLUNGEN","08 / CONFIGURACIÓN"),
    "Partnership settings .": T("パートナーシップ設定。","파트너십 설정.","合作伙伴设置。","Cài đặt đối tác.","Partnerschaftseinstellungen.","Configuración de colaboración."),
    "Manage the purchase destination and agreement documents.": T("購入先と契約書類を管理します。","구매 목적지와 계약 문서를 관리하세요.","管理购买目的地和协议文件。","Quản lý điểm đến thanh toán và tài liệu thỏa thuận.","Verwalten Sie Kaufziel und Vertragsdokumente.","Gestiona el destino de compra y los documentos de acuerdo."),
    "PURCHASE LINK": T("購入リンク","구매 링크","购买链接","LIÊN KẾT MUA HÀNG","KAUFLINK","ENLACE DE COMPRA"),
    "Purchase destination": T("購入先","구매 목적지","购买目的地","Điểm đến thanh toán","Kaufziel","Destino de compra"),
    "Save purchase link": T("購入リンクを保存","구매 링크 저장","保存购买链接","Lưu liên kết mua hàng","Kauflink speichern","Guardar enlace de compra"),
    "PAYMENT WALLET": T("決済ウォレット","결제 지갑","付款钱包","VÍ THANH TOÁN","ZAHLUNGS-WALLET","CARTERA DE PAGO"),
    "Partnership USDT (TRC20) wallet": T("パートナーシップ用USDT（TRC20）ウォレット","파트너십 USDT(TRC20) 지갑","合作伙伴 USDT（TRC20）钱包","Ví USDT (TRC20) đối tác","USDT-(TRC20)-Wallet für Partnerschaften","Cartera USDT (TRC20) para colaboraciones"),
    "USDT TRC20 wallet address": T("USDT TRC20ウォレットアドレス","USDT TRC20 지갑 주소","USDT TRC20 钱包地址","Địa chỉ ví USDT TRC20","USDT-TRC20-Walletadresse","Dirección de cartera USDT TRC20"),
    "Save payment details": T("支払い情報を保存","결제 정보 저장","保存付款详情","Lưu thông tin thanh toán","Zahlungsdaten speichern","Guardar datos de pago"),
    "AGREEMENTS": T("契約書","계약서","协议","THỎA THUẬN","VEREINBARUNGEN","ACUERDOS"),
    "Agreement documents": T("契約書類","계약 문서","协议文件","Tài liệu thỏa thuận","Vertragsdokumente","Documentos de acuerdo"),
    "Upload partnership agreement": T("パートナーシップ契約書をアップロード","파트너십 계약서 업로드","上传合作伙伴协议","Tải thỏa thuận đối tác lên","Partnerschaftsvereinbarung hochladen","Subir acuerdo de colaboración"),
    "Upload acquisition agreement": T("購入契約書をアップロード","인수 계약서 업로드","上传收购协议","Tải thỏa thuận mua tác phẩm lên","Ankaufsvereinbarung hochladen","Subir acuerdo de adquisición"),

    "Authentication request failed.": T("認証リクエストに失敗しました。","인증 요청에 실패했습니다.","身份验证请求失败。","Yêu cầu xác thực không thành công.","Authentifizierungsanfrage fehlgeschlagen.","La solicitud de autenticación ha fallado."),
    "Cannot reach the authentication service. Please try again later.": T("認証サービスに接続できません。後でもう一度お試しください。","인증 서비스에 연결할 수 없습니다. 나중에 다시 시도하세요.","无法连接身份验证服务。请稍后重试。","Không thể kết nối dịch vụ xác thực. Vui lòng thử lại sau.","Der Authentifizierungsdienst ist nicht erreichbar. Bitte versuchen Sie es später erneut.","No se puede acceder al servicio de autenticación. Inténtalo de nuevo más tarde."),
    "Cloudflare human verification could not be loaded.": T("Cloudflareの本人確認を読み込めませんでした。","Cloudflare 사람 확인을 불러오지 못했습니다.","无法加载 Cloudflare 人工验证。","Không thể tải xác minh người dùng Cloudflare.","Die Cloudflare-Menschprüfung konnte nicht geladen werden.","No se pudo cargar la verificación humana de Cloudflare."),
    "Human verification configuration could not be loaded.": T("本人確認の設定を読み込めませんでした。","사람 확인 설정을 불러오지 못했습니다.","无法加载人工验证配置。","Không thể tải cấu hình xác minh người dùng.","Die Konfiguration der Menschprüfung konnte nicht geladen werden.","No se pudo cargar la configuración de verificación humana."),
    "Human verification is not configured. Please contact Visora support.": T("本人確認が設定されていません。Visoraサポートにお問い合わせください。","사람 확인이 설정되지 않았습니다. Visora 지원팀에 문의하세요.","人工验证尚未配置。请联系 Visora 支持团队。","Xác minh người dùng chưa được cấu hình. Vui lòng liên hệ bộ phận hỗ trợ Visora.","Die Menschprüfung ist nicht konfiguriert. Bitte wenden Sie sich an den Visora-Support.","La verificación humana no está configurada. Contacta con el soporte de Visora."),
    "Human verification completed.": T("本人確認が完了しました。","사람 확인이 완료되었습니다.","人工验证已完成。","Đã hoàn tất xác minh người dùng.","Menschliche Verifizierung abgeschlossen.","Verificación humana completada."),
    "Verification expired. Please complete it again.": T("確認の有効期限が切れました。もう一度完了してください。","인증이 만료되었습니다. 다시 완료하세요.","验证已过期。请重新完成验证。","Xác minh đã hết hạn. Vui lòng thực hiện lại.","Die Verifizierung ist abgelaufen. Bitte führen Sie sie erneut durch.","La verificación ha caducado. Complétala de nuevo."),
    "Verification failed. Please try again.": T("確認に失敗しました。もう一度お試しください。","인증에 실패했습니다. 다시 시도하세요.","验证失败。请重试。","Xác minh không thành công. Vui lòng thử lại.","Verifizierung fehlgeschlagen. Bitte versuchen Sie es erneut.","La verificación ha fallado. Inténtalo de nuevo."),
    "Please complete human verification before registering.": T("登録する前に本人確認を完了してください。","가입하기 전에 사람 확인을 완료하세요.","注册前请完成人工验证。","Vui lòng hoàn tất xác minh người dùng trước khi đăng ký.","Bitte schließen Sie vor der Registrierung die Menschprüfung ab.","Completa la verificación humana antes de registrarte."),
    "Creating your account...": T("アカウントを作成しています…","계정을 만드는 중…","正在创建账户…","Đang tạo tài khoản…","Konto wird erstellt…","Creando tu cuenta…"),
    "Registration could not be completed.": T("登録を完了できませんでした。","가입을 완료할 수 없습니다.","无法完成注册。","Không thể hoàn tất đăng ký.","Die Registrierung konnte nicht abgeschlossen werden.","No se pudo completar el registro."),
    "Account created. You can now sign in.": T("アカウントが作成されました。ログインできます。","계정이 생성되었습니다. 이제 로그인할 수 있습니다.","账户已创建。您现在可以登录。","Tài khoản đã được tạo. Bạn có thể đăng nhập ngay.","Konto erstellt. Sie können sich jetzt anmelden.","Cuenta creada. Ya puedes iniciar sesión."),
    "Something went wrong. Please try again.": T("問題が発生しました。もう一度お試しください。","문제가 발생했습니다. 다시 시도하세요.","出了点问题。请重试。","Đã xảy ra lỗi. Vui lòng thử lại.","Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.","Algo salió mal. Inténtalo de nuevo."),
    "Sending reset link...": T("リセットリンクを送信しています…","재설정 링크를 보내는 중…","正在发送重置链接…","Đang gửi liên kết đặt lại…","Link zum Zurücksetzen wird gesendet…","Enviando enlace de restablecimiento…"),
    "The reset link could not be sent.": T("リセットリンクを送信できませんでした。","재설정 링크를 보낼 수 없습니다.","无法发送重置链接。","Không thể gửi liên kết đặt lại.","Der Link zum Zurücksetzen konnte nicht gesendet werden.","No se pudo enviar el enlace de restablecimiento."),
    "If an account exists for that email, a password reset link is on its way.": T("そのメールアドレスのアカウントが存在する場合、パスワードリセットリンクを送信しました。","해당 이메일 계정이 존재하면 비밀번호 재설정 링크가 전송됩니다.","如果该邮箱存在账户，密码重置链接即将发送。","Nếu tài khoản tồn tại với email đó, liên kết đặt lại mật khẩu đang được gửi.","Falls ein Konto für diese E-Mail existiert, ist ein Link zum Zurücksetzen unterwegs.","Si existe una cuenta con ese correo, se ha enviado un enlace para restablecer la contraseña."),
    "The passwords do not match.": T("パスワードが一致しません。","비밀번호가 일치하지 않습니다.","密码不匹配。","Mật khẩu không khớp.","Die Passwörter stimmen nicht überein.","Las contraseñas no coinciden."),
    "Updating your password...": T("パスワードを更新しています…","비밀번호를 업데이트하는 중…","正在更新密码…","Đang cập nhật mật khẩu…","Passwort wird aktualisiert…","Actualizando tu contraseña…"),
    "The password could not be updated.": T("パスワードを更新できませんでした。","비밀번호를 업데이트할 수 없습니다.","无法更新密码。","Không thể cập nhật mật khẩu.","Das Passwort konnte nicht aktualisiert werden.","No se pudo actualizar la contraseña."),
    "Password updated. Redirecting to sign in...": T("パスワードを更新しました。ログイン画面に移動します…","비밀번호가 업데이트되었습니다. 로그인 화면으로 이동합니다…","密码已更新。正在跳转至登录页面…","Đã cập nhật mật khẩu. Đang chuyển đến trang đăng nhập…","Passwort aktualisiert. Weiterleitung zur Anmeldung…","Contraseña actualizada. Redirigiendo al inicio de sesión…"),
    "Please complete human verification before signing in.": T("ログインする前に本人確認を完了してください。","로그인하기 전에 사람 확인을 완료하세요.","登录前请完成人工验证。","Vui lòng hoàn tất xác minh người dùng trước khi đăng nhập.","Bitte schließen Sie vor der Anmeldung die Menschprüfung ab.","Completa la verificación humana antes de iniciar sesión."),
    "Signing you in...": T("ログインしています…","로그인 중…","正在登录…","Đang đăng nhập…","Sie werden angemeldet…","Iniciando sesión…"),
    "Sign-in could not be completed.": T("ログインを完了できませんでした。","로그인을 완료할 수 없습니다.","无法完成登录。","Không thể hoàn tất đăng nhập.","Die Anmeldung konnte nicht abgeschlossen werden.","No se pudo completar el inicio de sesión."),
    "The server did not return an account profile.": T("サーバーからアカウントプロフィールが返されませんでした。","서버가 계정 프로필을 반환하지 않았습니다.","服务器未返回账户资料。","Máy chủ không trả về hồ sơ tài khoản.","Der Server hat kein Kontoprofil zurückgegeben.","El servidor no devolvió un perfil de cuenta."),
    "Signed in. Opening your workspace...": T("ログインしました。ワークスペースを開いています…","로그인되었습니다. 작업 공간을 여는 중…","登录成功。正在打开工作空间…","Đã đăng nhập. Đang mở không gian làm việc…","Angemeldet. Arbeitsbereich wird geöffnet…","Sesión iniciada. Abriendo tu espacio de trabajo…"),
    "Saving details...": T("詳細を保存しています…","정보를 저장하는 중…","正在保存详情…","Đang lưu chi tiết…","Details werden gespeichert…","Guardando detalles…"),
    "Details could not be saved.": T("詳細を保存できませんでした。","정보를 저장할 수 없습니다.","无法保存详情。","Không thể lưu chi tiết.","Details konnten nicht gespeichert werden.","No se pudieron guardar los detalles."),
    "Saving review...": T("審査結果を保存しています…","검토 결과를 저장하는 중…","正在保存审核结果…","Đang lưu kết quả xét duyệt…","Prüfergebnis wird gespeichert…","Guardando la revisión…"),
    "Review could not be saved.": T("審査結果を保存できませんでした。","검토 결과를 저장할 수 없습니다.","无法保存审核结果。","Không thể lưu kết quả xét duyệt.","Prüfergebnis konnte nicht gespeichert werden.","No se pudo guardar la revisión."),
    "Loading submissions...": T("提出物を読み込んでいます…","제출물을 불러오는 중…","正在加载投稿…","Đang tải bài gửi…","Einreichungen werden geladen…","Cargando envíos…"),
    "Submissions could not be loaded.": T("提出物を読み込めませんでした。","제출물을 불러올 수 없습니다.","无法加载投稿。","Không thể tải bài gửi.","Einreichungen konnten nicht geladen werden.","No se pudieron cargar los envíos."),
    "Loading wallet...": T("ウォレットを読み込んでいます…","지갑을 불러오는 중…","正在加载钱包…","Đang tải ví…","Wallet wird geladen…","Cargando cartera…"),
    "Wallet could not be loaded.": T("ウォレットを読み込めませんでした。","지갑을 불러올 수 없습니다.","无法加载钱包。","Không thể tải ví.","Wallet konnte nicht geladen werden.","No se pudo cargar la cartera."),
    "Withdrawal request submitted.": T("出金申請を送信しました。","출금 요청이 제출되었습니다.","提现申请已提交。","Đã gửi yêu cầu rút tiền.","Auszahlungsantrag eingereicht.","Solicitud de retiro enviada."),
    "Withdrawal could not be requested.": T("出金を申請できませんでした。","출금을 요청할 수 없습니다.","无法申请提现。","Không thể yêu cầu rút tiền.","Auszahlung konnte nicht beantragt werden.","No se pudo solicitar el retiro."),
    "Loading your photographs...": T("写真を読み込んでいます…","사진을 불러오는 중…","正在加载您的照片…","Đang tải ảnh của bạn…","Ihre Fotos werden geladen…","Cargando tus fotografías…"),
    "Your portfolio could not be loaded.": T("ポートフォリオを読み込めませんでした。","포트폴리오를 불러올 수 없습니다.","无法加载您的作品集。","Không thể tải danh mục của bạn.","Ihr Portfolio konnte nicht geladen werden.","No se pudo cargar tu portafolio."),
    "Your portfolio is empty. Your uploaded photographs will appear here.": T("ポートフォリオは空です。アップロードした写真がここに表示されます。","포트폴리오가 비어 있습니다. 업로드한 사진이 여기에 표시됩니다.","您的作品集为空。上传的照片将显示在这里。","Danh mục của bạn đang trống. Ảnh đã tải lên sẽ xuất hiện tại đây.","Ihr Portfolio ist leer. Hochgeladene Fotos erscheinen hier.","Tu portafolio está vacío. Las fotografías que subas aparecerán aquí."),
    "Creating collection...": T("コレクションを作成しています…","컬렉션을 만드는 중…","正在创建合集…","Đang tạo bộ sưu tập…","Kollektion wird erstellt…","Creando colección…"),
    "Collection created.": T("コレクションを作成しました。","컬렉션이 생성되었습니다.","合集已创建。","Đã tạo bộ sưu tập.","Kollektion erstellt.","Colección creada."),
    "Submitting photographs...": T("写真を提出しています…","사진을 제출하는 중…","正在提交照片…","Đang gửi ảnh…","Fotos werden eingereicht…","Enviando fotografías…"),
    "Photographs submitted for review.": T("写真を審査に提出しました。","사진이 심사를 위해 제출되었습니다.","照片已提交审核。","Đã gửi ảnh để xét duyệt.","Fotos zur Prüfung eingereicht.","Fotografías enviadas para revisión."),
    "Profile photo saved.": T("プロフィール写真を保存しました。","프로필 사진이 저장되었습니다.","头像已保存。","Đã lưu ảnh hồ sơ.","Profilfoto gespeichert.","Foto de perfil guardada."),
    "Profile photo removed.": T("プロフィール写真を削除しました。","프로필 사진이 삭제되었습니다.","头像已删除。","Đã xóa ảnh hồ sơ.","Profilfoto entfernt.","Foto de perfil eliminada."),

    "Edit photograph details": T("写真の詳細を編集","사진 세부정보 편집","编辑照片详情","Chỉnh sửa chi tiết ảnh","Fotodetails bearbeiten","Editar detalles de la fotografía"),
    "Capture date": T("撮影日","촬영일","拍摄日期","Ngày chụp","Aufnahmedatum","Fecha de captura"),
    "Keywords (comma-separated)": T("キーワード（カンマ区切り）","키워드(쉼표로 구분)","关键词（以逗号分隔）","Từ khóa (phân cách bằng dấu phẩy)","Stichwörter (durch Kommas getrennt)","Palabras clave (separadas por comas)"),
    "Save details": T("詳細を保存","세부정보 저장","保存详情","Lưu chi tiết","Details speichern","Guardar detalles"),
    "Enter up to 30 keywords, each 1 to 80 characters long.": T("キーワードは最大30個、各1〜80文字で入力してください。","키워드는 최대 30개이며 각각 1~80자여야 합니다.","最多输入30个关键词，每个关键词为1至80个字符。","Nhập tối đa 30 từ khóa, mỗi từ dài từ 1 đến 80 ký tự.","Geben Sie bis zu 30 Stichwörter mit jeweils 1 bis 80 Zeichen ein.","Introduce hasta 30 palabras clave, de 1 a 80 caracteres cada una."),
    "Delete photograph": T("写真を削除","사진 삭제","删除照片","Xóa ảnh","Foto löschen","Eliminar fotografía"),
    "Delete this photograph? Submitted photographs cannot be deleted.": T("この写真を削除しますか？提出済みの写真は削除できません。","이 사진을 삭제하시겠습니까? 제출된 사진은 삭제할 수 없습니다.","确定删除此照片吗？已提交审核的照片无法删除。","Xóa ảnh này? Ảnh đã gửi để xét duyệt không thể bị xóa.","Dieses Foto löschen? Eingereichte Fotos können nicht gelöscht werden.","¿Eliminar esta fotografía? Las fotografías enviadas no se pueden eliminar."),
    "Deleting photograph...": T("写真を削除しています…","사진을 삭제하는 중…","正在删除照片…","Đang xóa ảnh…","Foto wird gelöscht…","Eliminando fotografía…"),
    "The photograph could not be deleted.": T("写真を削除できませんでした。","사진을 삭제할 수 없습니다.","无法删除照片。","Không thể xóa ảnh.","Das Foto konnte nicht gelöscht werden.","No se pudo eliminar la fotografía."),
    "Select for individual submission": T("個別提出用に選択","개별 제출용 선택","选择单独投稿","Chọn để gửi riêng lẻ","Für Einzeleinreichung auswählen","Seleccionar para envío individual"),
    "Choose a collection": T("コレクションを選択","컬렉션 선택","选择合集","Chọn bộ sưu tập","Kollektion auswählen","Elegir una colección"),
    "You have not created any collections yet.": T("まだコレクションを作成していません。","아직 컬렉션을 만들지 않았습니다.","您尚未创建任何合集。","Bạn chưa tạo bộ sưu tập nào.","Sie haben noch keine Kollektionen erstellt.","Todavía no has creado ninguna colección."),
    "No description.": T("説明はありません。","설명이 없습니다.","暂无描述。","Không có mô tả.","Keine Beschreibung.","Sin descripción."),
    "Add a photograph": T("写真を追加","사진 추가","添加照片","Thêm ảnh","Foto hinzufügen","Añadir fotografía"),
    "Choose a photograph": T("写真を選択","사진 선택","选择照片","Chọn ảnh","Foto auswählen","Elegir una fotografía"),
    "Add photograph": T("写真を追加","사진 추가","添加照片","Thêm ảnh","Foto hinzufügen","Añadir fotografía"),
    "Upload a photograph before adding items.": T("項目を追加する前に写真をアップロードしてください。","항목을 추가하기 전에 사진을 업로드하세요.","添加项目之前，请先上传照片。","Tải ảnh lên trước khi thêm mục.","Laden Sie ein Foto hoch, bevor Sie Elemente hinzufügen.","Sube una fotografía antes de añadir elementos."),
    "Collections could not be loaded.": T("コレクションを読み込めませんでした。","컬렉션을 불러올 수 없습니다.","无法加载合集。","Không thể tải bộ sưu tập.","Kollektionen konnten nicht geladen werden.","No se pudieron cargar las colecciones."),
    "Submission history could not be loaded.": T("提出履歴を読み込めませんでした。","제출 내역을 불러올 수 없습니다.","无法加载投稿记录。","Không thể tải lịch sử gửi.","Der Einreichungsverlauf konnte nicht geladen werden.","No se pudo cargar el historial de envíos."),
    "You have not submitted any work yet.": T("まだ作品を提出していません。","아직 제출한 작품이 없습니다.","您尚未提交任何作品。","Bạn chưa gửi tác phẩm nào.","Sie haben noch keine Arbeiten eingereicht.","Todavía no has enviado ningún trabajo."),
    "Date unavailable": T("日付を取得できません","날짜를 사용할 수 없음","日期不可用","Ngày không khả dụng","Datum nicht verfügbar","Fecha no disponible"),
    "No submissions to review.": T("審査する提出物はありません。","검토할 제출물이 없습니다.","没有待审核的投稿。","Không có bài gửi cần xét duyệt.","Keine Einreichungen zur Prüfung.","No hay envíos para revisar."),
    "View submission": T("提出内容を見る","제출물 보기","查看投稿","Xem bài gửi","Einreichung ansehen","Ver envío"),
    "Loading submission...": T("提出内容を読み込んでいます…","제출물을 불러오는 중…","正在加载投稿…","Đang tải bài gửi…","Einreichung wird geladen…","Cargando envío…"),
    "Submission could not be loaded.": T("提出内容を読み込めませんでした。","제출물을 불러올 수 없습니다.","无法加载投稿。","Không thể tải bài gửi.","Die Einreichung konnte nicht geladen werden.","No se pudo cargar el envío."),
    "Loading preview...": T("プレビューを読み込んでいます…","미리보기를 불러오는 중…","正在加载预览…","Đang tải bản xem trước…","Vorschau wird geladen…","Cargando vista previa…"),
    "No photographs found in this submission.": T("この提出内容に写真が見つかりません。","이 제출물에서 사진을 찾을 수 없습니다.","此投稿中未找到照片。","Không tìm thấy ảnh trong bài gửi này.","In dieser Einreichung wurden keine Fotos gefunden.","No se encontraron fotografías en este envío."),
    "Review outcome": T("審査結果","검토 결과","审核结果","Kết quả xét duyệt","Prüfergebnis","Resultado de la revisión"),
    "Choose an outcome": T("結果を選択","결과 선택","选择结果","Chọn kết quả","Ergebnis auswählen","Elegir un resultado"),
    "Feedback visible to the photographer": T("写真家に表示されるフィードバック","사진가에게 표시되는 피드백","摄影师可见的反馈","Phản hồi hiển thị cho nhiếp ảnh gia","Für Fotografen sichtbares Feedback","Comentarios visibles para el fotógrafo"),
    "Feedback is required for rejection. Accepted and rejected decisions are final.": T("却下する場合はフィードバックが必要です。承認および却下の决定は最終です。","거부하려면 피드백이 필요합니다. 승인 및 거부 결정은 최종입니다.","拒绝时必须填写反馈。接受或拒绝的决定均为最终决定。","Cần có phản hồi khi từ chối. Quyết định chấp nhận hoặc từ chối là quyết định cuối cùng.","Bei Ablehnung ist Feedback erforderlich. Annahme- und Ablehnungsentscheidungen sind endgültig.","Se requieren comentarios para rechazar. Las decisiones de aceptación y rechazo son definitivas."),
    "Save review": T("審査結果を保存","검토 저장","保存审核结果","Lưu kết quả xét duyệt","Prüfung speichern","Guardar revisión"),
    "Feedback is required when rejecting a submission.": T("提出物を却下する場合はフィードバックが必要です。","제출물을 거부할 때는 피드백이 필요합니다.","拒绝投稿时必须填写反馈。","Cần có phản hồi khi từ chối bài gửi.","Bei Ablehnung einer Einreichung ist Feedback erforderlich.","Se requieren comentarios al rechazar un envío."),
    "This decision is final. Continue?": T("この決定は最終です。続行しますか？","이 결정은 최종입니다. 계속하시겠습니까?","此决定为最终决定。是否继续？","Quyết định này là cuối cùng. Tiếp tục?","Diese Entscheidung ist endgültig. Fortfahren?","Esta decisión es definitiva. ¿Continuar?"),
    "Create acquisition offer": T("購入オファーを作成","인수 제안 만들기","创建收购报价","Tạo đề nghị mua tác phẩm","Ankaufsangebot erstellen","Crear oferta de adquisición"),
    "Select between 1 and 100 photographs.": T("写真を1〜100枚選択してください。","사진을 1~100장 선택하세요.","请选择1至100张照片。","Chọn từ 1 đến 100 ảnh.","Wählen Sie zwischen 1 und 100 Fotos aus.","Selecciona entre 1 y 100 fotografías."),
    "Calculating offer...": T("オファーを計算しています…","제안을 계산하는 중…","正在计算报价…","Đang tính đề nghị…","Angebot wird berechnet…","Calculando oferta…"),
    "Offer amount could not be calculated.": T("オファー金額を計算できませんでした。","제안 금액을 계산할 수 없습니다.","无法计算报价金额。","Không thể tính số tiền đề nghị.","Der Angebotsbetrag konnte nicht berechnet werden.","No se pudo calcular el importe de la oferta."),
    "The server returned an invalid offer amount.": T("サーバーから無効なオファー金額が返されました。","서버가 잘못된 제안 금액을 반환했습니다.","服务器返回了无效的报价金额。","Máy chủ trả về số tiền đề nghị không hợp lệ.","Der Server hat einen ungültigen Angebotsbetrag zurückgegeben.","El servidor devolvió un importe de oferta no válido."),
    "Offer cancelled.": T("オファーをキャンセルしました。","제안이 취소되었습니다.","报价已取消。","Đã hủy đề nghị.","Angebot storniert.","Oferta cancelada."),
    "Sending offer...": T("オファーを送信しています…","제안을 보내는 중…","正在发送报价…","Đang gửi đề nghị…","Angebot wird gesendet…","Enviando oferta…"),
    "The offer could not be confirmed. Refresh offers before trying again.": T("オファーを確認できませんでした。再試行する前にオファーを更新してください。","제안을 확인할 수 없습니다. 다시 시도하기 전에 제안을 새로고침하세요.","无法确认报价。请先刷新报价列表再重试。","Không thể xác nhận đề nghị. Hãy làm mới danh sách trước khi thử lại.","Das Angebot konnte nicht bestätigt werden. Aktualisieren Sie die Angebote, bevor Sie es erneut versuchen.","No se pudo confirmar la oferta. Actualiza las ofertas antes de volver a intentarlo."),
    "Offer could not be sent. Check all fields.": T("オファーを送信できませんでした。すべての項目を確認してください。","제안을 보낼 수 없습니다. 모든 항목을 확인하세요.","无法发送报价。请检查所有字段。","Không thể gửi đề nghị. Kiểm tra tất cả các trường.","Das Angebot konnte nicht gesendet werden. Prüfen Sie alle Felder.","No se pudo enviar la oferta. Revisa todos los campos."),
    "Offer sent.": T("オファーを送信しました。","제안이 전송되었습니다.","报价已发送。","Đã gửi đề nghị.","Angebot gesendet.","Oferta enviada."),
    "Offer could not be sent.": T("オファーを送信できませんでした。","제안을 보낼 수 없습니다.","无法发送报价。","Không thể gửi đề nghị.","Das Angebot konnte nicht gesendet werden.","No se pudo enviar la oferta."),
    "No wallet account yet. Your balance will appear here when an account is created.": T("ウォレットアカウントはまだありません。アカウント作成後、残高がここに表示されます。","아직 지갑 계정이 없습니다. 계정이 생성되면 잔액이 여기에 표시됩니다.","目前尚无钱包账户。创建账户后，余额将在此显示。","Chưa có tài khoản ví. Số dư sẽ xuất hiện tại đây khi tài khoản được tạo.","Es gibt noch kein Wallet-Konto. Ihr Guthaben wird hier angezeigt, sobald ein Konto erstellt wurde.","Aún no hay cuenta de cartera. Tu saldo aparecerá aquí cuando se cree una cuenta."),
    "The server returned an invalid wallet response.": T("サーバーから無効なウォレット応答が返されました。","서버가 잘못된 지갑 응답을 반환했습니다.","服务器返回了无效的钱包响应。","Máy chủ trả về phản hồi ví không hợp lệ.","Der Server hat eine ungültige Wallet-Antwort zurückgegeben.","El servidor devolvió una respuesta de cartera no válida."),
    "Fee unavailable": T("手数料を利用できません","수수료 이용 불가","费用不可用","Phí không khả dụng","Gebühr nicht verfügbar","Tarifa no disponible"),
    "No fee required": T("手数料不要","수수료 없음","无需费用","Không cần phí","Keine Gebühr erforderlich","No se requiere tarifa"),
    "Wallet balances are not proof that a payout was sent.": T("ウォレット残高は支払いが送金された証明にはなりません。","지갑 잔액은 지급이 전송되었다는 증거가 아닙니다.","钱包余额并不能证明款项已支付。","Số dư ví không phải bằng chứng rằng khoản thanh toán đã được gửi.","Wallet-Guthaben beweist nicht, dass eine Auszahlung gesendet wurde.","Los saldos de la cartera no prueban que se haya enviado un pago."),
    "Not configured; contact Visora before paying.": T("未設定です。支払い前にVisoraへお問い合わせください。","설정되지 않았습니다. 결제 전에 Visora에 문의하세요.","尚未配置；付款前请联系 Visora。","Chưa được cấu hình; hãy liên hệ Visora trước khi thanh toán.","Nicht konfiguriert; kontaktieren Sie Visora vor der Zahlung.","No está configurado; contacta con Visora antes de pagar."),
    "No withdrawal requests yet.": T("出金申請はまだありません。","아직 출금 요청이 없습니다.","目前没有提现申请。","Chưa có yêu cầu rút tiền.","Noch keine Auszahlungsanträge.","Aún no hay solicitudes de retiro."),
    "Calculating the fee...": T("手数料を計算しています…","수수료를 계산하는 중…","正在计算费用…","Đang tính phí…","Gebühr wird berechnet…","Calculando la tarifa…"),
    "Enter an amount of at least $15,000 within the supported range.": T("対応範囲内で15,000米ドル以上の金額を入力してください。","지원 범위 내에서 최소 15,000달러 이상의 금액을 입력하세요.","请输入支持范围内至少15,000美元的金额。","Nhập số tiền tối thiểu 15.000 USD trong phạm vi hỗ trợ.","Geben Sie einen Betrag von mindestens 15.000 USD innerhalb des unterstützten Bereichs ein.","Introduce un importe de al menos 15.000 USD dentro del rango admitido."),
    "The withdrawal fee could not be calculated.": T("出金手数料を計算できませんでした。","출금 수수료를 계산할 수 없습니다.","无法计算提现费用。","Không thể tính phí rút tiền.","Die Auszahlungsgebühr konnte nicht berechnet werden.","No se pudo calcular la tarifa de retiro."),
    "The server returned an invalid fee quote.": T("サーバーから無効な手数料見積もりが返されました。","서버가 잘못된 수수료 견적을 반환했습니다.","服务器返回了无效的费用报价。","Máy chủ trả về báo giá phí không hợp lệ.","Der Server hat ein ungültiges Gebührenangebot zurückgegeben.","El servidor devolvió una cotización de tarifa no válida."),
    "The fee recipient is not configured. Contact Visora before requesting a withdrawal.": T("手数料受取人が設定されていません。出金を申請する前にVisoraへお問い合わせください。","수수료 수령인이 설정되지 않았습니다. 출금을 요청하기 전에 Visora에 문의하세요.","费用接收方尚未配置。申请提现前请联系 Visora。","Người nhận phí chưa được cấu hình. Hãy liên hệ Visora trước khi yêu cầu rút tiền.","Der Gebührenempfänger ist nicht konfiguriert. Kontaktieren Sie Visora, bevor Sie eine Auszahlung beantragen.","El destinatario de la tarifa no está configurado. Contacta con Visora antes de solicitar un retiro."),
    "No separate fee is required for this withdrawal. Submit the withdrawal request?": T("この出金に別途手数料は不要です。出金申請を送信しますか？","이번 출금에는 별도 수수료가 필요하지 않습니다. 출금 요청을 제출하시겠습니까?","此次提现无需另付费用。是否提交提现申请？","Không cần trả phí riêng cho lần rút này. Gửi yêu cầu rút tiền?","Für diese Auszahlung ist keine separate Gebühr erforderlich. Auszahlungsantrag senden?","No se requiere una tarifa aparte para este retiro. ¿Enviar la solicitud?"),
    "Withdrawal request cancelled.": T("出金申請をキャンセルしました。","출금 요청이 취소되었습니다.","提现申请已取消。","Đã hủy yêu cầu rút tiền.","Auszahlungsantrag storniert.","Solicitud de retiro cancelada."),
    "The request could not be confirmed. Refresh withdrawals before submitting again.": T("申請を確認できませんでした。再送信する前に出金一覧を更新してください。","요청을 확인할 수 없습니다. 다시 제출하기 전에 출금 목록을 새로고침하세요.","无法确认申请。请先刷新提现列表再重新提交。","Không thể xác nhận yêu cầu. Hãy làm mới danh sách rút tiền trước khi gửi lại.","Die Anfrage konnte nicht bestätigt werden. Aktualisieren Sie die Auszahlungen, bevor Sie erneut senden.","No se pudo confirmar la solicitud. Actualiza los retiros antes de volver a enviarla."),
    "Could not read the withdrawal response.": T("出金応答を読み取れませんでした。","출금 응답을 읽을 수 없습니다.","无法读取提现响应。","Không thể đọc phản hồi rút tiền.","Die Auszahlungsantwort konnte nicht gelesen werden.","No se pudo leer la respuesta del retiro."),
    "View photographs in this offer": T("このオファーの写真を見る","이 제안의 사진 보기","查看此报价中的照片","Xem ảnh trong đề nghị này","Fotos in diesem Angebot ansehen","Ver fotografías de esta oferta"),
    "Accept offer": T("オファーを承諾","제안 수락","接受报价","Chấp nhận đề nghị","Angebot annehmen","Aceptar oferta"),
    "Decline offer": T("オファーを辞退","제안 거절","拒绝报价","Từ chối đề nghị","Angebot ablehnen","Rechazar oferta"),
    "This offer has expired.": T("このオファーは期限切れです。","이 제안은 만료되었습니다.","此报价已过期。","Đề nghị này đã hết hạn.","Dieses Angebot ist abgelaufen.","Esta oferta ha caducado."),
    "Confirm that you agree to the terms before accepting.": T("承諾する前に条件に同意することを確認してください。","수락하기 전에 약관에 동의했는지 확인하세요.","接受前请确认您同意相关条款。","Xác nhận bạn đồng ý với các điều khoản trước khi chấp nhận.","Bestätigen Sie vor der Annahme, dass Sie den Bedingungen zustimmen.","Confirma que aceptas los términos antes de aceptar."),
    "Accept this agreement and credit the stated amount to your available wallet? This cannot be undone.": T("この契約を承諾し、記載金額を利用可能なウォレットに入金しますか？この操作は取り消せません。","이 계약을 수락하고 명시된 금액을 사용 가능한 지갑에 적립하시겠습니까? 이 작업은 취소할 수 없습니다.","接受此协议并将所述金额记入可用钱包？此操作无法撤销。","Chấp nhận thỏa thuận này và ghi có số tiền đã nêu vào ví khả dụng? Không thể hoàn tác.","Diese Vereinbarung annehmen und den angegebenen Betrag Ihrem verfügbaren Wallet gutschreiben? Dies kann nicht rückgängig gemacht werden.","¿Aceptar este acuerdo y abonar el importe indicado a tu cartera disponible? No se puede deshacer."),
    "Decline this offer?": T("このオファーを辞退しますか？","이 제안을 거절하시겠습니까?","确定拒绝此报价吗？","Từ chối đề nghị này?","Dieses Angebot ablehnen?","¿Rechazar esta oferta?"),
    "Saving your response...": T("回答を保存しています…","응답을 저장하는 중…","正在保存您的回复…","Đang lưu phản hồi của bạn…","Ihre Antwort wird gespeichert…","Guardando tu respuesta…"),
    "Response could not be saved.": T("回答を保存できませんでした。","응답을 저장할 수 없습니다.","无法保存回复。","Không thể lưu phản hồi.","Die Antwort konnte nicht gespeichert werden.","No se pudo guardar la respuesta."),
    "Cancel offer": T("オファーをキャンセル","제안 취소","取消报价","Hủy đề nghị","Angebot stornieren","Cancelar oferta"),
    "Cancel this pending offer?": T("この保留中のオファーをキャンセルしますか？","대기 중인 이 제안을 취소하시겠습니까?","确定取消此待处理报价吗？","Hủy đề nghị đang chờ này?","Dieses ausstehende Angebot stornieren?","¿Cancelar esta oferta pendiente?"),
    "Offer could not be cancelled.": T("オファーをキャンセルできませんでした。","제안을 취소할 수 없습니다.","无法取消报价。","Không thể hủy đề nghị.","Das Angebot konnte nicht storniert werden.","No se pudo cancelar la oferta."),
    "Publish this original publicly in the Visora gallery?": T("このオリジナル写真をVisoraギャラリーで公開しますか？","이 원본 사진을 Visora 갤러리에 공개하시겠습니까?","要在 Visora 画廊公开此原图吗？","Xuất bản ảnh gốc này công khai trong thư viện Visora?","Dieses Original öffentlich in der Visora-Galerie veröffentlichen?","¿Publicar este original públicamente en la galería de Visora?"),
    "Publication failed.": T("公開に失敗しました。","게시하지 못했습니다.","发布失败。","Xuất bản không thành công.","Veröffentlichung fehlgeschlagen.","La publicación ha fallado."),
    "Photograph published.": T("写真を公開しました。","사진이 게시되었습니다.","照片已发布。","Đã xuất bản ảnh.","Foto veröffentlicht.","Fotografía publicada."),
    "View published original": T("公開済みオリジナルを見る","게시된 원본 보기","查看已发布原图","Xem ảnh gốc đã xuất bản","Veröffentlichtes Original ansehen","Ver original publicado"),
    "Remove this original from the public gallery?": T("このオリジナル写真を公開ギャラリーから削除しますか？","이 원본 사진을 공개 갤러리에서 제거하시겠습니까?","要从公开画廊中移除此原图吗？","Xóa ảnh gốc này khỏi thư viện công khai?","Dieses Original aus der öffentlichen Galerie entfernen?","¿Quitar este original de la galería pública?"),
    "Could not unpublish.": T("公開を取り消せませんでした。","게시를 취소할 수 없습니다.","无法取消发布。","Không thể gỡ xuất bản.","Die Veröffentlichung konnte nicht zurückgenommen werden.","No se pudo retirar la publicación."),
    "No acquisition offers yet.": T("購入オファーはまだありません。","아직 인수 제안이 없습니다.","目前没有收购报价。","Chưa có đề nghị mua tác phẩm.","Noch keine Ankaufsangebote.","Aún no hay ofertas de adquisición."),
    "No publication history yet.": T("公開履歴はまだありません。","아직 게시 내역이 없습니다.","目前没有发布记录。","Chưa có lịch sử xuất bản.","Noch kein Veröffentlichungsverlauf.","Aún no hay historial de publicaciones."),
    "View proof": T("証明書類を見る","증빙 자료 보기","查看证明材料","Xem bằng chứng","Nachweis ansehen","Ver prueba"),
    "Loading proof...": T("証明書類を読み込んでいます…","증빙 자료를 불러오는 중…","正在加载证明材料…","Đang tải bằng chứng…","Nachweis wird geladen…","Cargando prueba…"),
    "Proof could not be loaded.": T("証明書類を読み込めませんでした。","증빙 자료를 불러올 수 없습니다.","无法加载证明材料。","Không thể tải bằng chứng.","Der Nachweis konnte nicht geladen werden.","No se pudo cargar la prueba."),
    "Submitted partnership card": T("提出されたパートナーシップカード","제출된 파트너십 카드","已提交的合作伙伴卡","Thẻ đối tác đã gửi","Eingereichte Partnerschaftskarte","Tarjeta de colaboración enviada"),
    "The server returned invalid proof.": T("サーバーから無効な証明情報が返されました。","서버가 잘못된 증빙 정보를 반환했습니다.","服务器返回了无效的证明材料。","Máy chủ trả về bằng chứng không hợp lệ.","Der Server hat einen ungültigen Nachweis zurückgegeben.","El servidor devolvió una prueba no válida."),
    "Hide proof": T("証明書類を非表示","증빙 자료 숨기기","隐藏证明材料","Ẩn bằng chứng","Nachweis ausblenden","Ocultar prueba"),
    "Reason (required for rejection)": T("理由（却下時は必須）","사유(거부 시 필수)","原因（拒绝时必填）","Lý do (bắt buộc khi từ chối)","Grund (bei Ablehnung erforderlich)","Motivo (obligatorio para rechazar)"),
    "Partnership review reason": T("パートナーシップ審査の理由","파트너십 검토 사유","合作伙伴审核原因","Lý do xét duyệt đối tác","Grund der Partnerschaftsprüfung","Motivo de revisión de colaboración"),
    "Approve partnership": T("パートナーシップを承認","파트너십 승인","批准合作伙伴资格","Phê duyệt đối tác","Partnerschaft genehmigen","Aprobar colaboración"),
    "Reject application": T("申請を却下","신청 거부","拒绝申请","Từ chối đơn đăng ký","Antrag ablehnen","Rechazar solicitud"),
    "Enter a reason for rejection.": T("却下理由を入力してください。","거부 사유를 입력하세요.","请输入拒绝原因。","Nhập lý do từ chối.","Geben Sie einen Ablehnungsgrund ein.","Introduce un motivo de rechazo."),
    "Confirm that you independently verified the card purchase. Approval issues a partnership ID.": T("カード購入を独自に確認したことを確認してください。承認するとパートナーシップIDが発行されます。","카드 구매를 직접 확인했는지 확인하세요. 승인하면 파트너십 ID가 발급됩니다.","请确认您已独立核实卡片购买。批准后将签发合作伙伴 ID。","Xác nhận bạn đã tự xác minh việc mua thẻ. Phê duyệt sẽ cấp ID đối tác.","Bestätigen Sie, dass Sie den Kartenkauf unabhängig geprüft haben. Die Genehmigung stellt eine Partnerschafts-ID aus.","Confirma que verificaste de forma independiente la compra de la tarjeta. La aprobación emite un ID de colaboración."),
    "Saving decision...": T("決定を保存しています…","결정을 저장하는 중…","正在保存决定…","Đang lưu quyết định…","Entscheidung wird gespeichert…","Guardando la decisión…"),
    "Decision could not be saved.": T("決定を保存できませんでした。","결정을 저장할 수 없습니다.","无法保存决定。","Không thể lưu quyết định.","Die Entscheidung konnte nicht gespeichert werden.","No se pudo guardar la decisión."),
    "Reason for deleting proof": T("証明書類を削除する理由","증빙 자료 삭제 사유","删除证明材料的原因","Lý do xóa bằng chứng","Grund für das Löschen des Nachweises","Motivo para eliminar la prueba"),
    "Proof deletion reason": T("証明書類の削除理由","증빙 자료 삭제 사유","证明材料删除原因","Lý do xóa bằng chứng","Löschgrund für den Nachweis","Motivo de eliminación de la prueba"),
    "Delete proof": T("証明書類を削除","증빙 자료 삭제","删除证明材料","Xóa bằng chứng","Nachweis löschen","Eliminar prueba"),
    "Enter a reason for deleting the proof.": T("証明書類を削除する理由を入力してください。","증빙 자료를 삭제할 이유를 입력하세요.","请输入删除证明材料的原因。","Nhập lý do xóa bằng chứng.","Geben Sie einen Grund für das Löschen des Nachweises ein.","Introduce un motivo para eliminar la prueba."),
    "Remove the card proof from the active application? Backups may retain copies. The application and audit record will remain.": T("有効な申請からカード証明を削除しますか？バックアップにコピーが残る場合があります。申請と監査記録は保持されます。","현재 신청서에서 카드 증빙을 제거하시겠습니까? 백업에는 사본이 남을 수 있습니다. 신청 및 감사 기록은 유지됩니다.","要从当前申请中移除卡片证明吗？备份可能保留副本。申请和审计记录仍会保留。","Xóa bằng chứng thẻ khỏi đơn đang hoạt động? Bản sao có thể còn trong bản sao lưu. Đơn và hồ sơ kiểm toán vẫn được giữ.","Den Kartennachweis aus dem aktiven Antrag entfernen? Sicherungen können Kopien enthalten. Antrag und Prüfprotokoll bleiben erhalten.","¿Quitar la prueba de tarjeta de la solicitud activa? Las copias de seguridad pueden conservar copias. La solicitud y el registro de auditoría permanecerán."),
    "Deleting proof...": T("証明書類を削除しています…","증빙 자료를 삭제하는 중…","正在删除证明材料…","Đang xóa bằng chứng…","Nachweis wird gelöscht…","Eliminando prueba…"),
    "Proof could not be deleted.": T("証明書類を削除できませんでした。","증빙 자료를 삭제할 수 없습니다.","无法删除证明材料。","Không thể xóa bằng chứng.","Der Nachweis konnte nicht gelöscht werden.","No se pudo eliminar la prueba."),
    "No partnership applications yet.": T("パートナーシップ申請はまだありません。","아직 파트너십 신청이 없습니다.","目前没有合作伙伴申请。","Chưa có đơn đăng ký đối tác.","Noch keine Partnerschaftsanträge.","Aún no hay solicitudes de colaboración."),
    "No approved partners yet.": T("承認済みパートナーはまだいません。","아직 승인된 파트너가 없습니다.","目前还没有已批准的合作伙伴。","Chưa có đối tác nào được phê duyệt.","Noch keine genehmigten Partner.","Aún no hay colaboradores aprobados."),
    "Weekly period unavailable.": T("週間期間を取得できません。","주간 기간을 사용할 수 없습니다.","每周周期不可用。","Khoảng thời gian hàng tuần không khả dụng.","Wochenzeitraum nicht verfügbar.","El período semanal no está disponible."),
    "Purchase link could not be loaded.": T("購入リンクを読み込めませんでした。","구매 링크를 불러올 수 없습니다.","无法加载购买链接。","Không thể tải liên kết mua hàng.","Der Kauflink konnte nicht geladen werden.","No se pudo cargar el enlace de compra."),
    "The purchase link is not configured yet.": T("購入リンクはまだ設定されていません。","구매 링크가 아직 설정되지 않았습니다.","尚未配置购买链接。","Liên kết mua hàng chưa được cấu hình.","Der Kauflink ist noch nicht konfiguriert.","El enlace de compra aún no está configurado."),
    "The purchase link is invalid.": T("購入リンクが無効です。","구매 링크가 유효하지 않습니다.","购买链接无效。","Liên kết mua hàng không hợp lệ.","Der Kauflink ist ungültig.","El enlace de compra no es válido."),
    "Preparing your payment...": T("お支払いを準備しています…","결제를 준비하는 중…","正在准备付款…","Đang chuẩn bị thanh toán…","Ihre Zahlung wird vorbereitet…","Preparando tu pago…"),
    "USDT payment is not available yet.": T("USDT決済はまだ利用できません。","USDT 결제는 아직 사용할 수 없습니다.","USDT 付款暂不可用。","Thanh toán USDT hiện chưa khả dụng.","USDT-Zahlung ist noch nicht verfügbar.","El pago con USDT aún no está disponible."),
    "Opening your wallet. Send USDT on the TRC20 network only.": T("ウォレットを開いています。TRC20ネットワークでのみUSDTを送金してください。","지갑을 여는 중입니다. TRC20 네트워크에서만 USDT를 보내세요.","正在打开钱包。仅通过 TRC20 网络发送 USDT。","Đang mở ví. Chỉ gửi USDT trên mạng TRC20.","Wallet wird geöffnet. Senden Sie USDT ausschließlich über das TRC20-Netzwerk.","Abriendo tu cartera. Envía USDT únicamente por la red TRC20."),
    "The payment could not be started.": T("支払いを開始できませんでした。","결제를 시작할 수 없습니다.","无法启动付款。","Không thể bắt đầu thanh toán.","Die Zahlung konnte nicht gestartet werden.","No se pudo iniciar el pago."),
    "Preparing download...": T("ダウンロードを準備しています…","다운로드를 준비하는 중…","正在准备下载…","Đang chuẩn bị tải xuống…","Download wird vorbereitet…","Preparando la descarga…"),
    "Agreement could not be downloaded.": T("契約書をダウンロードできませんでした。","계약서를 다운로드할 수 없습니다.","无法下载协议。","Không thể tải thỏa thuận.","Die Vereinbarung konnte nicht heruntergeladen werden.","No se pudo descargar el acuerdo."),
    "Download started.": T("ダウンロードを開始しました。","다운로드가 시작되었습니다.","下载已开始。","Đã bắt đầu tải xuống.","Download gestartet.","Descarga iniciada."),
    "Agreement PDFs must be 2 MB or smaller.": T("契約書PDFは2MB以下である必要があります。","계약서 PDF는 2MB 이하여야 합니다.","协议 PDF 必须不超过 2 MB。","Tệp PDF thỏa thuận phải có dung lượng không quá 2 MB.","Vereinbarungs-PDFs dürfen höchstens 2 MB groß sein.","Los PDF de acuerdos deben tener un tamaño máximo de 2 MB."),
    "Uploading agreement...": T("契約書をアップロードしています…","계약서를 업로드하는 중…","正在上传协议…","Đang tải thỏa thuận lên…","Vereinbarung wird hochgeladen…","Subiendo el acuerdo…"),
    "Agreement could not be uploaded.": T("契約書をアップロードできませんでした。","계약서를 업로드할 수 없습니다.","无法上传协议。","Không thể tải thỏa thuận lên.","Die Vereinbarung konnte nicht hochgeladen werden.","No se pudo subir el acuerdo."),
    "Agreement uploaded.": T("契約書をアップロードしました。","계약서가 업로드되었습니다.","协议已上传。","Đã tải thỏa thuận lên.","Vereinbarung hochgeladen.","Acuerdo subido."),
    "Provide either a card code or a card image.": T("カードコードまたはカード画像のいずれかを入力してください。","카드 코드 또는 카드 이미지 중 하나를 제공하세요.","请提供卡片代码或卡片图片。","Cung cấp mã thẻ hoặc hình ảnh thẻ.","Geben Sie entweder einen Kartencode oder ein Kartenbild an.","Proporciona un código de tarjeta o una imagen de la tarjeta."),
    "Card images must be 2 MB or smaller.": T("カード画像は2MB以下である必要があります。","카드 이미지는 2MB 이하여야 합니다.","卡片图片必须不超过 2 MB。","Hình ảnh thẻ phải có dung lượng không quá 2 MB.","Kartenbilder dürfen höchstens 2 MB groß sein.","Las imágenes de tarjetas deben tener un tamaño máximo de 2 MB."),
    "Application could not be submitted.": T("申請を送信できませんでした。","신청서를 제출할 수 없습니다.","无法提交申请。","Không thể gửi đơn đăng ký.","Der Antrag konnte nicht eingereicht werden.","No se pudo enviar la solicitud."),
    "Application submitted for review.": T("申請を審査に提出しました。","신청서가 검토를 위해 제출되었습니다.","申请已提交审核。","Đã gửi đơn đăng ký để xét duyệt.","Antrag zur Prüfung eingereicht.","Solicitud enviada para revisión."),
    "Loading photo allowance...": T("写真の提出枠を読み込んでいます…","사진 제출 한도를 불러오는 중…","正在加载照片额度…","Đang tải hạn mức ảnh…","Fotokontingent wird geladen…","Cargando cupo de fotografías…"),
    "Photo allowance could not be loaded.": T("写真の提出枠を読み込めませんでした。","사진 제출 한도를 불러올 수 없습니다.","无法加载照片额度。","Không thể tải hạn mức ảnh.","Das Fotokontingent konnte nicht geladen werden.","No se pudo cargar el cupo de fotografías."),
    "You have reached the limit. Become an approved partner to submit more photos or accept further offers.": T("上限に達しました。承認済みパートナーになると、さらに写真を提出したりオファーを承諾したりできます。","한도에 도달했습니다. 승인된 파트너가 되면 사진을 더 제출하거나 추가 제안을 수락할 수 있습니다.","您已达到上限。成为获批合作伙伴后，可提交更多照片或接受更多报价。","Bạn đã đạt giới hạn. Trở thành đối tác được phê duyệt để gửi thêm ảnh hoặc chấp nhận thêm đề nghị.","Sie haben das Limit erreicht. Werden Sie genehmigter Partner, um weitere Fotos einzureichen oder Angebote anzunehmen.","Has alcanzado el límite. Conviértete en colaborador aprobado para enviar más fotos o aceptar otras ofertas."),
    "Loading weekly target...": T("週間目標を読み込んでいます…","주간 목표를 불러오는 중…","正在加载每周目标…","Đang tải mục tiêu hàng tuần…","Wochenziel wird geladen…","Cargando objetivo semanal…"),
    "Weekly target could not be loaded.": T("週間目標を読み込めませんでした。","주간 목표를 불러올 수 없습니다.","无法加载每周目标。","Không thể tải mục tiêu hàng tuần.","Das Wochenziel konnte nicht geladen werden.","No se pudo cargar el objetivo semanal."),

    "Loading statistics...": T("統計を読み込んでいます…","통계를 불러오는 중…","正在加载统计数据…","Đang tải số liệu thống kê…","Statistiken werden geladen…","Cargando estadísticas…"),
    "Statistics could not be loaded.": T("統計を読み込めませんでした。","통계를 불러올 수 없습니다.","无法加载统计数据。","Không thể tải số liệu thống kê.","Statistiken konnten nicht geladen werden.","No se pudieron cargar las estadísticas."),
    "The server returned an invalid portfolio response.": T("サーバーから無効なポートフォリオ応答が返されました。","서버가 잘못된 포트폴리오 응답을 반환했습니다.","服务器返回了无效的作品集响应。","Máy chủ trả về phản hồi danh mục không hợp lệ.","Der Server hat eine ungültige Portfolio-Antwort zurückgegeben.","El servidor devolvió una respuesta de portafolio no válida."),
    "Select between 1 and 50 photographs.": T("写真を1〜50枚選択してください。","사진을 1~50장 선택하세요.","请选择1至50张照片。","Chọn từ 1 đến 50 ảnh.","Wählen Sie zwischen 1 und 50 Fotos aus.","Selecciona entre 1 y 50 fotografías."),
    "Photo upload connection failed.": T("写真のアップロード接続に失敗しました。","사진 업로드 연결에 실패했습니다.","照片上传连接失败。","Kết nối tải ảnh lên không thành công.","Die Foto-Upload-Verbindung ist fehlgeschlagen.","Falló la conexión para subir la fotografía."),
    "Could not read the photo upload error response.": T("写真アップロードのエラー応答を読み取れませんでした。","사진 업로드 오류 응답을 읽을 수 없습니다.","无法读取照片上传错误响应。","Không thể đọc phản hồi lỗi tải ảnh lên.","Die Fehlerantwort beim Foto-Upload konnte nicht gelesen werden.","No se pudo leer la respuesta de error al subir la fotografía."),
    "Retrying cleanup...": T("クリーンアップを再試行しています…","정리를 다시 시도하는 중…","正在重试清理…","Đang thử dọn dẹp lại…","Bereinigung wird erneut versucht…","Reintentando la limpieza…"),
    "Cleanup could not be completed.": T("クリーンアップを完了できませんでした。","정리를 완료할 수 없습니다.","无法完成清理。","Không thể hoàn tất việc dọn dẹp.","Die Bereinigung konnte nicht abgeschlossen werden.","No se pudo completar la limpieza."),
    "Pending original cleanup completed.": T("元ファイルの保留中クリーンアップが完了しました。","대기 중인 원본 정리가 완료되었습니다.","待处理的原始文件清理已完成。","Đã hoàn tất dọn dẹp bản gốc đang chờ.","Die ausstehende Bereinigung der Originaldateien wurde abgeschlossen.","Se completó la limpieza pendiente de los originales."),
    "The collection could not be created.": T("コレクションを作成できませんでした。","컬렉션을 만들 수 없습니다.","无法创建合集。","Không thể tạo bộ sưu tập.","Die Kollektion konnte nicht erstellt werden.","No se pudo crear la colección."),
    "Choose a photograph first.": T("先に写真を選択してください。","먼저 사진을 선택하세요.","请先选择一张照片。","Trước tiên hãy chọn một bức ảnh.","Wählen Sie zuerst ein Foto aus.","Elige primero una fotografía."),
    "Adding photograph...": T("写真を追加しています…","사진을 추가하는 중…","正在添加照片…","Đang thêm ảnh…","Foto wird hinzugefügt…","Añadiendo fotografía…"),
    "The photograph could not be added.": T("写真を追加できませんでした。","사진을 추가할 수 없습니다.","无法添加照片。","Không thể thêm ảnh.","Das Foto konnte nicht hinzugefügt werden.","No se pudo añadir la fotografía."),
    "Photograph added to collection.": T("写真をコレクションに追加しました。","사진이 컬렉션에 추가되었습니다.","照片已添加到合集。","Đã thêm ảnh vào bộ sưu tập.","Foto zur Kollektion hinzugefügt.","Fotografía añadida a la colección."),
    "Select at least one photograph.": T("写真を少なくとも1枚選択してください。","사진을 한 장 이상 선택하세요.","请至少选择一张照片。","Chọn ít nhất một ảnh.","Wählen Sie mindestens ein Foto aus.","Selecciona al menos una fotografía."),
    "The submission could not be created.": T("提出を作成できませんでした。","제출물을 만들 수 없습니다.","无法创建投稿。","Không thể tạo bài gửi.","Die Einreichung konnte nicht erstellt werden.","No se pudo crear el envío."),
    "Submitting collection...": T("コレクションを提出しています…","컬렉션을 제출하는 중…","正在提交合集…","Đang gửi bộ sưu tập…","Kollektion wird eingereicht…","Enviando colección…"),
    "The collection could not be submitted.": T("コレクションを提出できませんでした。","컬렉션을 제출할 수 없습니다.","无法提交合集。","Không thể gửi bộ sưu tập.","Die Kollektion konnte nicht eingereicht werden.","No se pudo enviar la colección."),
    "Collection submitted for review.": T("コレクションを審査に提出しました。","컬렉션이 심사를 위해 제출되었습니다.","合集已提交审核。","Đã gửi bộ sưu tập để xét duyệt.","Kollektion zur Prüfung eingereicht.","Colección enviada para revisión."),
    "Profile photo could not be loaded.": T("プロフィール写真を読み込めませんでした。","프로필 사진을 불러올 수 없습니다.","无法加载头像。","Không thể tải ảnh hồ sơ.","Das Profilfoto konnte nicht geladen werden.","No se pudo cargar la foto de perfil."),
    "Profile photos must be 2 MB or smaller.": T("プロフィール写真は2MB以下である必要があります。","프로필 사진은 2MB 이하여야 합니다.","头像必须不超过 2 MB。","Ảnh hồ sơ phải có dung lượng không quá 2 MB.","Profilfotos dürfen höchstens 2 MB groß sein.","Las fotos de perfil deben tener un tamaño máximo de 2 MB."),
    "Profile photo could not be saved.": T("プロフィール写真を保存できませんでした。","프로필 사진을 저장할 수 없습니다.","无法保存头像。","Không thể lưu ảnh hồ sơ.","Das Profilfoto konnte nicht gespeichert werden.","No se pudo guardar la foto de perfil."),
    "Profile photo could not be removed.": T("プロフィール写真を削除できませんでした。","프로필 사진을 삭제할 수 없습니다.","无法删除头像。","Không thể xóa ảnh hồ sơ.","Das Profilfoto konnte nicht entfernt werden.","No se pudo eliminar la foto de perfil."),
    "New passwords do not match.": T("新しいパスワードが一致しません。","새 비밀번호가 일치하지 않습니다.","新密码不匹配。","Mật khẩu mới không khớp.","Die neuen Passwörter stimmen nicht überein.","Las nuevas contraseñas no coinciden."),
    "Account settings could not be updated.": T("アカウント設定を更新できませんでした。","계정 설정을 업데이트할 수 없습니다.","无法更新账户设置。","Không thể cập nhật cài đặt tài khoản.","Kontoeinstellungen konnten nicht aktualisiert werden.","No se pudo actualizar la configuración de la cuenta."),
    "Account settings updated.": T("アカウント設定を更新しました。","계정 설정이 업데이트되었습니다.","账户设置已更新。","Đã cập nhật cài đặt tài khoản.","Kontoeinstellungen aktualisiert.","Configuración de la cuenta actualizada."),
    "Display name could not be saved.": T("表示名を保存できませんでした。","표시 이름을 저장할 수 없습니다.","无法保存显示名称。","Không thể lưu tên hiển thị.","Der Anzeigename konnte nicht gespeichert werden.","No se pudo guardar el nombre visible."),
    "Display name saved.": T("表示名を保存しました。","표시 이름이 저장되었습니다.","显示名称已保存。","Đã lưu tên hiển thị.","Anzeigename gespeichert.","Nombre visible guardado."),
    "Report could not be loaded.": T("レポートを読み込めませんでした。","보고서를 불러올 수 없습니다.","无法加载报告。","Không thể tải báo cáo.","Der Bericht konnte nicht geladen werden.","No se pudo cargar el informe."),
    "No referred photographers yet.": T("紹介した写真家はまだいません。","아직 추천한 사진가가 없습니다.","目前还没有推荐的摄影师。","Chưa có nhiếp ảnh gia được giới thiệu.","Noch keine geworbenen Fotografen.","Aún no hay fotógrafos referidos."),
    "No photographer or agent accounts.": T("写真家またはエージェントのアカウントはありません。","사진가 또는 에이전트 계정이 없습니다.","没有摄影师或代理账户。","Không có tài khoản nhiếp ảnh gia hoặc đại diện.","Keine Fotografen- oder Agentenkonten.","No hay cuentas de fotógrafos ni agentes."),
    "Reinstate account": T("アカウントを復元","계정 복원","恢复账户","Khôi phục tài khoản","Konto wiederherstellen","Restablecer cuenta"),
    "Suspend account": T("アカウントを停止","계정 정지","暂停账户","Tạm ngưng tài khoản","Konto sperren","Suspender cuenta"),
    "Reason for suspension (required)": T("停止理由（必須）","정지 사유(필수)","暂停原因（必填）","Lý do tạm ngưng (bắt buộc)","Sperrgrund (erforderlich)","Motivo de suspensión (obligatorio)"),
    "Suspension could not be updated.": T("停止状態を更新できませんでした。","정지 상태를 업데이트할 수 없습니다.","无法更新暂停状态。","Không thể cập nhật trạng thái tạm ngưng.","Der Sperrstatus konnte nicht aktualisiert werden.","No se pudo actualizar la suspensión."),
    "Creating agent account...": T("エージェントアカウントを作成しています…","에이전트 계정을 만드는 중…","正在创建代理账户…","Đang tạo tài khoản đại diện…","Agentenkonto wird erstellt…","Creando cuenta de agente…"),
    "Agent creation failed.": T("エージェントを作成できませんでした。","에이전트를 만들 수 없습니다.","创建代理失败。","Không thể tạo đại diện.","Agent konnte nicht erstellt werden.","No se pudo crear el agente."),
    "Not provided": T("未入力","입력되지 않음","未提供","Chưa cung cấp","Nicht angegeben","No proporcionado"),
    "Fee receipt or verification reference": T("手数料の領収書または確認番号","수수료 영수증 또는 확인 참조","费用收据或验证编号","Biên nhận phí hoặc mã xác minh","Gebührenbeleg oder Prüfverweis","Recibo de tarifa o referencia de verificación"),
    "Verify fee": T("手数料を確認","수수료 확인","验证费用","Xác minh phí","Gebühr prüfen","Verificar tarifa"),
    "Payout receipt reference": T("支払い領収書番号","지급 영수증 참조","付款收据编号","Mã biên nhận thanh toán","Auszahlungsbeleg-Referenz","Referencia del recibo de pago"),
    "Record payout": T("支払いを記録","지급 기록","记录付款","Ghi nhận thanh toán","Auszahlung erfassen","Registrar pago"),
    "Rejection reason": T("却下理由","거부 사유","拒绝原因","Lý do từ chối","Ablehnungsgrund","Motivo de rechazo"),
    "Refund receipt (required if fee was paid)": T("返金領収書（手数料支払い済みの場合は必須）","환불 영수증(수수료를 지불한 경우 필수)","退款收据（已支付费用时必填）","Biên nhận hoàn tiền (bắt buộc nếu đã trả phí)","Rückerstattungsbeleg (erforderlich, wenn eine Gebühr gezahlt wurde)","Recibo de reembolso (obligatorio si se pagó la tarifa)"),
    "Refund receipt reference": T("返金領収書番号","환불 영수증 참조","退款收据编号","Mã biên nhận hoàn tiền","Rückerstattungsbeleg-Referenz","Referencia del recibo de reembolso"),
    "Withdrawal action could not be saved.": T("出金操作を保存できませんでした。","출금 작업을 저장할 수 없습니다.","无法保存提现操作。","Không thể lưu thao tác rút tiền.","Die Auszahlungsaktion konnte nicht gespeichert werden.","No se pudo guardar la acción de retiro."),
    "Enter a fee receipt reference.": T("手数料領収書番号を入力してください。","수수료 영수증 참조를 입력하세요.","请输入费用收据编号。","Nhập mã biên nhận phí.","Geben Sie eine Gebührenbeleg-Referenz ein.","Introduce una referencia del recibo de tarifa."),
    "Enter a payout receipt reference.": T("支払い領収書番号を入力してください。","지급 영수증 참조를 입력하세요.","请输入付款收据编号。","Nhập mã biên nhận thanh toán.","Geben Sie eine Auszahlungsbeleg-Referenz ein.","Introduce una referencia del recibo de pago."),
    "Enter a rejection reason.": T("却下理由を入力してください。","거부 사유를 입력하세요.","请输入拒绝原因。","Nhập lý do từ chối.","Geben Sie einen Ablehnungsgrund ein.","Introduce un motivo de rechazo."),
    "Enter a refund receipt reference for the paid fee.": T("支払い済み手数料の返金領収書番号を入力してください。","지불된 수수료의 환불 영수증 참조를 입력하세요.","请输入已付费用的退款收据编号。","Nhập mã biên nhận hoàn tiền cho khoản phí đã thanh toán.","Geben Sie eine Rückerstattungsbeleg-Referenz für die gezahlte Gebühr ein.","Introduce una referencia del recibo de reembolso de la tarifa pagada."),
    "Withdrawal action connection failed.": T("出金操作への接続に失敗しました。","출금 작업 연결에 실패했습니다.","提现操作连接失败。","Kết nối thao tác rút tiền không thành công.","Die Verbindung zur Auszahlungsaktion ist fehlgeschlagen.","Falló la conexión con la acción de retiro."),
    "The action could not be confirmed. Refresh withdrawals before trying again.": T("操作を確認できませんでした。再試行する前に出金一覧を更新してください。","작업을 확인할 수 없습니다. 다시 시도하기 전에 출금 목록을 새로고침하세요.","无法确认操作。请先刷新提现列表再重试。","Không thể xác nhận thao tác. Hãy làm mới danh sách rút tiền trước khi thử lại.","Die Aktion konnte nicht bestätigt werden. Aktualisieren Sie die Auszahlungen, bevor Sie es erneut versuchen.","No se pudo confirmar la acción. Actualiza los retiros antes de volver a intentarlo."),
    "Could not read the withdrawal action response.": T("出金操作の応答を読み取れませんでした。","출금 작업 응답을 읽을 수 없습니다.","无法读取提现操作响应。","Không thể đọc phản hồi thao tác rút tiền.","Die Antwort der Auszahlungsaktion konnte nicht gelesen werden.","No se pudo leer la respuesta de la acción de retiro."),
    "No withdrawal requests.": T("出金申請はありません。","출금 요청이 없습니다.","没有提现申请。","Không có yêu cầu rút tiền.","Keine Auszahlungsanträge.","No hay solicitudes de retiro."),
    "Fee recipient could not be saved.": T("手数料受取人を保存できませんでした。","수수료 수령인을 저장할 수 없습니다.","无法保存费用接收方。","Không thể lưu người nhận phí.","Der Gebührenempfänger konnte nicht gespeichert werden.","No se pudo guardar el destinatario de la tarifa."),
    "Fee recipient saved.": T("手数料受取人を保存しました。","수수료 수령인이 저장되었습니다.","费用接收方已保存。","Đã lưu người nhận phí.","Gebührenempfänger gespeichert.","Destinatario de tarifa guardado."),
    "Not assigned": T("未割り当て","할당되지 않음","未分配","Chưa được phân công","Nicht zugewiesen","Sin asignar"),
    "Signing out...": T("ログアウトしています…","로그아웃 중…","正在退出登录…","Đang đăng xuất…","Sie werden abgemeldet…","Cerrando sesión…"),
    "Loading saved purchase destination...": T("保存済みの購入先を読み込んでいます…","저장된 구매 목적지를 불러오는 중…","正在加载已保存的购买目的地…","Đang tải điểm đến thanh toán đã lưu…","Gespeichertes Kaufziel wird geladen…","Cargando el destino de compra guardado…"),
    "Settings could not be loaded.": T("設定を読み込めませんでした。","설정을 불러올 수 없습니다.","无法加载设置。","Không thể tải cài đặt.","Einstellungen konnten nicht geladen werden.","No se pudieron cargar los ajustes."),
    "Saved purchase destination loaded.": T("保存済みの購入先を読み込みました。","저장된 구매 목적지를 불러왔습니다.","已加载保存的购买目的地。","Đã tải điểm đến thanh toán đã lưu.","Gespeichertes Kaufziel geladen.","Se cargó el destino de compra guardado."),
    "No purchase destination is configured.": T("購入先は設定されていません。","구매 목적지가 설정되지 않았습니다.","尚未配置购买目的地。","Chưa cấu hình điểm đến thanh toán.","Es ist kein Kaufziel konfiguriert.","No se ha configurado un destino de compra."),
    "Saving purchase destination...": T("購入先を保存しています…","구매 목적지를 저장하는 중…","正在保存购买目的地…","Đang lưu điểm đến thanh toán…","Kaufziel wird gespeichert…","Guardando el destino de compra…"),
    "The purchase link could not be saved.": T("購入リンクを保存できませんでした。","구매 링크를 저장할 수 없습니다.","无法保存购买链接。","Không thể lưu liên kết mua hàng.","Der Kauflink konnte nicht gespeichert werden.","No se pudo guardar el enlace de compra."),
    "Purchase destination saved.": T("購入先を保存しました。","구매 목적지가 저장되었습니다.","购买目的地已保存。","Đã lưu điểm đến thanh toán.","Kaufziel gespeichert.","Destino de compra guardado."),
    "The wallet could not be loaded.": T("ウォレットを読み込めませんでした。","지갑을 불러올 수 없습니다.","无法加载钱包。","Không thể tải ví.","Das Wallet konnte nicht geladen werden.","No se pudo cargar la cartera."),
    "Saved wallet loaded.": T("保存済みウォレットを読み込みました。","저장된 지갑을 불러왔습니다.","已加载保存的钱包。","Đã tải ví đã lưu.","Gespeichertes Wallet geladen.","Se cargó la cartera guardada."),
    "No wallet is configured.": T("ウォレットは設定されていません。","지갑이 설정되지 않았습니다.","尚未配置钱包。","Chưa cấu hình ví.","Es ist kein Wallet konfiguriert.","No se ha configurado una cartera."),
    "Saving wallet...": T("ウォレットを保存しています…","지갑을 저장하는 중…","正在保存钱包…","Đang lưu ví…","Wallet wird gespeichert…","Guardando cartera…"),
    "Enter a valid TRC20 wallet address (starts with T) and an amount like 50 or 49.99.": T("有効なTRC20ウォレットアドレス（Tで始まる）と、50または49.99のような金額を入力してください。","T로 시작하는 유효한 TRC20 지갑 주소와 50 또는 49.99와 같은 금액을 입력하세요.","请输入有效的 TRC20 钱包地址（以 T 开头）以及类似 50 或 49.99 的金额。","Nhập địa chỉ ví TRC20 hợp lệ (bắt đầu bằng T) và số tiền như 50 hoặc 49,99.","Geben Sie eine gültige TRC20-Wallet-Adresse (beginnt mit T) und einen Betrag wie 50 oder 49,99 ein.","Introduce una dirección de cartera TRC20 válida (empieza por T) y un importe como 50 o 49,99."),
    "The wallet could not be saved.": T("ウォレットを保存できませんでした。","지갑을 저장할 수 없습니다.","无法保存钱包。","Không thể lưu ví.","Das Wallet konnte nicht gespeichert werden.","No se pudo guardar la cartera."),
    "Wallet saved.": T("ウォレットを保存しました。","지갑이 저장되었습니다.","钱包已保存。","Đã lưu ví.","Wallet gespeichert.","Cartera guardada."),
    "Preference could not be saved.": T("設定を保存できませんでした。","환경설정을 저장할 수 없습니다.","无法保存偏好设置。","Không thể lưu tùy chọn.","Die Einstellung konnte nicht gespeichert werden.","No se pudo guardar la preferencia."),
    "Your name is now listed.": T("あなたの名前が公開リストに掲載されました。","이제 이름이 공개 목록에 표시됩니다.","您的姓名现已公开展示。","Tên của bạn hiện được liệt kê công khai.","Ihr Name wird jetzt öffentlich aufgeführt.","Tu nombre ahora aparece en el listado público."),
    "Your name is not listed.": T("あなたの名前は公開リストに掲載されていません。","이름이 공개 목록에 표시되지 않습니다.","您的姓名未公开展示。","Tên của bạn không được liệt kê công khai.","Ihr Name wird nicht öffentlich aufgeführt.","Tu nombre no aparece en el listado público."),

    "Photographer": T("写真家","사진가","摄影师","Nhiếp ảnh gia","Fotograf","Fotógrafo"),
    "Agent": T("代理人","에이전트","代理人","Đại diện","Agent","Agente"),
    "Administrator": T("管理者","관리자","管理员","Quản trị viên","Administrator","Administrador"),
    "List my display name and profile photo on the Visora website": T("Visoraウェブサイトに表示名とプロフィール写真を掲載する","Visora 웹사이트에 표시 이름과 프로필 사진 공개","在 Visora 网站上展示我的显示名称和头像","Hiển thị tên và ảnh hồ sơ của tôi trên trang Visora","Anzeigename und Profilfoto auf der Visora-Website anzeigen","Mostrar mi nombre y foto de perfil en el sitio web de Visora"),
    "Add your work": T("作品を追加","작품 추가","添加您的作品","Thêm tác phẩm","Arbeiten hinzufügen","Añadir tu trabajo"),
    "Shared title": T("共通タイトル","공통 제목","统一标题","Tiêu đề chung","Gemeinsamer Titel","Título compartido"),
    "(optional)": T("(任意)","(선택 사항)","（可选）","(không bắt buộc)","(optional)","(opcional)"),
    "Description": T("説明","설명","描述","Mô tả","Beschreibung","Descripción"),
    "Location": T("場所","위치","地点","Địa điểm","Ort","Ubicación"),
    "Keywords": T("キーワード","키워드","关键词","Từ khóa","Stichwörter","Palabras clave"),
    "(optional, comma-separated)": T("(任意、カンマ区切り)","(선택 사항, 쉼표로 구분)","（可选，以逗号分隔）","(không bắt buộc, phân tách bằng dấu phẩy)","(optional, durch Kommas getrennt)","(opcional, separados por comas)"),
    "Your collections": T("あなたのコレクション","내 컬렉션","您的合集","Bộ sưu tập của bạn","Ihre Kollektionen","Tus colecciones"),
    "Cover note": T("紹介文","소개 메모","封面说明","Ghi chú giới thiệu","Begleittext","Nota de presentación"),
    "Your wallet": T("あなたのウォレット","내 지갑","您的钱包","Ví của bạn","Ihr Wallet","Tu cartera"),
    "Refresh balance": T("残高を更新","잔액 새로고침","刷新余额","Làm mới số dư","Guthaben aktualisieren","Actualizar saldo"),
    "AVAILABLE BALANCE": T("利用可能残高","사용 가능 잔액","可用余额","SỐ DƯ KHẢ DỤNG","VERFÜGBARES GUTHABEN","SALDO DISPONIBLE"),
    "Funds available in your wallet": T("ウォレットで利用可能な資金","지갑에서 사용 가능한 자금","钱包中可用的资金","Số tiền khả dụng trong ví","In Ihrem Wallet verfügbares Guthaben","Fondos disponibles en tu cartera"),
    "USD WALLET": T("米ドルウォレット","USD 지갑","美元钱包","VÍ USD","USD-WALLET","CARTERA USD"),
    "PENDING BALANCE": T("保留中の残高","보류 잔액","待处理余额","SỐ DƯ ĐANG CHỜ","AUSSTEHENDES GUTHABEN","SALDO PENDIENTE"),
    "Funds recorded as pending": T("保留中として記録された資金","보류 중으로 기록된 자금","记录为待处理的资金","Số tiền được ghi nhận đang chờ xử lý","Als ausstehend verbuchte Mittel","Fondos registrados como pendientes"),
    "A wallet credit is not confirmation that a withdrawal has been paid.": T("ウォレットへの入金は、出金が支払われたことを意味しません。","지갑 잔액 반영은 출금 지급이 완료되었다는 확인이 아닙니다.","钱包入账并不代表提现款项已支付。","Khoản ghi có trong ví không xác nhận rằng yêu cầu rút tiền đã được thanh toán.","Eine Wallet-Gutschrift bestätigt nicht, dass eine Auszahlung erfolgt ist.","Un abono en la cartera no confirma que se haya pagado un retiro."),
    "MOVE YOUR FUNDS": T("資金を移動","자금 이동","转移资金","CHUYỂN TIỀN","GELD TRANSFERIEREN","MOVER TUS FONDOS"),
    "Request a withdrawal": T("出金を申請","출금 요청","申请提现","Yêu cầu rút tiền","Auszahlung beantragen","Solicitar un retiro"),
    "Tell us where you would like your payout sent.": T("支払い先を指定してください。","지급받을 곳을 알려주세요.","请告知您希望将款项支付到哪里。","Cho chúng tôi biết nơi bạn muốn nhận khoản thanh toán.","Geben Sie an, wohin Ihre Auszahlung gesendet werden soll.","Indica dónde quieres recibir el pago."),
    "Amount (USD cents)": T("金額（米ドルセント）","금액(USD 센트)","金额（美元美分）","Số tiền (xu USD)","Betrag (US-Dollar-Cent)","Importe (centavos USD)"),
    "Withdrawal method": T("出金方法","출금 방법","提现方式","Phương thức rút tiền","Auszahlungsmethode","Método de retiro"),
    "USDT (TRC20)": T("USDT（TRC20）","USDT (TRC20)","USDT（TRC20）","USDT (TRC20)","USDT (TRC20)","USDT (TRC20)"),
    "Bank transfer": T("銀行振込","은행 송금","银行转账","Chuyển khoản ngân hàng","Banküberweisung","Transferencia bancaria"),
    "Cash delivery": T("現金配送","현금 전달","现金递送","Giao tiền mặt","Bargeldzustellung","Entrega de efectivo"),
    "Destination": T("送金先","수령지","收款目的地","Điểm nhận tiền","Empfangsziel","Destino"),
    "Before you request": T("申請する前に","요청하기 전에","申请前须知","Trước khi yêu cầu","Vor der Beantragung","Antes de solicitar"),
    "Review withdrawal": T("出金内容を確認","출금 검토","审核提现","Xem lại yêu cầu rút tiền","Auszahlung prüfen","Revisar retiro"),
    "YOUR ACTIVITY": T("あなたのアクティビティ","내 활동","您的活动","HOẠT ĐỘNG CỦA BẠN","IHRE AKTIVITÄTEN","TU ACTIVIDAD"),
    "Review submissions": T("提出物を審査","제출물 검토","审核投稿","Xét duyệt bài gửi","Einreichungen prüfen","Revisar envíos"),
    "View accounts": T("アカウントを表示","계정 보기","查看账户","Xem tài khoản","Konten anzeigen","Ver cuentas"),
    "Manage withdrawals": T("出金を管理","출금 관리","管理提现","Quản lý rút tiền","Auszahlungen verwalten","Gestionar retiros"),
    "Offers and agreements": T("オファーと契約","제안 및 계약","报价与协议","Đề nghị và thỏa thuận","Angebote und Vereinbarungen","Ofertas y acuerdos"),
    "ACQUISITION ACTIVITY": T("買収アクティビティ","인수 활동","收购活动","HOẠT ĐỘNG MUA TÁC PHẨM","ANKAUFSAKTIVITÄTEN","ACTIVIDAD DE ADQUISICIÓN"),
    "Publication history": T("出版履歴","출판 기록","出版记录","Lịch sử xuất bản","Veröffentlichungsverlauf","Historial de publicaciones"),
    "GALLERY ACTIVITY": T("ギャラリーの活動","갤러리 활동","图库活动","HOẠT ĐỘNG THƯ VIỆN","GALERIEAKTIVITÄTEN","ACTIVIDAD DE LA GALERÍA"),
    "APPLICATIONS": T("申請","신청","申请","ĐƠN ĐĂNG KÝ","ANTRÄGE","SOLICITUDES"),
    "Withdrawal management": T("出金管理","출금 관리","提现管理","Quản lý rút tiền","Auszahlungsverwaltung","Gestión de retiros"),
    "PAYMENT SETTINGS": T("支払い設定","결제 설정","付款设置","CÀI ĐẶT THANH TOÁN","ZAHLUNGSEINSTELLUNGEN","AJUSTES DE PAGO"),
    "WITHDRAWAL ACTIVITY": T("出金アクティビティ","출금 활동","提现活动","HOẠT ĐỘNG RÚT TIỀN","AUSZAHLUNGSAKTIVITÄTEN","ACTIVIDAD DE RETIROS"),
    "WELCOME BACK": T("おかえりなさい","다시 오신 것을 환영합니다","欢迎回来","CHÀO MỪNG TRỞ LẠI","WILLKOMMEN ZURÜCK","TE DAMOS LA BIENVENIDA"),
    "YOUR PERSPECTIVE / YOUR WORK": T("あなたの視点 / あなたの作品","당신의 시선 / 당신의 작품","您的视角 / 您的作品","GÓC NHÌN / TÁC PHẨM CỦA BẠN","IHRE PERSPEKTIVE / IHRE ARBEIT","TU PERSPECTIVA / TU TRABAJO"),
    "YOUR PHOTOGRAPHY / YOUR STORY": T("あなたの写真 / あなたの物語","당신의 사진 / 당신의 이야기","您的摄影 / 您的故事","NHIẾP ẢNH / CÂU CHUYỆN CỦA BẠN","IHRE FOTOGRAFIE / IHRE GESCHICHTE","TU FOTOGRAFÍA / TU HISTORIA"),
    "Your work.": T("あなたの作品。","당신의 작품.","您的作品。","Tác phẩm của bạn.","Ihre Arbeit.","Tu trabajo."),
    "Your perspective.": T("あなたの視点。","당신의 시선.","您的视角。","Góc nhìn của bạn.","Ihre Perspektive.","Tu perspectiva."),
    "OUR PHOTOGRAPHERS": T("私たちの写真家","우리 사진가","我们的摄影师","NHIẾP ẢNH GIA CỦA CHÚNG TÔI","UNSERE FOTOGRAFEN","NUESTROS FOTÓGRAFOS"),
    "Members of Visora.": T("Visoraのメンバー。","Visora 회원.","Visora 成员。","Thành viên Visora.","Mitglieder von Visora.","Miembros de Visora."),
    "Photographers who have chosen to be listed.": T("掲載を選択した写真家。","공개 목록에 등록하기로 선택한 사진가.","选择公开展示的摄影师。","Các nhiếp ảnh gia đã chọn được liệt kê.","Fotografen, die sich für einen Eintrag entschieden haben.","Fotógrafos que han elegido aparecer en el listado."),
    "Clear permissions.": T("明確な許可。","명확한 권한.","明确的授权。","Quyền sử dụng rõ ràng.","Klare Nutzungsrechte.","Permisos claros."),
    "Proper recognition.": T("適切なクレジット。","정확한 크레딧.","恰当的署名。","Ghi nhận xứng đáng.","Angemessene Anerkennung.","Reconocimiento adecuado."),
    "Light & shadow": T("光と影","빛과 그림자","光与影","Ánh sáng và bóng tối","Licht und Schatten","Luz y sombra"),
    "Behind the lens": T("レンズの向こう側","렌즈 뒤에서","镜头背后","Phía sau ống kính","Hinter der Linse","Detrás del objetivo"),
    "Quiet moments": T("静かな瞬間","고요한 순간","静谧时刻","Khoảnh khắc bình yên","Stille Momente","Momentos tranquilos"),
    "On location": T("ロケーション撮影","현장 촬영","实地拍摄","Chụp tại địa điểm","Vor Ort","En exteriores"),
    "Details": T("ディテール","세부 사항","细节","Chi tiết","Details","Detalles"),
    "Editorial": T("エディトリアル","에디토리얼","编辑摄影","Ảnh biên tập","Editorial","Editorial"),
    "Portraits": T("ポートレート","인물 사진","人像","Chân dung","Porträts","Retratos"),
    "Craft": T("技術","기술","技艺","Kỹ thuật","Handwerk","Técnica"),
    "Perspective": T("視点","시선","视角","Góc nhìn","Perspektive","Perspectiva"),

    "Withdrawal history": T("出金履歴","출금 내역","提现记录","Lịch sử rút tiền","Auszahlungsverlauf","Historial de retiros"),
    "Follow your requests and their latest status.": T("申請と最新の状況を確認できます。","요청과 최신 상태를 확인하세요.","跟踪您的申请及其最新状态。","Theo dõi yêu cầu và trạng thái mới nhất.","Verfolgen Sie Ihre Anträge und deren aktuellen Status.","Consulta tus solicitudes y su estado más reciente."),
    "Refresh history": T("履歴を更新","내역 새로고침","刷新记录","Làm mới lịch sử","Verlauf aktualisieren","Actualizar historial"),
    "YOUR AGREEMENTS": T("あなたの契約","내 계약","您的协议","THỎA THUẬN CỦA BẠN","IHRE VEREINBARUNGEN","TUS ACUERDOS"),
    "Review offers and revisit the agreements you have accepted.": T("オファーを確認し、承諾した契約を再確認できます。","제안을 검토하고 수락한 계약을 다시 확인하세요.","查看报价并重新查阅您已接受的协议。","Xem đề nghị và xem lại các thỏa thuận bạn đã chấp nhận.","Prüfen Sie Angebote und sehen Sie angenommene Vereinbarungen erneut ein.","Revisa las ofertas y consulta los acuerdos que has aceptado."),
    "YOUR WORK, OUT IN THE WORLD": T("世界に広がるあなたの作品","세상에 소개되는 작품","让您的作品走向世界","TÁC PHẨM CỦA BẠN TRÊN THẾ GIỚI","IHRE ARBEIT IN DER WELT","TU TRABAJO EN EL MUNDO"),
    "Keep track of where your photographs have been presented.": T("写真がどこで紹介されたかを確認できます。","사진이 어디에 소개되었는지 확인하세요.","跟踪您的照片曾在哪里展示。","Theo dõi nơi ảnh của bạn đã được giới thiệu.","Behalten Sie im Blick, wo Ihre Fotografien präsentiert wurden.","Sigue dónde se han presentado tus fotografías."),
    "GROW WITH VISORA": T("VISORAとともに成長","VISORA와 함께 성장","与 VISORA 一同成长","PHÁT TRIỂN CÙNG VISORA","MIT VISORA WACHSEN","CRECE CON VISORA"),
    "Your next chapter": T("次のステップ","다음 단계","您的下一篇章","Chặng đường tiếp theo","Ihr nächstes Kapitel","Tu próximo capítulo"),
    "Take the next step in your photography journey with Visora partnership.": T("Visoraパートナーシップで写真家としての次の一歩を踏み出しましょう。","Visora 파트너십으로 사진 여정의 다음 단계로 나아가세요.","通过 Visora 合作伙伴计划迈出摄影旅程的下一步。","Hãy tiến thêm một bước trong hành trình nhiếp ảnh cùng chương trình đối tác Visora.","Gehen Sie mit der Visora-Partnerschaft den nächsten Schritt auf Ihrem fotografischen Weg.","Da el siguiente paso en tu trayectoria fotográfica con la colaboración de Visora."),
    "$120 per eligible photo": T("対象写真1枚につき120米ドル","적격 사진당 $120","每张符合条件的照片 120 美元","120 USD cho mỗi ảnh đủ điều kiện","120 USD pro berechtigtem Foto","120 USD por cada foto elegible"),
    "Weekly progress tracking": T("週間進捗の確認","주간 진행 상황 추적","每周进度跟踪","Theo dõi tiến độ hàng tuần","Wöchentliche Fortschrittsverfolgung","Seguimiento semanal del progreso"),
    "Get your e-card": T("Eカードを取得","전자 카드 받기","获取电子卡","Nhận thẻ điện tử","E-Karte erhalten","Obtener tu tarjeta electrónica"),
    "Purchase your partnership e-card using the official link below.": T("以下の公式リンクからパートナーシップEカードを購入してください。","아래 공식 링크를 사용해 파트너십 전자 카드를 구매하세요.","请使用下方官方链接购买合作伙伴电子卡。","Mua thẻ điện tử đối tác bằng liên kết chính thức bên dưới.","Kaufen Sie Ihre Partnerschafts-E-Karte über den offiziellen Link unten.","Compra tu tarjeta electrónica de colaboración mediante el enlace oficial."),
    "Submit your proof": T("証明を提出","증빙 제출","提交证明","Gửi bằng chứng","Nachweis einreichen","Enviar comprobante"),
    "Share your card code or an image for manual review.": T("手動審査のため、カードコードまたは画像を共有してください。","수동 검토를 위해 카드 코드 또는 이미지를 제출하세요.","分享您的卡片代码或图片以供人工审核。","Gửi mã thẻ hoặc hình ảnh để được xem xét thủ công.","Teilen Sie Ihren Kartencode oder ein Bild zur manuellen Prüfung.","Comparte el código de tu tarjeta o una imagen para una revisión manual."),
    "Follow your progress": T("進捗を確認","진행 상황 확인","跟踪进度","Theo dõi tiến độ","Fortschritt verfolgen","Seguir tu progreso"),
    "Check your application status and weekly target in your workspace.": T("ワークスペースで申請状況と週間目標を確認できます。","작업 공간에서 신청 상태와 주간 목표를 확인하세요.","在工作空间查看申请状态和每周目标。","Kiểm tra trạng thái đơn và mục tiêu hàng tuần trong không gian làm việc.","Prüfen Sie den Antragsstatus und das Wochenziel in Ihrem Arbeitsbereich.","Consulta el estado de tu solicitud y el objetivo semanal en tu espacio."),
    "YOUR APPLICATION": T("あなたの申請","내 신청","您的申请","ĐƠN CỦA BẠN","IHR ANTRAG","TU SOLICITUD"),
    "Partnership verification": T("パートナーシップの確認","파트너십 인증","合作伙伴资格验证","Xác minh đối tác","Partnerschaftsprüfung","Verificación de colaboración"),
    "Follow the link below to purchase your partnership e-card.": T("以下のリンクからパートナーシップEカードを購入してください。","아래 링크에서 파트너십 전자 카드를 구매하세요.","请通过下方链接购买合作伙伴电子卡。","Truy cập liên kết bên dưới để mua thẻ điện tử đối tác.","Kaufen Sie Ihre Partnerschafts-E-Karte über den folgenden Link.","Usa el siguiente enlace para comprar tu tarjeta electrónica de colaboración."),
    "Purchase partnership e-card ↗": T("パートナーシップEカードを購入 ↗","파트너십 전자 카드 구매 ↗","购买合作伙伴电子卡 ↗","Mua thẻ điện tử đối tác ↗","Partnerschafts-E-Karte kaufen ↗","Comprar tarjeta electrónica de colaboración ↗"),
    "REFERRALS": T("紹介","추천","推荐","GIỚI THIỆU","EMPFEHLUNGEN","REFERENCIAS"),
    "Create an offer from an accepted submission in": T("承認された提出物からオファーを作成：","승인된 제출물에서 제안 만들기:","根据已接受的投稿创建报价：","Tạo đề nghị từ bài gửi đã được chấp nhận trong","Ein Angebot aus einer angenommenen Einreichung erstellen in","Crear una oferta a partir de un envío aceptado en"),
    "submission review": T("提出物の審査","제출물 검토","投稿审核","xét duyệt bài gửi","Einreichungsprüfung","revisión de envíos"),
    ". Agreement terms cannot be edited after sending.": T("送信後に契約条件を編集することはできません。","전송 후 계약 조건은 수정할 수 없습니다.","发送后无法编辑协议条款。","Không thể chỉnh sửa điều khoản sau khi gửi.","Die Vereinbarungsbedingungen können nach dem Senden nicht bearbeitet werden.","Los términos del acuerdo no se pueden editar después del envío."),
    "Double-check the address; funds sent to a wrong address cannot be recovered. The address is never shown to photographers; it is only passed to their wallet when they click pay. If a price is set, wallets open with the amount pre-filled. Leave the address blank to disable USDT payment.": T("アドレスを必ず再確認してください。誤ったアドレスに送金した資金は回収できません。このアドレスは写真家には表示されず、支払いをクリックしたときにウォレットへ渡されます。価格を設定すると、ウォレットに金額が入力された状態で開きます。USDT決済を無効にするにはアドレスを空欄にしてください。","주소를 다시 확인하세요. 잘못된 주소로 보낸 자금은 복구할 수 없습니다. 주소는 사진가에게 표시되지 않으며 결제를 클릭할 때 지갑으로만 전달됩니다. 가격을 설정하면 지갑이 금액을 미리 입력한 상태로 열립니다. USDT 결제를 비활성화하려면 주소를 비워 두세요.","请仔细核对地址；发送到错误地址的资金无法追回。该地址不会向摄影师显示，只会在他们点击付款时传递到其钱包。如果设置了价格，钱包打开时会预填金额。留空地址即可禁用 USDT 付款。","Kiểm tra kỹ địa chỉ; tiền gửi đến địa chỉ sai không thể thu hồi. Địa chỉ không hiển thị cho nhiếp ảnh gia; nó chỉ được chuyển đến ví khi họ nhấn thanh toán. Nếu đặt giá, ví sẽ mở với số tiền được điền sẵn. Để trống địa chỉ để tắt thanh toán USDT.","Überprüfen Sie die Adresse sorgfältig; an eine falsche Adresse gesendete Gelder können nicht zurückgeholt werden. Die Adresse wird Fotografen nie angezeigt, sondern nur beim Klick auf „Bezahlen“ an deren Wallet übergeben. Bei festgelegtem Preis wird der Betrag vorausgefüllt. Lassen Sie die Adresse leer, um USDT-Zahlungen zu deaktivieren.","Verifica bien la dirección; los fondos enviados a una dirección incorrecta no se pueden recuperar. La dirección nunca se muestra a los fotógrafos; solo se pasa a su cartera cuando pulsan pagar. Si se establece un precio, la cartera se abre con el importe rellenado. Deja la dirección en blanco para desactivar los pagos USDT."),
    "CREATE YOUR ACCOUNT": T("アカウントを作成","계정 만들기","创建您的账户","TẠO TÀI KHOẢN","KONTO ERSTELLEN","CREA TU CUENTA"),

    "Enter cents: 1500000 = $15,000.00 USD.": T("セント単位で入力してください：1500000 = $15,000.00 USD。","센트 단위로 입력하세요: 1500000 = $15,000.00 USD.","请输入美分金额：1500000 = $15,000.00 USD。","Nhập theo xu: 1500000 = $15,000.00 USD.","Betrag in Cent eingeben: 1500000 = $15,000.00 USD.","Introduce centavos: 1500000 = $15,000.00 USD."),
    "Minimum withdrawal: $15,000. A separate 25% fee applies (15% withdrawal fee and 10% company charge); eligible partners may be exempt. Your exact fee and recipient are shown before submission. The fee is paid separately.": T("最低出金額は15,000米ドルです。別途25%の手数料（出金手数料15%、会社手数料10%）が適用されます。対象パートナーは免除される場合があります。正確な手数料と受取人は送信前に表示されます。手数料は別途支払います。","최소 출금액은 $15,000입니다. 별도의 25% 수수료(출금 수수료 15%, 회사 수수료 10%)가 적용되며 자격을 갖춘 파트너는 면제될 수 있습니다. 정확한 수수료와 수령인은 제출 전에 표시됩니다. 수수료는 별도로 지불합니다.","最低提现金额为 15,000 美元。另收取 25% 费用（15% 提现费和 10% 公司费用）；符合条件的合作伙伴可能豁免。提交前会显示准确费用和收款方。费用需另行支付。","Mức rút tối thiểu là 15.000 USD. Áp dụng phí riêng 25% (15% phí rút và 10% phí công ty); đối tác đủ điều kiện có thể được miễn. Phí và người nhận chính xác sẽ hiển thị trước khi gửi. Phí được thanh toán riêng.","Die Mindestauszahlung beträgt 15.000 USD. Es fällt eine separate Gebühr von 25 % an (15 % Auszahlungsgebühr und 10 % Unternehmensgebühr); berechtigte Partner können davon befreit sein. Die genaue Gebühr und der Empfänger werden vor dem Absenden angezeigt. Die Gebühr wird separat bezahlt.","El retiro mínimo es de 15.000 USD. Se aplica una tarifa independiente del 25 % (15 % de comisión de retiro y 10 % de cargo de la empresa); los socios elegibles pueden estar exentos. La tarifa exacta y el destinatario se muestran antes de enviar. La tarifa se paga por separado."),
,

    "REFERRAL EARNINGS": T("推薦による収益","추천 수익","推荐收益","THU NHẬP GIỚI THIỆU","EMPFEHLUNGSVERDIENSTE","GANANCIAS POR REFERIDOS"),
    "Earn when photographers": T("写真家が参加すると報酬を獲得","사진가가 가입하면 수익을 얻으세요","摄影师加入即可获得收益","Kiếm tiền khi nhiếp ảnh gia","Verdienen, wenn Fotografen","Gana cuando los fotógrafos"),
    "join you.": T("あなたの紹介で参加。","함께합니다.","加入你的团队。","tham gia cùng bạn.","Ihnen beitreten.","se unen a ti."),
    "Approved partner photographers can become Visora agents and receive a unique referral code. Visora pays a reward for every five successful recruitments.": T("承認されたパートナー写真家はVisoraエージェントとなり、専用の紹介コードを受け取れます。紹介が5件成功するごとに報酬が支払われます。","승인된 파트너 사진가는 Visora 에이전트가 되어 고유 추천 코드를 받을 수 있습니다. 성공적인 추천 5건마다 보상이 지급됩니다.","获批的合作摄影师可以成为 Visora 代理，并获得专属推荐码。每成功招募五人即可获得奖励。","Nhiếp ảnh gia đối tác được phê duyệt có thể trở thành đại lý Visora và nhận mã giới thiệu riêng. Visora thưởng cho mỗi năm lượt tuyển dụng thành công.","Genehmigte Partnerfotografen können Visora-Agenten werden und einen persönlichen Empfehlungscode erhalten. Für jeweils fünf erfolgreiche Empfehlungen zahlt Visora eine Prämie.","Los fotógrafos asociados aprobados pueden convertirse en agentes de Visora y recibir un código de referido único. Visora recompensa cada cinco incorporaciones exitosas."),
    "A recruitment counts once the referred person's partnership payment is verified and clears the refund period. Agent status requires approval, and rewards are paid in completed groups of five.": T("紹介された方のパートナーシップ支払いが確認され、返金期間が終了すると1件として数えられます。エージェント資格には承認が必要で、報酬は5件単位で支払われます。","추천받은 사람의 파트너십 결제가 확인되고 환불 기간이 지나야 한 건으로 인정됩니다. 에이전트 자격은 승인이 필요하며 보상은 5건 단위로 지급됩니다.","被推荐人的合作伙伴付款经过核实且退款期结束后，才计为一次招募。代理资格须经批准，奖励按每五人一组发放。","Một lượt tuyển dụng được tính khi khoản thanh toán đối tác của người được giới thiệu đã xác minh và hết thời hạn hoàn tiền. Đại lý cần được phê duyệt; phần thưởng được trả theo từng nhóm đủ năm người.","Eine Empfehlung zählt, sobald die Partnerschaftszahlung der geworbenen Person bestätigt und die Rückerstattungsfrist abgelaufen ist. Der Agentenstatus erfordert eine Genehmigung; Prämien werden für abgeschlossene Fünfergruppen ausgezahlt.","Una incorporación cuenta cuando se verifica el pago de la colaboración de la persona referida y vence el período de reembolso. El estado de agente requiere aprobación y las recompensas se pagan en grupos completos de cinco."),
    "Portfolio": T("ポートフォリオ","포트폴리오","作品集","Danh mục","Portfolio","Portafolio"),
    "Submissions": T("投稿","제출","投稿","Bài gửi","Einreichungen","Envíos"),
    "Review": T("審査","검토","审核","Đánh giá","Prüfung","Revisión"),
    "Permissions": T("許可","권한","许可","Quyền sử dụng","Genehmigungen","Permisos"),
    "Attribution": T("クレジット表記","저작자 표시","署名归属","Ghi công","Namensnennung","Atribución"),
    "Publishing": T("出版","출판","出版","Xuất bản","Veröffentlichung","Publicación"),
  };
  const normalise = (html: string): string => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const textTargets = "body :is(h1,h2,h3,h4,p,a,span,em,figcaption,button,label,small,strong,th,td,li,summary,legend,option), body [role=status], body [aria-live], .auth-header .auth-home-link span, .dashboard-header .dashboard-actions > a:not(.brand-logo), .dashboard-header .dashboard-actions > button:not([data-theme-toggle]), .site-footer a";
  const textState = new WeakMap<Element, { original: string; applied: string }>();
  const directTextState = new WeakMap<Text, { original: string; applied: string }>();
  const attrState = new WeakMap<Element, Record<string, { original: string; applied: string }>>();
  const applyPhrases = (index: number): void => {
    document.querySelectorAll<HTMLElement>(textTargets).forEach((el) => {
      if (handled.has(el) || el.hasAttribute("data-carousel-status") || el.closest("[data-carousel-status]")) return;
      // Keep nested markup, form controls, and inline icons intact.
      if (el.children.length > 0) return;
      const record = textState.get(el);
      const original = record && el.innerHTML === record.applied ? record.original : el.innerHTML;
      const options = phrases[normalise(original)];
      if (!options) return;
      const next = index < 0 ? original : options[index];
      if (el.innerHTML !== next) el.innerHTML = next;
      textState.set(el, { original, applied: el.innerHTML });
    });
    document.querySelectorAll<HTMLElement>(textTargets).forEach((element) => {
      Array.from(element.childNodes).forEach((child) => {
        if (!(child instanceof Text)) return;
        const record = directTextState.get(child);
        const current = child.textContent ?? "";
        const original = record && current === record.applied ? record.original : current;
        const phrase = original.trim();
        const options = phrases[phrase];
        if (!options) return;
        const leading = original.match(/^\s*/)?.[0] ?? "";
        const trailing = original.match(/\s*$/)?.[0] ?? "";
        const next = `${leading}${index < 0 ? phrase : options[index]}${trailing}`;
        if (current !== next) child.textContent = next;
        directTextState.set(child, { original, applied: next });
      });
    });
    document.querySelectorAll<HTMLElement>("[aria-label], [title], [placeholder], img[alt]").forEach((el) => {
      if (handled.has(el)) return;
      const states = attrState.get(el) ?? {};
      ["aria-label", "alt", "title", "placeholder"].forEach((attribute) => {
        const current = el.getAttribute(attribute);
        if (current === null) return;
        const record = states[attribute];
        const original = record && current === record.applied ? record.original : current;
        const options = phrases[original];
        if (!options) return;
        const next = index < 0 ? original : options[index];
        if (current !== next) el.setAttribute(attribute, next);
        states[attribute] = { original, applied: next };
      });
      attrState.set(el, states);
    });
  };
  const originalTitle = document.title;
  window.siteMenuLabel = (open: boolean): string => {
    const options = phrases[open ? "Close menu" : "Open menu"];
    const index = languages.indexOf(picker.value as Language);
    return index < 0 ? (open ? "Close menu" : "Open menu") : options[index];
  };
  const languageLabel = document.querySelector<HTMLElement>(".language-picker span");
  const languageNames = ["Language","言語","언어","语言","Ngôn ngữ","Sprache","Idioma"];
  const themeLabels = {
    dark: ["Dark mode","ダークモード","다크 모드","深色模式","Chế độ tối","Dunkelmodus","Modo oscuro"],
    light: ["Light mode","ライトモード","라이트 모드","浅色模式","Chế độ sáng","Hellmodus","Modo claro"],
  };
  const themeActions = {
    dark: ["Switch to dark mode","ダークモードに切り替え","다크 모드로 전환","切换到深色模式","Chuyển sang chế độ tối","Zum Dunkelmodus wechseln","Cambiar al modo oscuro"],
    light: ["Switch to light mode","ライトモードに切り替え","라이트 모드로 전환","切换到浅色模式","Chuyển sang chế độ sáng","Zum Hellmodus wechseln","Cambiar al modo claro"],
  };
  const translateTheme = (): void => {
    const index = languages.indexOf(picker.value as Language) + 1;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
    const label = button?.querySelector<HTMLElement>("[data-theme-label]");
    if (button) button.setAttribute("aria-label", themeActions[next][index]);
    if (label) label.textContent = themeLabels[next][index];
  };
  const apply = (value: string): void => {
    const index = languages.indexOf(value as Language);
    nodes.forEach(({ node, original, translations }) => {
      if (index < 0) node.innerHTML = original;
      else node.textContent = translations[index];
    });
    attributeNodes.forEach(({ node, attribute, original, translations }) => node.setAttribute(attribute, index < 0 ? original : translations[index]));
    document.documentElement.lang = index < 0 ? "en" : languages[index];
    if (input) input.placeholder = index < 0 ? "Search agent number / agent code" : placeholders[index];
    if (languageLabel) languageLabel.textContent = languageNames[index + 1];
    picker.setAttribute("aria-label", languageNames[index + 1]);
    translateTheme();
    applyPhrases(index);
    const heading = phrases[originalTitle];
    if (heading) document.title = index < 0 ? originalTitle : heading[index];
    document.querySelectorAll<HTMLElement>("[placeholder], [title], [aria-label]").forEach((el) => {
      const states = attrState.get(el) ?? {};
      ["placeholder", "title", "aria-label"].forEach((attribute) => {
        const current = el.getAttribute(attribute);
        if (current === null) return;
        const record = states[attribute];
        const original = record && current === record.applied ? record.original : current;
        const translated = phrases[original];
        if (!translated) return;
        const next = index < 0 ? original : translated[index];
        if (current !== next) el.setAttribute(attribute, next);
        states[attribute] = { original, applied: next };
      });
      attrState.set(el, states);
    });
    const menuToggle = document.querySelector<HTMLElement>("[data-menu-toggle]");
    if (menuToggle) menuToggle.setAttribute("aria-label", window.siteMenuLabel!(menuToggle.getAttribute("aria-expanded") === "true"));
    document.documentElement.lang = index < 0 ? "en" : languages[index];
    document.dispatchEvent(new Event("home-language-changed"));
  };
  picker.addEventListener("change", () => {
    apply(picker.value);
    try { localStorage.setItem("visora-home-language", picker.value); }
    catch (error) { console.warn("Language preference could not be saved.", error); }
  });
  const isSupported = (value: unknown): value is string =>
    value === "en" || languages.some(language => language === value);
  const fromBrowser = (): string | null => {
    for (const tag of navigator.languages || [navigator.language]) {
      const code = (tag || "").toLowerCase().split("-")[0];
      if (isSupported(code)) return code;
    }
    return null;
  };
  const autoDetect = async (): Promise<void> => {
    let detected: string | null = null;
    const host = window.location.hostname;
    const base = host === "localhost" || host === "127.0.0.1" ? "http://127.0.0.1:8000" : "/api";
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 2500);
      const response = await fetch(`${base}/public/locale`, { cache: "no-store", signal: controller.signal });
      window.clearTimeout(timer);
      if (response.ok) {
        const data = await response.json();
        if (isSupported(data.language)) detected = data.language;
      }
    } catch (error) { console.warn("IP-based language detection is unavailable.", error); }
    detected = detected || fromBrowser();
    // A manual choice made while detection was running wins.
    try { if (localStorage.getItem("visora-home-language")) return; } catch { /* ignore */ }
    if (detected && detected !== "en") {
      picker.value = detected;
      apply(detected);
    }
  };
  try {
    const saved = localStorage.getItem("visora-home-language");
    if (saved && isSupported(saved)) {
      picker.value = saved;
      apply(saved);
    } else {
      void autoDetect();
    }
  } catch (error) { console.warn("Language preference could not be read.", error); }
  new MutationObserver(translateTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  // Content that main.ts loads later (for example the public gallery) is translated as it arrives.
  // Re-apply translations to content inserted by the authenticated workspaces and public APIs.
  const dynamicObserver = new MutationObserver(() => {
    dynamicObserver.disconnect();
    applyPhrases(languages.indexOf(picker.value as Language));
    if (document.body) dynamicObserver.observe(document.body, { childList: true, characterData: true, subtree: true });
  });
  if (document.body) dynamicObserver.observe(document.body, { childList: true, characterData: true, subtree: true });
  document.addEventListener("DOMContentLoaded", translateTheme);
})();
