window.QUESTION_TOPICS = [
  {
    "id": "tcp-congestion",
    "title": "TCP & Kiểm soát nghẽn",
    "subtitle": "cwnd, rwnd, slow start, Tahoe/Reno/CUBIC/BBR, BDP và socket buffer.",
    "icon": "⇄"
  },
  {
    "id": "reliable-udp",
    "title": "Reliable UDP & ARQ",
    "subtitle": "Stop-and-Wait, Go-Back-N, Selective Repeat, ACK/NACK, RTO và checksum.",
    "icon": "↻"
  },
  {
    "id": "quic-http3",
    "title": "QUIC & HTTP/3",
    "subtitle": "Stream ID, QPACK, 0-RTT/1-RTT, HOL blocking, migration và Alt-Svc.",
    "icon": "⚡"
  },
  {
    "id": "tls-security",
    "title": "TLS / HTTPS & Bảo mật",
    "subtitle": "Handshake TLS 1.3, cipher suite, forward secrecy, X.509/PKIX và ECH.",
    "icon": "🛡"
  },
  {
    "id": "icmp-multicast",
    "title": "ICMP & Multicast",
    "subtitle": "Ping, traceroute, PMTUD, IGMPv3, SSM/ASM, PIM và NORM/FEC.",
    "icon": "◎"
  },
  {
    "id": "ipc-zerocopy",
    "title": "IPC, UDS & Zero-copy",
    "subtitle": "Unix Domain Socket, pipe, shared memory, SCM_RIGHTS, mmap và sendfile.",
    "icon": "▣"
  },
  {
    "id": "iouring-buffers",
    "title": "io_uring & Buffer Pool",
    "subtitle": "SQ/CQ, SQPOLL, IOPOLL, ByteBuffer, ByteBuf, ring buffer và false sharing.",
    "icon": "▦"
  },
  {
    "id": "load-balancing",
    "title": "Cân bằng tải & Health Check",
    "subtitle": "L4/L7 LB, round-robin, least connections, P2C, consistent hashing, DSR.",
    "icon": "⚖"
  },
  {
    "id": "db-pool",
    "title": "Connection Pool (DB & HTTP)",
    "subtitle": "HikariCP, PgBouncer, maxLifetime, leak detection, Little's Law và timeout.",
    "icon": "⛁"
  },
  {
    "id": "streaming-backpressure",
    "title": "Pipeline & Backpressure",
    "subtitle": "Producer-Consumer, flow control, load shedding, Kafka, Reactor và Netty.",
    "icon": "⫶"
  },
  {
    "id": "concurrency-async",
    "title": "Concurrency & Async",
    "subtitle": "C10K, Reactor, virtual threads, BlockingQueue, deadlock, asyncio và Twisted.",
    "icon": "⌘"
  },
  {
    "id": "dht-p2p",
    "title": "DHT & Mạng ngang hàng",
    "subtitle": "Chord, Kademlia, Mainline DHT, Merkle tree, BEP 42 và Sybil attack.",
    "icon": "◈"
  },
  {
    "id": "game-server",
    "title": "Game Server & Real-time",
    "subtitle": "Tick rate, fixed timestep, lockstep, AOI, delta compression và FSM.",
    "icon": "◆"
  },
  {
    "id": "email-protocols",
    "title": "Email (SMTP, IMAP, POP3)",
    "subtitle": "SMTP/STARTTLS, IMAP/POP3, MIME, MX, SPF, DKIM, DMARC và OAuth.",
    "icon": "✉"
  },
  {
    "id": "rmi",
    "title": "Java RMI & Phân tán",
    "subtitle": "Stub/Skeleton, Marshalling, DGC, RMIRegistry, Activation và bảo mật RMI.",
    "icon": "☕"
  },
  {
    "id": "soap-ws",
    "title": "SOAP, WSDL & WS-*",
    "subtitle": "SOAP Envelope, WSDL, UDDI, JAX-WS, MTOM, WS-Security và WS-RM.",
    "icon": "▤"
  }
];

window.EXPLANATIONS = {
  "c-001": [
    "✅ Hiểu nhanh: UDS nói chuyện 2 chiều và cho nhiều client nối vào server qua listen()/accept(), còn anonymous pipe chỉ chảy 1 chiều.",
    "❌ Mấy câu kia sai vì: Chỉ UDS mới truyền được file descriptor qua SCM_RIGHTS, và tiến trình độc lập nào cũng nối UDS được chứ không riêng cha-con."
  ],
  "c-002": [
    "✅ Hiểu nhanh: Direct buffer nằm ngoài JVM heap, mỗi lần cấp phát phải xóa trắng (zeroing) và chờ GC/Cleaner dọn rất tốn kém, nên cần gom pool xài lại.",
    "❌ Mấy câu kia sai vì: Direct buffer ghi thẳng ra socket rất tốt, dung lượng tùy mình đặt chứ chẳng nhỏ hơn heap, và cấp bao nhiêu lần cũng được."
  ],
  "c-003": [
    "✅ Hiểu nhanh: 28.800.000 ms đúng bằng 8 tiếng — khớp mặc định wait_timeout của MySQL. DB ngắt kết nối rảnh rồi mà pool vẫn giữ nên sáng ra gọi là lỗi; đặt maxLifetime ngắn hơn và bật keepalive là hết.",
    "❌ Mấy câu kia sai vì: Mốc đúng 8 tiếng tố cáo idle timeout, không phải hết đĩa, rò nhớ driver hay đổi DNS."
  ],
  "c-004": [
    "✅ Hiểu nhanh: IP hash băm IP người dùng để trỏ về một server. Nếu cả công ty hay mạng di động đi chung một IP NAT/proxy, cả đám bị dồn hết vào một backend gây quá tải.",
    "❌ Mấy câu kia sai vì: IP hash vốn dùng để giữ session, tính băm cực nhẹ và chạy bình thường với HTTPS ở tầng L4."
  ],
  "c-005": [
    "✅ Hiểu nhanh: Kết nối QUIC đóng theo 3 cách chuẩn: gửi frame CONNECTION_CLOSE báo đóng ngay, hết giờ nhàn rỗi (idle timeout), hoặc Stateless Reset khi một bên mất trạng thái.",
    "❌ Mấy câu kia sai vì: QUIC chạy trên UDP nên không bắt tay đóng FIN/ACK 4 bước kiểu TCP (FIN trong QUIC chỉ đóng từng stream)."
  ],
  "c-006": [
    "✅ Hiểu nhanh: ACK frame của QUIC báo được nhiều dải gói đã nhận (không bị bó ở 3–4 block như TCP SACK) và kèm ACK Delay để tính RTT chuẩn xác hơn.",
    "❌ Mấy câu kia sai vì: ACK của QUIC vẫn được mã hóa, xác nhận theo packet number chứ không theo byte, và không thay thế congestion control."
  ],
  "c-007": [
    "✅ Hiểu nhanh: Muốn không mất tin khi consumer sập thì hàng đợi phải lưu bền vững, xử lý xong hẳn mới ack/commit, và consumer cần idempotent để lỡ nhận lại cũng không hỏng dữ liệu.",
    "❌ Mấy câu kia sai vì: Hàng đợi RAM hay biến static sập máy là mất sạch, tăng consumer hay gọi peek() cũng chẳng giúp lưu bền vững."
  ],
  "c-008": [
    "✅ Hiểu nhanh: Cần lấp đầy đường ống BDP = 100 Mbps × 0,08 s = 8 triệu bit. Mỗi gói 1250 byte = 10.000 bit, chia ra đúng 800 gói đang bay.",
    "❌ Mấy câu kia sai vì: 80 hay 8000 gói bị lệch 10 lần do đổi nhầm đơn vị ms/Mbps hoặc quên × 8 bit/byte, còn 400 gói mới dùng một nửa băng thông."
  ],
  "c-009": [
    "✅ Hiểu nhanh: limitRate(100) điều tiết theo số lượng: xin trước 100 món, ăn gần hết (75%) lại xin tiếp theo lô để giới hạn lượng hàng đang chờ, tránh tràn RAM.",
    "❌ Mấy câu kia sai vì: Nó không giới hạn theo giây (100/s), không giới hạn số subscriber, và cũng không tự vứt bỏ phần tử sau số 100."
  ],
  "c-010": [
    "✅ Hiểu nhanh: DB chỉ có từng đó lõi CPU và tốc độ đĩa. Nhồi 500 kết nối vào chỉ làm tụi nó giành lock, giành CPU và context switch liên tục → chạy chậm hơn.",
    "❌ Mấy câu kia sai vì: JDBC không khóa cứng 50 kết nối, tăng pool chẳng làm sai cú pháp SQL và cũng không tự tắt autoCommit."
  ],
  "c-011": [
    "✅ Hiểu nhanh: SO_RCVBUF chỉnh dung lượng bộ đệm nhận (receive buffer) của socket nằm trong kernel, quyết định cửa sổ nhận TCP quảng bá cho đầu gửi.",
    "❌ Mấy câu kia sai vì: Buffer trong Java do app tự cấp, hàng đợi accept do backlog của listen() chỉnh, còn timeout recv() dùng SO_RCVTIMEO."
  ],
  "c-012": [
    "✅ Hiểu nhanh: Vị trí game cũ là bỏ nên gửi qua QUIC DATAGRAM không cần gửi lại cho lẹ; tin chat cần chắc chắn thì đẩy vào stream riêng để rớt gói không làm kẹt dữ liệu khác.",
    "❌ Mấy câu kia sai vì: Mở kết nối mới cho mỗi tin nhắn quá tốn bắt tay, còn nhét chung một stream sẽ gây nghẽn dây chuyền (head-of-line blocking)."
  ],
  "c-013": [
    "✅ Hiểu nhanh: Tải P2P chuẩn là chia mảnh kéo song song từ nhiều peer, ưu tiên mảnh hiếm (rarest-first), kiểm tra hash từng mảnh để chặn peer bẩn và chia sẻ lại mảnh đã có.",
    "❌ Mấy câu kia sai vì: Tải tuần tự từ một peer duy nhất vừa chậm vừa mất sạch lợi thế P2P, peer đó rớt mạng là tịt."
  ],
  "c-014": [
    "✅ Hiểu nhanh: Vì head == tail vừa có thể là rỗng vừa là đầy, nên hoặc chấp nhận bỏ trống 1 ô (sức chứa N−1), hoặc cho chỉ số tăng thẳng không quay vòng rồi lấy tail − head so với N.",
    "❌ Mấy câu kia sai vì: So null thiếu tin cậy, luôn coi là đầy thì khỏi dùng lúc đầu rỗng, còn đặt khóa riêng không giải được nhập nhằng chỉ số."
  ],
  "c-015": [
    "✅ Hiểu nhanh: NACK giống kiểu người nhận thấy hụt số thứ tự nào (vd nhận 105 sau 103, thiếu 104) thì réo ngay cho bên gửi gửi bù liền, khỏi mất công chờ hết giờ timeout.",
    "❌ Mấy câu kia sai vì: Báo đầy đệm là flow control, đóng phiên là FIN/CLOSE, còn NACK không dùng để hủy gói đã gửi."
  ],
  "c-016": [
    "✅ Hiểu nhanh: Chống bão retry cần kìm tổng số lần thử lại, giãn thời gian + ngẫu nhiên (backoff + jitter), từ chối bớt sớm (load shedding) và ngắt mạch (circuit breaker) cho server thở.",
    "❌ Mấy câu kia sai vì: Giảm timeout xuống 10 ms hay tăng số retry chỉ đổ thêm dầu vào lửa, còn tắt timeout làm luồng treo cứng tới chết."
  ],
  "c-017": [
    "✅ Hiểu nhanh: IMAP giữ thư và thư mục trên server để điện thoại, máy tính đồng bộ y chang nhau; còn POP3 chủ yếu kéo thư về cất trên máy cá nhân.",
    "❌ Mấy câu kia sai vì: Gửi thư là việc của SMTP, IMAP mới hỗ trợ thư mục còn POP3 không, và cả hai bản gốc đều không tự mã hóa."
  ],
  "c-018": [
    "✅ Hiểu nhanh: TLS 1.3 chống hạ cấp nhờ Finished xác thực toàn bộ bắt tay và server cài mã đánh dấu (sentinel) vào ServerHello.random khi bị ép xuống TLS 1.2.",
    "❌ Mấy câu kia sai vì: MITM tính lại được TCP checksum, chứng chỉ không tự thu hồi và độ trễ mạng không giúp phát hiện sửa gói."
  ],
  "c-019": [
    "✅ Hiểu nhanh: Thiếu happens-before khiến worker đọc mãi giá trị cũ trong cache CPU nên cần volatile hoặc AtomicBoolean; nếu worker đang kẹt ở accept()/read() thì phải đóng socket để nó thoát ra.",
    "❌ Mấy câu kia sai vì: JIT không bỏ vòng lặp kiểu đó và System.gc() cũng chẳng tạo ra visibility giữa các thread."
  ],
  "c-020": [
    "✅ Hiểu nhanh: WSDL là bản hợp đồng giữa server và client. Đổi logic mà không sửa WSDL thì client tạo code cũ gửi sai định dạng, gặp lỗi SOAP Fault vì lệch schema và gãy tích hợp.",
    "❌ Mấy câu kia sai vì: UDDI chỉ là danh bạ tra cứu dịch vụ chứ không có phép màu tự quét code sửa giùm file WSDL."
  ],
  "c-021": [
    "✅ Hiểu nhanh: TLS 1.3 mã hóa phần lớn bước bắt tay sau ServerHello (giấu luôn chứng chỉ) và chốt phiên bản qua extension supported_versions để qua mặt các thiết bị mạng cũ.",
    "❌ Mấy câu kia sai vì: TLS 1.3 đã khai tử RSA tĩnh (bắt buộc Forward Secrecy) và bỏ hẳn bước ChangeCipherSpec để chuyển mã hóa."
  ],
  "c-022": [
    "✅ Hiểu nhanh: ConcurrentHashMap được thiết kế riêng cho nhiều thread đọc ghi cùng lúc an toàn và nhanh (khóa mịn từng bucket/node), tránh race condition và lỗi hỏng bảng băm.",
    "❌ Mấy câu kia sai vì: TreeMap, LinkedHashMap đều không an toàn đa luồng, còn khóa String bất biến chẳng bảo vệ được cấu trúc bên trong HashMap."
  ],
  "c-023": [
    "✅ Hiểu nhanh: ICMPv4 chạy thẳng bên trong gói IP (payload của IP datagram) với trường Protocol = 1 theo chuẩn IANA, không cần bọc qua TCP hay UDP.",
    "❌ Mấy câu kia sai vì: Protocol = 6 là của TCP, còn ICMP hoàn toàn không dùng cổng (port) của UDP hay TCP."
  ],
  "c-024": [
    "✅ Hiểu nhanh: SO_PEERCRED cho phép server hỏi thẳng kernel danh tính (PID, UID, GID) của tiến trình đang nối UDS tới mình, đảm bảo chuẩn xác và không thể giả mạo.",
    "❌ Mấy câu kia sai vì: UDS không dùng chứng chỉ TLS, đường dẫn socket lấy bằng getpeername() và tùy chọn này không đếm byte."
  ],
  "c-025": [
    "✅ Hiểu nhanh: Virtual thread nhẹ chứ DB pool 20 chỗ vẫn là nút cổ chai thật. Cần dùng Semaphore/backpressure kìm số truy vấn cùng lúc lại và đặt timeout hợp lý.",
    "❌ Mấy câu kia sai vì: Tăng pool lên 10.000 sẽ đánh sập DB, virtual thread dùng JDBC bình thường và tắt timeout sẽ làm treo tràn bộ nhớ."
  ],
  "c-026": [
    "✅ Hiểu nhanh: Kết nối mới thì TCP + TLS 1.3 tốn 2 RTT (1 cho TCP, 1 cho TLS). QUIC gộp chung cả hai vào một lượt đầu tiên nên chỉ mất đúng 1 RTT.",
    "❌ Mấy câu kia sai vì: Không có chuyện TCP + TLS 1.3 nhanh hơn QUIC, còn 0-RTT của QUIC chỉ dùng khi nối lại kết nối cũ đã có khóa phiên."
  ],
  "c-027": [
    "✅ Hiểu nhanh: Unprivileged ICMP socket cho user thường chạy ping mà không cần quyền root, miễn GID nằm trong net.ipv4.ping_group_range và kernel tự giữ trường Identifier tránh đọc nhầm gói nhau.",
    "❌ Mấy câu kia sai vì: Kernel chặn tạo các gói ICMP tùy ý (như Time Exceeded), tự bóc IPv4 header khi nhận và tự tính luôn checksum."
  ],
  "c-028": [
    "✅ Hiểu nhanh: Gặp sóng tải IoT gấp 5 lần thì cần Kafka hứng tạm ở ngoài, giới hạn buffer RAM từng service khỏi sập OOM, và cho thiết bị retry giãn cách + ngẫu nhiên (backoff + jitter).",
    "❌ Mấy câu kia sai vì: Mở buffer RAM vô hạn ở gateway khi nghẽn sẽ ăn sạch bộ nhớ gây sập máy và mất hết log đang giữ."
  ],
  "c-029": [
    "✅ Hiểu nhanh: io_uring là cơ chế I/O bất đồng bộ tốc độ cao dùng cặp ring buffer chung với kernel, chính thức có mặt từ nhân Linux 5.1 (năm 2019).",
    "❌ Mấy câu kia sai vì: Bản 2.6 là thời epoll, 4.4 là trước khi io_uring ra đời, còn 6.8 mới hơn rất nhiều."
  ],
  "c-030": [
    "✅ Hiểu nhanh: Khi DB đổi sang node mới, pool cần validate để đá kết nối chết, đặt maxLifetime thay máu định kỳ và giảm TTL cache DNS của JVM để kịp nhận IP mới.",
    "❌ Mấy câu kia sai vì: Node cũ đã chết/đổi vai rồi, tăng timeout chờ 10 phút chỉ làm treo cứng toàn bộ ứng dụng."
  ],
  "c-031": [
    "✅ Hiểu nhanh: 20 Hz nghĩa là mỗi tick chỉ có 50 ms để xử lý; lố lên 80 ms sẽ bị dồn tick gây giật lag. Cần đo thống kê tìm chỗ nặng để tối ưu hoặc băm nhỏ việc qua nhiều tick.",
    "❌ Mấy câu kia sai vì: Nội suy phía client không cứu được server tụt nhịp, server không tự đuổi người chơi và tăng lên 60 Hz (16,7 ms/tick) càng kẹt nặng hơn."
  ],
  "c-032": [
    "✅ Hiểu nhanh: Event loop phục vụ hàng ngàn kết nối nên cấm được chặn. Dùng offer() để khỏi kẹt, thấy hàng đợi đầy thì gọi setAutoRead(false) để TCP tự bóp cửa sổ báo client gửi chậm lại.",
    "❌ Mấy câu kia sai vì: Gọi put() làm đứng cả event loop, hàng đợi vô hạn gây tràn RAM, còn bỏ qua thì mất trắng dữ liệu."
  ],
  "c-033": [
    "✅ Hiểu nhanh: SOAP bọc dữ liệu trong XML với đủ cặp thẻ đóng/mở lặp lại (Envelope, Header, Body) và namespace nên cồng kềnh hơn hẳn cú pháp khóa-giá trị gọn nhẹ của JSON.",
    "❌ Mấy câu kia sai vì: SOAP không mặc định mã hóa AES-256, không nhúng cả WSDL vào từng gói, và REST truyền dữ liệu có cấu trúc bình thường."
  ],
  "c-034": [
    "✅ Hiểu nhanh: RMI cho nhiều luồng chạy song song trên cùng một remote object ở server. Nếu có biến trạng thái chung mà không synchronized thì rất dễ xung đột dữ liệu (race condition).",
    "❌ Mấy câu kia sai vì: RMI Registry chỉ giúp tìm stub chứ không khóa hàm, và các client dùng chung một object chứ không tự nhân bản riêng."
  ],
  "c-035": [
    "✅ Hiểu nhanh: Q1 và Q2 đầy cùng lúc làm B chờ C, C chờ B gây deadlock vòng tròn. Cần bỏ put() chặn trong vòng, đổi sang offer có timeout hoặc kênh riêng không chặn.",
    "❌ Mấy câu kia sai vì: Dùng chung lock hay thêm thread vẫn tắc khi hai hàng đợi đầy, còn PriorityBlockingQueue thì không giới hạn dễ tràn RAM."
  ],
  "c-036": [
    "✅ Hiểu nhanh: Trong gRPC Java, server kiểm tra isReady() trước khi gửi và gắn setOnReadyHandler để chờ lúc đường truyền rảnh mới đẩy tiếp, tránh tràn RAM khi client đọc chậm.",
    "❌ Mấy câu kia sai vì: Gọi onNext() bừa gRPC không tự vứt đâu mà nhồi đầy RAM, tăng deadline không chỉnh tốc độ, còn unary thì mất tính chất stream."
  ],
  "c-037": [
    "✅ Hiểu nhanh: Byte Java có dấu (−128..127) nên giá trị từ 128 trở lên bị hiểu thành số âm làm sai thứ tự khoảng cách XOR. Cần ép không dấu (& 0xFF hoặc BigInteger(1, bytes)).",
    "❌ Mấy câu kia sai vì: SHA-1 chuẩn bài rồi, tăng k không sửa được lỗi so sánh, và đây là lỗi logic cục bộ chứ không phải mất gói UDP."
  ],
  "c-038": [
    "✅ Hiểu nhanh: Ghi vào mmap MAP_SHARED mới chỉ nằm trên RAM (page cache) và được OS xả xuống đĩa từ từ. Cần gọi msync(MS_SYNC) hoặc force() tại điểm commit để ép ghi thẳng xuống đĩa.",
    "❌ Mấy câu kia sai vì: MAP_PRIVATE không ghi ra file gốc, thêm RAM không chống mất điện, còn munmap() không đảm bảo xả dữ liệu xuống đĩa ngay."
  ],
  "c-039": [
    "✅ Hiểu nhanh: Chuẩn email MIME quy định tên header không phân biệt hoa thường và phải gộp dòng (unfold) trước khi đọc; multipart lồng nhau cần parse đệ quy và giải mã đúng charset của từng phần.",
    "❌ Mấy câu kia sai vì: Thứ tự các header trong email là tự do, Content-Type nằm đâu cũng được chứ không bắt buộc ở dòng đầu."
  ],
  "c-040": [
    "✅ Hiểu nhanh: Khi dính 3 dup ACK, Reno hạ cwnd còn một nửa rồi vào fast recovery chạy tiếp cho mượt; còn Tahoe cẩn thận thái quá, kéo tụt cwnd về 1 MSS chạy lại slow start.",
    "❌ Mấy câu kia sai vì: Tahoe vẫn có fast retransmit (chỉ không có fast recovery), còn Reno không giữ nguyên cwnd mà giảm một nửa."
  ],
  "c-041": [
    "✅ Hiểu nhanh: Đừng nhốt session trong RAM của từng server vì khi scale-in tắt máy là bay màu hết. Đưa session ra kho chung như Redis để server nào phục vụ cũng được.",
    "❌ Mấy câu kia sai vì: Tắt autoscale làm mất khả năng co giãn, kéo dài cookie hay dùng IP hash cũng vô ích khi con server giữ session đó bị tắt."
  ],
  "c-042": [
    "✅ Hiểu nhanh: MAIL FROM là địa chỉ trên \"phong bì\" SMTP dùng để trả thư lỗi (bounce) và check SPF; còn header From nằm trong ruột thư là tên người gửi hiện cho bạn đọc.",
    "❌ Mấy câu kia sai vì: Hai địa chỉ này không bắt buộc giống hệt nhau, header From không dùng để bounce và MAIL FROM thuộc SMTP chứ không phải IMAP."
  ],
  "c-043": [
    "✅ Hiểu nhanh: Khi mượn kết nối từ pool, kết nối mới dùng tức thì thì khỏi kiểm tra lại cho đỡ tốn RTT (chỉ check khi rảnh lâu), và phải đặt hạn chờ rõ ràng để quá tải thì báo lỗi ngay.",
    "❌ Mấy câu kia sai vì: Lúc nào cũng chạy SELECT 1 làm tốn gấp đôi lượt đi về, còn đẻ thêm kết nối vô hạn sẽ đánh sập DB."
  ],
  "c-044": [
    "✅ Hiểu nhanh: Chạy vòng lặp kiểm tra liên tục (spin) giúp phản ứng nhanh nhất mức nano giây vì khỏi tốn công nhờ OS đánh thức, nhưng đổi lại ngốn trọn 100% một lõi CPU kể cả lúc rảnh.",
    "❌ Mấy câu kia sai vì: Spin cực tốn CPU chứ không tiết kiệm, nhanh hơn futex rõ rệt, và nó không ngăn được ghi đè mất tin nếu producer chạy quá nhanh."
  ],
  "c-045": [
    "✅ Hiểu nhanh: Giữa các công đoạn phải đặt hàng đợi có giới hạn để kìm RAM, khi đầy thì ngừng đọc socket đẩy áp lực ngược về client qua TCP, và dùng Semaphore giới hạn số lượt gọi API ngoài.",
    "❌ Mấy câu kia sai vì: Đặt hàng đợi không giới hạn ở bước decode sẽ cắt đứt backpressure và nhanh chóng làm tràn RAM (OOM) khi API ngoài bị chậm."
  ],
  "c-046": [
    "✅ Hiểu nhanh: Cân bằng tải toàn cầu chuẩn dùng DNS thông minh (GSLB) trỏ về region gần và khỏe nhất, hoặc dùng Anycast để định tuyến BGP tự đưa khách tới điểm gần nhất.",
    "❌ Mấy câu kia sai vì: Nhồi qua một L7 proxy duy nhất dễ sập toàn mạng và đi đường vòng, còn DNS TTL dài chỉ làm chuyển vùng khi sự cố bị chậm theo."
  ],
  "c-047": [
    "✅ Hiểu nhanh: slice() chỉ tạo một \"cửa sổ nhìn\" mới trỏ chung vào vùng nhớ của buffer gốc (zero-copy, không tốn công chép byte) với cặp con trỏ đọc/ghi riêng biệt.",
    "❌ Mấy câu kia sai vì: Cần bản sao riêng thì dùng copy(), còn slice() không tạo buffer rỗng và cũng không giải phóng buffer khỏi pool."
  ],
  "c-048": [
    "✅ Hiểu nhanh: Kết nối từ pool thực chất là vỏ bọc (proxy). Gọi connection.close() chỉ là trả kết nối lại vào pool cho người sau xài tiếp, chứ không ngắt ống TCP thật tới DB.",
    "❌ Mấy câu kia sai vì: Kết nối vật lý chỉ đóng khi hết tuổi thọ hoặc hỏng hóc, và close() không hủy cả pool hay đánh dấu lỗi."
  ],
  "c-049": [
    "✅ Hiểu nhanh: Thay vì xả ồ ạt một cục dễ làm tràn bộ đệm router giữa đường, pacing rải đều các gói tin theo nhịp cwnd/RTT giúp dòng chảy mượt mà và giảm hẳn mất gói.",
    "❌ Mấy câu kia sai vì: Pacing không làm gọn header TCP, không bỏ qua việc gửi ACK và chẳng liên quan gì đến độ dài sequence number."
  ],
  "c-050": [
    "✅ Hiểu nhanh: RMI mặc định gửi văn bản rõ qua TCP rất dễ bị nghe lén. Ra Internet công cộng phải tự bọc RMISocketFactory dùng SSL/TLS để mã hóa toàn bộ đường truyền.",
    "❌ Mấy câu kia sai vì: Tắt SecurityManager, tải class từ mọi URL hay mở toang cổng 1099 không giới hạn IP đều chỉ rước thêm lỗ hổng bảo mật."
  ],
  "c-051": [
    "✅ Hiểu nhanh: Chống chết lẻ ở tầng LB thì phải chạy dự phòng: hoặc cặp active-passive dùng chung IP trôi (VRRP/keepalived), hoặc dựng nhiều LB chạy song song sau DNS/Anycast/ECMP.",
    "❌ Mấy câu kia sai vì: Tăng cấu hình hay giảm backend không cứu được khi máy LB duy nhất bị sập nguồn, còn sticky session không tạo dự phòng cho LB."
  ],
  "c-052": [
    "✅ Hiểu nhanh: Java dùng PKIX lần chuỗi chứng chỉ lên Root CA trong truststore; thiếu CA gốc hoặc chứng chỉ trung gian là đứt chuỗi nên báo lỗi ngay.",
    "❌ Mấy câu kia sai vì: lệch cipher hay TLS báo lỗi handshake/protocol, còn firewall chặn port 443 gây timeout trước khi kiểm tra chứng chỉ."
  ],
  "c-053": [
    "✅ Hiểu nhanh: Chip di động rẻ/cũ hay thiếu tăng tốc AES-NI, nên ChaCha20-Poly1305 dùng phép cộng-xoay-XOR chạy phần mềm nhanh và đỡ hao pin hơn.",
    "❌ Mấy câu kia sai vì: ChaCha20 vẫn dùng khóa 256-bit bằng AES-256, vẫn trao đổi khóa lúc handshake và cần nonce riêng cho mỗi record."
  ],
  "c-054": [
    "✅ Hiểu nhanh: Thông điệp SOAP như phong bì XML: Envelope bọc ngoài cùng, Body chứa dữ liệu chính, còn sự cố được đặt vào thẻ Fault.",
    "❌ Mấy câu kia sai vì: Header là phần tùy chọn (chỉ dùng khi cần thêm metadata bảo mật, định tuyến), không bắt buộc phải có."
  ],
  "c-055": [
    "✅ Hiểu nhanh: SOAP hay đi qua HTTP/HTTPS nhất vì sẵn mô hình hỏi-đáp và dễ lọt qua firewall cổng 80/443.",
    "❌ Mấy câu kia sai vì: FTP dùng truyền file, Telnet mở dòng lệnh từ xa, SNMP để giám sát mạng — không phải kênh truyền của SOAP."
  ],
  "c-056": [
    "✅ Hiểu nhanh: Chọn maxPoolSize phải dựa vào sức gánh của DB (CPU/I/O), chia cho số instance app và thời gian giữ kết nối mỗi request.",
    "❌ Mấy câu kia sai vì: tổng số tài khoản đã đăng ký không phản ánh số người dùng bấm cùng lúc, nên không quyết định cỡ pool."
  ],
  "c-057": [
    "✅ Hiểu nhanh: Consistent hashing xếp node và key lên vòng tròn: thêm/bớt node chỉ ảnh hưởng vùng lân cận và client tự tính được node giữ key.",
    "❌ Mấy câu kia sai vì: ít node vẫn lệch tải nên vẫn cần vnode, và kỹ thuật này chỉ chia vùng chứ không thay thế replication dữ liệu."
  ],
  "c-058": [
    "✅ Hiểu nhanh: TLS 1.3 khôi phục phiên bằng PSK: lần đầu server cấp vé NewSessionTicket, lần sau client đưa ra là rút gọn handshake.",
    "❌ Mấy câu kia sai vì: server không bao giờ đưa private key cho client, gửi lại cả chuỗi chứng chỉ là bắt tay mới, và không dùng chung khóa cho mọi người."
  ],
  "c-059": [
    "✅ Hiểu nhanh: Khi thiếu file .class lúc gọi RMI từ xa, RMIClassLoader sẽ tự động tải bytecode từ URL codebase về chạy.",
    "❌ Mấy câu kia sai vì: SecurityManager kiểm soát quyền bảo mật, UnicastRemoteObject export đối tượng từ xa, còn Naming tra cứu Registry."
  ],
  "c-060": [
    "✅ Hiểu nhanh: Trong io_uring, lệnh có thể xong lệch thứ tự; muốn fsync chạy sau write phải nối bằng IOSQE_IO_LINK hoặc đợi CQE của write xong mới gửi fsync.",
    "❌ Mấy câu kia sai vì: gửi chung không link thì fsync có thể chạy trước, do kernel không cam kết hoàn thành SQE đúng thứ tự."
  ],
  "c-061": [
    "✅ Hiểu nhanh: Tự kiểm tra chứng chỉ server cần soi đủ 3 điểm: chuỗi chữ ký về Root CA tin cậy, hạn dùng/thu hồi, và tên miền khớp SAN cùng EKU serverAuth.",
    "❌ Mấy câu kia sai vì: chỉ cần độ dài khóa đạt chuẩn an toàn tối thiểu (như RSA ≥ 2048 bit), không bao giờ đòi khóa lớn nhất có thể."
  ],
  "c-062": [
    "✅ Hiểu nhanh: /health cho LB kiểm tra nên phải nhẹ và phản hồi nhanh, báo đúng trạng thái đang khởi động/drain và hạn chế truy cập ngoài.",
    "❌ Mấy câu kia sai vì: /health bị gọi liên tục; nếu query nặng toàn bộ DB sẽ kéo sập cả DB lẫn dàn backend."
  ],
  "c-063": [
    "✅ Hiểu nhanh: Trong Chord, successor giữ vòng đúng, finger table chỉ là đường tắt; chưa cập nhật thì đi nhiều hop hơn chút chứ vẫn đúng node.",
    "❌ Mấy câu kia sai vì: lookup không lỗi, không sai node hay lặp vô hạn do successor vẫn đúng, chỉ chậm hơn tới khi fix_fingers cập nhật."
  ],
  "c-064": [
    "✅ Hiểu nhanh: Đủ bộ 3 theo đề gồm: WS-ReliableMessaging (đúng thứ tự, không mất), WS-Addressing (định tuyến động) và WS-Security (ký số, mã hóa).",
    "❌ Mấy câu kia sai vì: WS-Policy chỉ nêu chính sách, UDDI/WSDL chỉ đăng ký và mô tả dịch vụ, HTTPS chỉ bảo mật từng chặng chứ không giữ thứ tự gói."
  ],
  "c-065": [
    "✅ Hiểu nhanh: Ring buffer là mảng kích thước cố định, con trỏ đọc/ghi tới cuối mảng thì quay vòng về đầu như đồng hồ, khỏi cấp phát lại RAM.",
    "❌ Mấy câu kia sai vì: danh sách liên kết cấp node mới, mảng tự nhân đôi kích thước hay bảng băm theo khóa đều là cấu trúc khác."
  ],
  "c-066": [
    "✅ Hiểu nhanh: Soi buffer pool cần đo RAM đã cấp so với đang dùng (bắt rò rỉ) và số huge allocation vượt cỡ lọt ra ngoài pool (gây nặng GC).",
    "❌ Mấy câu kia sai vì: hệ điều hành hay số core CPU phía máy client không phản ánh gì việc quản lý bộ nhớ bên trong server."
  ],
  "c-067": [
    "✅ Hiểu nhanh: io_uring sáng giá nhất khi gom cực nhiều I/O nhỏ đỡ tốn syscall, queue sâu trên NVMe, hoặc gộp cả mạng + file vào chung một event loop.",
    "❌ Mấy câu kia sai vì: chỉ đọc một file cấu hình nhỏ lúc khởi động thì dùng read() thường là gọn, lập ring buffer không bõ công."
  ],
  "c-068": [
    "✅ Hiểu nhanh: wsimport hay wsdl2java đọc file hợp đồng WSDL rồi tự sinh sẵn mã stub/skeleton cho client và server khỏi phải tự viết tay.",
    "❌ Mấy câu kia sai vì: mấy công cụ này không mã hóa gói tin khi truyền, không tự đăng ký lên UDDI và cũng không đổi WSDL sang JSON Schema."
  ],
  "c-069": [
    "✅ Hiểu nhanh: Graceful shutdown khi nhận SIGTERM là báo readiness fail để LB rút khỏi pool, xử lý nốt request đang dở rồi mới thoát hẳn.",
    "❌ Mấy câu kia sai vì: thoát ngay làm đứt kết nối đang chạy, tắt health check mà vẫn nhận request mới là vô lý, còn restart không phải tắt máy."
  ],
  "c-070": [
    "✅ Hiểu nhanh: CoDel chống bufferbloat bằng cách đo thời gian gói nằm chờ trong queue; kẹt quá ngưỡng target suốt một interval là drop/mark ngay.",
    "❌ Mấy câu kia sai vì: đếm số gói cố định là kiểu tail-drop cũ, còn CoDel tự đo cục bộ chứ không dựa vào báo mất gói từ sender hay MTU."
  ],
  "c-071": [
    "✅ Hiểu nhanh: Selective Repeat dùng đệm hứng gói đến trước để ghép lại, còn Go-Back-N đơn giản hơn nên chỉ cần 1 timer cho gói cũ nhất chưa ACK.",
    "❌ Mấy câu kia sai vì: Go-Back-N vứt luôn gói sai thứ tự chứ không đệm/ACK lẻ, và Selective Repeat chỉ gửi lại đúng gói mất nên đỡ tốn băng thông hơn."
  ],
  "c-072": [
    "✅ Hiểu nhanh: Từ Python 3.7, gọi asyncio.run(main()) là cách chuẩn để tự tạo event loop, chạy coroutine chính rồi dọn dẹp gọn gàng.",
    "❌ Mấy câu kia sai vì: coroutine không có hàm .run(), get_event_loop().forever không tồn tại, còn đẩy vào Thread thì coroutine không tự chạy."
  ],
  "c-073": [
    "✅ Hiểu nhanh: Major page fault chậm vì phải đọc từ đĩa lên, còn minor fault trang đã nằm sẵn trong page cache (RAM), chỉ cần nối bảng trang là xong.",
    "❌ Mấy câu kia sai vì: không phải phân biệt theo 32/64-bit, minor fault là chuyện thường không làm crash app, và tốc độ RAM với đĩa khác hẳn nhau."
  ],
  "c-074": [
    "✅ Hiểu nhanh: UDP không tự báo mất gói nên ta gọi setSoTimeout(ms) giới hạn giờ chờ cho receive(), hết giờ thì bắt SocketTimeoutException để gửi lại.",
    "❌ Mấy câu kia sai vì: đóng/mở socket làm mất cổng, receive() không trả độ dài 0 khi hết giờ, và packet cỡ 0 vẫn chặn chờ gói tới."
  ],
  "c-075": [
    "✅ Hiểu nhanh: Gặp 3 dupACK trong TCP Reno thì vào Fast Recovery (không về Slow Start): ssthresh = 20 ÷ 2 = 10, rồi cộng 3 gói đã thoát mạng thành cwnd = 13.",
    "❌ Mấy câu kia sai vì: tụt cwnd = 1 vào Slow Start là khi bị RTO timeout, còn mấy số kia là do tính nhầm ngưỡng hoặc quên cộng 3."
  ],
  "c-076": [
    "✅ Hiểu nhanh: Chỉ nên báo động khi có thread xếp hàng chờ lâu (pending > 0) hoặc số lỗi connection timeout tăng — dấu hiệu pool sắp nghẽn.",
    "❌ Mấy câu kia sai vì: còn kết nối idle, tạo kết nối mới hay số active nhỏ hơn max đều là trạng thái bình thường của pool khỏe."
  ],
  "c-077": [
    "✅ Hiểu nhanh: MAP_PRIVATE dùng copy-on-write: đọc thì xài chung, hễ ghi là tách trang riêng trong RAM, file gốc giữ nguyên và tiến trình khác không thấy.",
    "❌ Mấy câu kia sai vì: ghi thẳng ra file cho mọi người thấy là MAP_SHARED; vùng này vẫn cho ghi (không EPERM) và munmap() không lưu ngược về file."
  ],
  "c-078": [
    "✅ Hiểu nhanh: WSDL viết tắt của Web Services Description Language — file XML mô tả dịch vụ SOAP có những hàm nào và kiểu dữ liệu ra sao.",
    "❌ Mấy câu kia sai vì: các tên Data Layer, Standard Definition hay Directory Listing đều là tên chế thêm, dễ nhầm sang tầng dữ liệu hoặc UDDI."
  ],
  "c-079": [
    "✅ Hiểu nhanh: Mở kết nối DB mới tốn ở bước bắt tay mạng (TCP/TLS) và khởi tạo phía DB (xác thực user, cấp session hoặc fork process như PostgreSQL).",
    "❌ Mấy câu kia sai vì: driver JDBC chỉ JIT theo vòng đời app chứ không dịch lại từng kết nối, và mở kết nối tuyệt đối không tạo lại bảng."
  ],
  "c-080": [
    "✅ Hiểu nhanh: Dựng HTTPS bằng SSLServerSocket cần nạp keystore vào SSLContext, chỉ bật TLS 1.2/1.3 cho an toàn và chia thread pool vì I/O kiểu blocking.",
    "❌ Mấy câu kia sai vì: setNeedClientAuth(true) là ép xác thực hai chiều (mTLS - đòi client nộp chứng chỉ), HTTPS thường không bắt buộc."
  ],
  "c-081": [
    "✅ Hiểu nhanh: Giao thức nhận mail mã hóa TLS ngay từ đầu (IMAPS, POP3S) dùng cặp port chuẩn lần lượt là 993 và 995.",
    "❌ Mấy câu kia sai vì: 143/110 là IMAP/POP3 chưa mã hóa (hoặc STARTTLS), 465/587 là của gửi thư SMTP, còn 443/8443 là web HTTPS."
  ],
  "c-082": [
    "✅ Hiểu nhanh: Muốn thử bản mới cho 5% người dùng mà không bị đổi qua lại, cứ băm (hash) user ID hoặc cookie để ghim cứng họ vào đúng một bản.",
    "❌ Mấy câu kia sai vì: chia ngẫu nhiên hay least connections làm user F5 là nhảy bản, còn DNS TTL ngắn bị cache nên sai tỷ lệ và không ghim được."
  ],
  "c-083": [
    "✅ Hiểu nhanh: Java RMI là công nghệ tiên phong đưa lập trình hướng đối tượng phân tán vào Java, mở đường cho EJB, Web Services và RPC hiện đại.",
    "❌ Mấy câu kia sai vì: RMI ra đời rất sớm trước REST/gRPC, nay đã bị thay thế nhiều, và bản chất nó gọi qua mạng chứ không chỉ cục bộ."
  ],
  "c-084": [
    "✅ Hiểu nhanh: Đường cong CUBIC quanh Wmax hình chữ S nằm ngang: gần Wmax thì tăng chậm lại (lõm) cho ổn định, qua rồi không mất gói lại tăng nhanh (lồi) dò băng thông.",
    "❌ Mấy câu kia sai vì: tăng tuyến tính đều là của TCP Reno, còn đứng im mãi hay tự giảm khi vượt Wmax sẽ bỏ lỡ băng thông mới."
  ],
  "c-085": [
    "✅ Hiểu nhanh: DMARC bắt SPF hoặc DKIM phải pass và khớp domain với header From (alignment), kèm chính sách none/quarantine/reject và gửi báo cáo.",
    "❌ Mấy câu kia sai vì: DMARC không mã hóa nội dung thư, không thay thế mà dựa trên SPF/DKIM, và không liên quan đến kích thước thư."
  ],
  "c-086": [
    "✅ Hiểu nhanh: Đánh giá flow control phải theo dõi độ dài hàng đợi cùng độ trễ theo thời gian, và tăng dần producer để thử xem backpressure có kích hoạt đúng không.",
    "❌ Mấy câu kia sai vì: chỉ đo lúc tải thấp thì chẳng chạm ngưỡng quá tải, còn bỏ qua message bị drop sẽ đánh giá sai độ tin cậy."
  ],
  "c-087": [
    "✅ Hiểu nhanh: Đây là thread starvation deadlock: 10 thread đều ôm future.get() chờ subtask nên hết thread chạy subtask; cần tách pool hoặc dùng CompletableFuture.",
    "❌ Mấy câu kia sai vì: tăng hàng đợi vô hạn vẫn treo vì không có thread lấy việc ra chạy, còn thêm synchronized chỉ làm kẹt khóa thêm."
  ],
  "c-088": [
    "✅ Hiểu nhanh: Muốn ngủ 1 giây mà không chặn event loop của asyncio, phải dùng await asyncio.sleep(1) để nhường quyền cho coroutine khác chạy.",
    "❌ Mấy câu kia sai vì: time.sleep hay Event.wait sẽ khóa cứng OS thread của event loop, còn thiếu await thì sleep() chỉ tạo object chứ không chạy."
  ],
  "c-089": [
    "✅ Hiểu nhanh: Gom batch tăng throughput nhờ chia nhỏ phí mạng/ghi DB cho cả lô, và nhớ đặt trần kích thước lẫn timeout tối đa để khỏi ngâm lâu.",
    "❌ Mấy câu kia sai vì: gom lô làm tin đến trước phải đợi thêm (tăng độ trễ), và nếu không có timeout thì lúc ít tin dữ liệu sẽ nằm kẹt mãi."
  ],
  "c-090": [
    "✅ Hiểu nhanh: Cảm biến gửi 1.000 tin/s mà dashboard chỉ vẽ 10 lần/s (chu kỳ 100 ms), nên cứ sample/throttle lấy 1 giá trị đại diện mỗi 100 ms là gọn.",
    "❌ Mấy câu kia sai vì: vẽ hết 1.000 tin/s làm đơ trình duyệt, màn hình thường không render nổi 1.000 fps, còn chặn cảm biến gây mất dữ liệu."
  ],
  "c-091": [
    "✅ Hiểu nhanh: Tải response ngắn vài chục KB phụ thuộc chủ yếu số vòng RTT: dùng IW10 để gửi nhiều ngay vòng đầu và giữ kết nối (keep-alive/HTTP2) đỡ bắt tay lại.",
    "❌ Mấy câu kia sai vì: luồng ngắn kết thúc trước khi BBR kịp dò mạng, còn đẩy đệm nhận lên 64 MB cho vài chục KB chỉ lãng phí RAM."
  ],
  "c-092": [
    "✅ Hiểu nhanh: Theo định luật Little (L = λ × W): 1000 req/s × 0,02 s (20 ms) = trung bình có khoảng 20 kết nối đang active.",
    "❌ Mấy câu kia sai vì: các số 2, 50 hay 1000 là do đổi nhầm đơn vị mili-giây sang giây hoặc chia ngược giữa λ và W."
  ],
  "c-093": [
    "✅ Hiểu nhanh: Mặc định RMI đi qua TCP không mã hóa; muốn bọc bảo mật TLS/SSL thì thay thế cơ chế socket bằng RMISocketFactory (như SslRMIClientSocketFactory).",
    "❌ Mấy câu kia sai vì: RMIClassLoader để nạp class từ xa, ObjectOutputStream chỉ tuần tự hóa byte, còn NamingContext là dịch vụ đặt tên."
  ],
  "c-094": [
    "✅ Hiểu nhanh: IPC siêu nhanh cùng máy cần shared-memory ring buffer SPSC có sequence number, căn cache line tránh false sharing và heartbeat soi consumer chết.",
    "❌ Mấy câu kia sai vì: TCP loopback vẫn phải qua tầng mạng kernel, tốn syscall và copy bộ nhớ nên chậm hơn shared memory rất nhiều."
  ],
  "c-095": [
    "✅ Hiểu nhanh: MTA tìm server nhận thư bằng cách tra bản ghi DNS MX của domain (ưu tiên số nhỏ), nếu không có MX mới fallback sang bản ghi A/AAAA.",
    "❌ Mấy câu kia sai vì: không gửi theo IP cứng, WHOIS chỉ chứa thông tin chủ sở hữu miền, còn broadcast nội bộ không đi ra Internet được."
  ],
  "c-096": [
    "✅ Hiểu nhanh: Syscall io_uring_enter là lời gọi chính để vừa submit các SQE đã chuẩn bị cho kernel, vừa chờ tối thiểu một số kết quả CQE trả về.",
    "❌ Mấy câu kia sai vì: tạo ring là io_uring_setup, đăng ký file/buffer là io_uring_register, còn đóng ring thì dùng close()."
  ],
  "c-097": [
    "✅ Hiểu nhanh: Khi dung lượng N là lũy thừa của 2, dùng phép bitwise i & (N − 1) cho kết quả y hệt phép chia lấy dư i % N nhưng nhanh hơn nhiều.",
    "❌ Mấy câu kia sai vì: i ÷ N ra số vòng đã quay, còn i × N hay dịch phải N bit đều tính sai vị trí ngoài khoảng [0, N − 1]."
  ],
  "c-098": [
    "✅ Hiểu nhanh: sendfile đi tắt trong kernel nên mất lợi thế nếu app cần nén/sửa dữ liệu, mã hóa TLS ở user space, hoặc file quá nhỏ khiến phí syscall lấn át.",
    "❌ Mấy câu kia sai vì: gửi file tĩnh lớn qua HTTP không mã hóa lại chính là trường hợp lý tưởng nhất để sendfile phát huy zero-copy."
  ],
  "c-099": [
    "✅ Hiểu nhanh: Tăng batch.size và linger.ms giống gom đầy xe mới chạy: throughput tăng lên nhưng tin đến sớm phải đợi thêm nên tăng độ trễ.",
    "❌ Mấy câu kia sai vì: throughput tăng chứ không giảm, mất dữ liệu phụ thuộc acks/retries, còn số partition do thiết kế chia tải quyết định."
  ],
  "c-100": [
    "✅ Hiểu nhanh: Passive health check là giám sát bị động: LB dựa thẳng vào kết quả lưu lượng thật (lỗi, timeout) để đánh dấu backend hỏng mà không gửi gói thử.",
    "❌ Mấy câu kia sai vì: ping ICMP định kỳ là active health check, kiểm config chỉ chạy lúc khởi động, còn backend tự tắt là tự vệ của riêng nó."
  ],
  "c-101": [
    "✅ Hiểu nhanh: NORM (RFC 5740) là giao thức multicast tin cậy: ai thiếu gói thì gửi NACK báo lại (tránh bão ACK về nguồn), kết hợp mã sửa lỗi FEC.",
    "❌ Mấy câu kia sai vì: NORM không phải định tuyến liên AS, không phải TCP chạy multicast (TCP chỉ 1-1), và không phải cơ chế IGMP."
  ],
  "c-102": [
    "✅ Hiểu nhanh: Lệnh ngắn chạy được còn scp file lớn treo là do PMTUD black hole: gói DF = 1 bị rớt im lặng vì firewall chặn ICMP Fragmentation Needed.",
    "❌ Mấy câu kia sai vì: SSH luôn dùng TCP không chuyển UDP, TTL chỉ giảm 1 mỗi hop bất kể cỡ gói, và DF = 1 cấm phân mảnh nên không ghép sai."
  ],
  "c-103": [
    "✅ Hiểu nhanh: UDS chạy thẳng trong nhân cùng một máy nên không rớt gói; SOCK_DGRAM trên UDS vừa giữ ranh giới từng tin vừa tin cậy, đúng thứ tự.",
    "❌ Mấy câu kia sai vì: Không mất gói như UDP, không gộp luồng như SOCK_STREAM, và dùng sendto() là gửi được ngay không cần connect()."
  ],
  "c-104": [
    "✅ Hiểu nhanh: BEP 42 ép node ID phải băm từ IP thật, nên kẻ xấu có 1–2 IP không thể tự đẻ hàng loạt ID đứng vây quanh mục tiêu (chống Sybil/eclipse).",
    "❌ Mấy câu kia sai vì: DHT vẫn tìm theo XOR chứ không theo IP, không phải cách xuyên NAT, và ID phải công khai để người khác kiểm tra."
  ],
  "c-105": [
    "✅ Hiểu nhanh: Nén ảnh là việc thuần CPU. Máy 8 core chỉ chạy tối đa 8 việc thật sự cùng lúc, virtual thread không đẻ thêm nhân nên throughput gần như không đổi.",
    "❌ Mấy câu kia sai vì: Tạo cả ngàn virtual thread không tăng sức mạnh CPU để tăng tốc hay giảm trễ, nhưng vẫn chạy được chứ không gây lỗi."
  ],
  "c-106": [
    "✅ Hiểu nhanh: Base64 làm file phình ~33% và tốn CPU. Dùng MTOM tách file nhị phân gửi thô riêng, XML chỉ giữ thẻ tham chiếu nên đỡ nặng và nhanh hẳn.",
    "❌ Mấy câu kia sai vì: Telnet không thay SOAP được, mở rộng SOAP Header không giải quyết payload, còn nén ZIP vẫn tốn công Base64 trước đó."
  ],
  "c-107": [
    "✅ Hiểu nhanh: Chứng chỉ X.509 giống như căn cước công dân của server: gắn tên miền với public key và có chữ ký của CA uy tín để client kiểm tra khỏi gặp hàng giả.",
    "❌ Mấy câu kia sai vì: Private key tuyệt đối giữ kín không bao giờ nhét vào cert, còn khóa phiên và cipher suite được thỏa thuận lúc bắt tay TLS."
  ],
  "c-108": [
    "✅ Hiểu nhanh: Client sập ngang thì server vẫn ôm danh sách stub cũ. Lúc gọi callback sẽ dính lỗi kết nối, lâu dần tích tụ gây rò rỉ bộ nhớ nếu không dọn.",
    "❌ Mấy câu kia sai vì: Một client chết không làm server tự xóa dữ liệu, không làm RMI Registry chặn client khác và cũng không tự đổi sang REST."
  ],
  "c-109": [
    "✅ Hiểu nhanh: Mạng DHT toàn node lạ hay ra vào liên tục nên phải: tự mã hóa trước khi gửi, sao lưu sang k node gần nhất + đăng lại định kỳ, và lấy hash nội dung làm key để phát hiện bị sửa.",
    "❌ Mấy câu kia sai vì: Cho ai cũng tự ý ghi đè value không cần chữ ký thì dữ liệu bị phá sạch ngay."
  ],
  "c-110": [
    "✅ Hiểu nhanh: head và tail nằm chung cache line 64 byte khiến 2 core tranh nhau làm mất hiệu lực cache liên tục (false sharing). Cần căn chỉnh tách mỗi biến sang 1 cache line riêng.",
    "❌ Mấy câu kia sai vì: SPSC vốn không dùng mutex, còn tăng dung lượng buffer hay đổi huge page đều không tách được 2 biến ra."
  ],
  "c-111": [
    "✅ Hiểu nhanh: Thấy bên nhận gửi lặp 3 duplicate ACK cho cùng một số seq là biết chắc gói đó đã rớt giữa đường, TCP gửi lại luôn khỏi đợi timeout.",
    "❌ Mấy câu kia sai vì: Hết RTO 1 lần đã gửi lại rồi, gói FIN để đóng kết nối, còn RTT vượt SRTT chỉ là trễ dao động bình thường."
  ],
  "c-112": [
    "✅ Hiểu nhanh: Đi từ code Java (gắn @WebService) rồi tự sinh ra file WSDL gọi là hướng Bottom-up (Java-first) — đi từ dưới code lên hợp đồng.",
    "❌ Mấy câu kia sai vì: Top-down là viết WSDL trước rồi mới sinh code Java, Middle-out không phải chuẩn JAX-WS, và cả hai hướng đều dùng tốt."
  ],
  "c-113": [
    "✅ Hiểu nhanh: Bảo vệ UDS chuẩn là: đặt file socket trong thư mục riêng cho group admin, check UID qua SO_PEERCRED, và thử connect kiểm tra trước khi xóa file socket cũ bị treo (ECONNREFUSED).",
    "❌ Mấy câu kia sai vì: Abstract namespace không tạo file thật trên ổ đĩa nên không thể dùng chmod phân quyền."
  ],
  "c-114": [
    "✅ Hiểu nhanh: Bình thường read/write phải bê dữ liệu từ kernel lên user space rồi bê ngược xuống rất tốn sức. splice() đẩy thẳng trong kernel (zero-copy) nên cực nhanh.",
    "❌ Mấy câu kia sai vì: splice() chỉ vận chuyển dữ liệu thô chứ không mã hóa, không tự nén, và chỉ nối các fd trên cùng một máy."
  ],
  "c-115": [
    "✅ Hiểu nhanh: Check TCP chỉ biết cổng đang mở chứ không biết app bên trong đang lỗi 500. Phải dùng HTTP health check gọi thẳng endpoint để soi mã trả về (200 hay 500).",
    "❌ Mấy câu kia sai vì: Chỉnh interval hay timeout vẫn chỉ check tầng TCP, còn đổi sang round-robin cũng không gạt được node lỗi ra ngoài."
  ],
  "c-116": [
    "✅ Hiểu nhanh: ACK hay rớt thì gói ACK sau phải gánh hộ gói trước (cumulative ACK), kèm SACK báo các khúc đã nhận và thỉnh thoảng nhắc lại trạng thái ACK để bên gửi không bị kẹt chờ.",
    "❌ Mấy câu kia sai vì: Dùng Stop-and-Wait gửi từng gói một sẽ làm mạng chậm rì và mất ACK lại phải gửi thừa cả đống dữ liệu."
  ],
  "c-117": [
    "✅ Hiểu nhanh: socketpair tạo luôn một đôi socket ẩn danh nối sẵn vào nhau, nói chuyện 2 chiều thoải mái. Hay gọi trước fork() để tiến trình cha con chat qua lại.",
    "❌ Mấy câu kia sai vì: Cặp này không gắn đường dẫn file, không truyền 1 chiều như pipe(), và đã kết nối sẵn rồi chứ không phải chưa kết nối."
  ],
  "c-118": [
    "✅ Hiểu nhanh: Hàng đợi gửi phình quá ngưỡng high water mark nên isWritable() về false. Handler cần tạm ngừng ghi, đợi xả bớt rồi nhận sự kiện channelWritabilityChanged.",
    "❌ Mấy câu kia sai vì: Đây là cảnh báo đầy bộ đệm chống tràn RAM, không phải kết nối đóng, lỗi checksum hay chế độ chỉ đọc."
  ],
  "c-119": [
    "✅ Hiểu nhanh: RMI dùng kiểu đóng gói đối tượng riêng của Java (Java serialization), nên chỉ Java nói chuyện được với Java, ngôn ngữ khác không đọc nổi.",
    "❌ Mấy câu kia sai vì: RMI truyền được object phức tạp (Serializable), chạy tốt trên Linux và sinh ra để gọi qua mạng nhiều máy."
  ],
  "c-120": [
    "✅ Hiểu nhanh: Cần dùng tbf/netem bóp băng thông + tạo trễ để có nút cổ chai thật, chạy iperf3 -C chọn từng thuật toán và ping song song để đo bufferbloat.",
    "❌ Mấy câu kia sai vì: Nếu thả lỏng băng thông và loss 0% thì không tạo ra nghẽn hay hàng đợi để so sánh."
  ],
  "c-121": [
    "✅ Hiểu nhanh: RMI giống gọi điện: gọi xong phải chờ trả lời (đồng bộ). Message queue giống gửi vào hộp thư: thả tin vào hàng đợi rồi chạy tiếp (bất đồng bộ).",
    "❌ Mấy câu kia sai vì: Message queue sinh ra để nối nhiều dịch vụ phân tán, còn RMI vốn là gọi hàm đồng bộ."
  ],
  "c-122": [
    "✅ Hiểu nhanh: Cách khôn ngoan nhất là giữ lõi Java đang chạy ổn, rồi bọc thêm lớp API trung lập như REST hoặc gRPC ở ngoài để Python và Node.js gọi vào dễ dàng.",
    "❌ Mấy câu kia sai vì: Đập đi viết lại sang Java hay bắt Python/Node tự code lại giao thức RMI đều quá tốn kém, còn cắt kết nối thì hệ thống tê liệt."
  ],
  "c-123": [
    "✅ Hiểu nhanh: Từ Linux 2.6.19 tới nay, CUBIC là mặc định vì nó tăng cửa sổ theo hàm bậc ba, tận dụng mạng băng thông lớn + trễ cao ngon hơn Reno nhiều.",
    "❌ Mấy câu kia sai vì: Reno là đồ cũ tăng chậm, BBR phải tự bật thủ công mới chạy, còn Vegas không dùng làm mặc định."
  ],
  "c-124": [
    "✅ Hiểu nhanh: Để mail server an toàn phải: bắt buộc TLS trước khi đăng nhập (AUTH), chặn/khóa khi gõ sai pass nhiều lần, và ký DKIM + cấu hình SPF, DMARC chống giả mạo tên miền.",
    "❌ Mấy câu kia sai vì: Lưu mật khẩu dạng chữ rõ (plaintext) là tối kỵ, lộ database phát là mất sạch tài khoản ngay."
  ],
  "c-125": [
    "✅ Hiểu nhanh: Gói 5 nhận rồi thì vứt bản trùng đi để app không đọc lặp, nhưng vẫn phải gửi lại ACK vì có thể gói ACK lúc nãy rớt mất nên bên gửi mới gửi lại.",
    "❌ Mấy câu kia sai vì: Im lặng không ACK thì bên gửi cứ gửi lại mãi, giao trùng lên app sẽ hỏng dữ liệu, còn gửi NACK lại khiến họ tưởng mất gói."
  ],
  "c-126": [
    "✅ Hiểu nhanh: Muốn hóng multicast 239.1.1.1:5000 phải mở UDP socket, bind vào port 5000 rồi gọi setsockopt IP_ADD_MEMBERSHIP để báo router đẩy gói nhóm đó về.",
    "❌ Mấy câu kia sai vì: Tự gửi gói tới địa chỉ nhóm không giúp đăng ký nhận, còn IP_MULTICAST_TTL chỉ dùng cho bên gửi để giới hạn số bước nhảy."
  ],
  "c-127": [
    "✅ Hiểu nhanh: Trong công thức W_cubic(t) = C(t - K)³ + Wmax, khi t = K thì cwnd chạm đúng lại mức đỉnh Wmax cũ trước khi rớt gói (nếu mạng yên ổn).",
    "❌ Mấy câu kia sai vì: CUBIC không tăng tuyến tính đều mỗi RTT, số duplicate ACK luôn là 3, và mức thấp nhất sau mất gói là ~0.7 Wmax chứ không phải K."
  ],
  "c-128": [
    "✅ Hiểu nhanh: eventfd tạo một bộ đếm 64-bit siêu nhẹ trong kernel để báo thức giữa các luồng/tiến trình, lại cắm thẳng vào epoll chờ chung được.",
    "❌ Mấy câu kia sai vì: Nó chỉ giữ đúng 1 số 64-bit chứ không chở dữ liệu lớn, không phải shared memory và cũng không dùng ghi log kernel."
  ],
  "c-129": [
    "✅ Hiểu nhanh: BDP = 10 Gbps × 50 ms ≈ 62,5 MB, mà rmem_max kẹp trần ở ~208 KB nên nghẽn. Cần nâng rmem_max hoặc để autotuning với tcp_rmem max ≥ 62,5 MB.",
    "❌ Mấy câu kia sai vì: TCP hỗ trợ buffer tới 1 GB, Nagle không làm hẹp buffer nhận, và bật jumbo frame cũng không bù được thiếu đệm."
  ],
  "c-130": [
    "✅ Hiểu nhanh: ping dùng ICMP còn HTTPS dùng TCP 443. Nhiều firewall chặn ICMP để chống quét mạng nhưng vẫn mở cổng 443 nên vào web bình thường.",
    "❌ Mấy câu kia sai vì: Server chết thì curl cũng lỗi, TTL của ping vẫn đủ đi xa và gói ping bé tí không vướng MTU."
  ],
  "c-131": [
    "✅ Hiểu nhanh: Mỗi platform thread ngốn ~1 MB stack nên 10.000 kết nối bay luôn ~10 GB RAM, chưa kể CPU mệt nhoài đảo ngữ cảnh (context switch) qua lại giữa hàng vạn luồng.",
    "❌ Mấy câu kia sai vì: Tính checksum (card mạng làm hộ), phân giải DNS hay cấp port nguồn tốn cực ít so với việc nuôi 10.000 thread."
  ],
  "c-132": [
    "✅ Hiểu nhanh: mmap nối thẳng page cache vào tiến trình nên bỏ được bước copy vào buffer user space, đồng thời nhiều tiến trình xài chung luôn trang nhớ vật lý đó.",
    "❌ Mấy câu kia sai vì: File nhỏ có khi read() lại nhanh hơn, và mmap lần đầu chạm trang vẫn phát sinh page fault."
  ],
  "c-133": [
    "✅ Hiểu nhanh: RMI bị trói chặt vào hệ sinh thái Java: chỉ nói chuyện Java-Java, phụ thuộc kiểu serialize của Java và hai đầu phải giữ chung Remote interface.",
    "❌ Mấy câu kia sai vì: RMI chạy trên TCP/IP nên vẫn đi qua Internet được nếu mở cổng đúng, dù hơi vướng firewall/NAT."
  ],
  "c-134": [
    "✅ Hiểu nhanh: RTT (Round-Trip Time) là thời gian trọn một vòng đi-về: tính từ lúc máy bạn bắn gói Echo Request đi cho tới khi nhận lại gói Echo Reply tương ứng.",
    "❌ Mấy câu kia sai vì: Không phải thời gian đi 1 chiều, không chỉ là thời gian xử lý của router cuối, và DNS đã phân giải xong trước khi ping chạy."
  ],
  "c-135": [
    "✅ Hiểu nhanh: IPv4 multicast là lớp D (4 bit đầu 1110), tương ứng dải 224.0.0.0/4 (từ 224.0.0.0 đến 239.255.255.255).",
    "❌ Mấy câu kia sai vì: 240.0.0.0/4 là lớp E dự phòng, 192.168.0.0/16 là IP nội bộ (private), còn 169.254.0.0/16 là IP tự cấp khi mất DHCP."
  ],
  "c-136": [
    "✅ Hiểu nhanh: Giao dịch tiền bạc không được mất phát nào. Quá tải thì phải ghìm đầu vào (backpressure) hoặc cất bền vào Kafka chờ xử lý dần.",
    "❌ Mấy câu kia sai vì: Drop, sampling (chọn 1/10) hay conflation (chỉ giữ cái mới nhất) đều làm mất dữ liệu giao dịch."
  ],
  "c-137": [
    "✅ Hiểu nhanh: Khi map chế độ READ_WRITE lớn hơn kích thước file hiện có, Java NIO/hệ điều hành sẽ tự kéo giãn kích thước file ra đúng 1 GB để khớp vùng ánh xạ.",
    "❌ Mấy câu kia sai vì: READ_WRITE không báo lỗi vì file rỗng, không map 0 byte, và MappedByteBuffer nằm ngoài heap chứ không ăn 1 GB RAM trên heap JVM."
  ],
  "c-138": [
    "✅ Hiểu nhanh: Lệnh netem này chỉ làm trễ 50 ms và vứt 1% gói, không hề bóp băng thông hay giới hạn hàng đợi. Không có nút cổ chai tích tụ hàng đợi thì chẳng thấy bufferbloat đâu để so.",
    "❌ Mấy câu kia sai vì: netem chạy tốt với TCP, mất 1% là đủ kích hoạt giảm tốc rồi, và trễ 50 ms không hề cản BBR đo RTprop."
  ],
  "c-139": [
    "✅ Hiểu nhanh: Rendezvous Hashing (HRW) ghép key với từng node rồi băm tất cả ra một điểm số, node nào được điểm hash(key, node) cao nhất thì trúng thầu giữ key đó.",
    "❌ Mấy câu kia sai vì: So khoảng cách XOR là Kademlia, xoay theo vòng là Consistent Hashing dạng ring, còn chọn node rảnh nhất là thuật toán cân bằng tải động."
  ],
  "c-140": [
    "✅ Hiểu nhanh: UDP hay rớt gói và không giữ thứ tự. Phải gắn transaction ID để khớp đúng request–response, kèm timeout và retry có giới hạn để khỏi treo.",
    "❌ Mấy câu kia sai vì: Một port nguồn không tách được nhiều RPC song song, UDP không có thứ tự, còn mở TCP thì mất bản chất RPC trên UDP."
  ],
  "c-141": [
    "✅ Hiểu nhanh: asyncio.gather() ném cả 3 hàm vào chạy gối đầu lên nhau cùng lúc. Cả 3 cùng ngủ 1 giây song song nên tổng thời gian chỉ mất khoảng 1 giây.",
    "❌ Mấy câu kia sai vì: Chỉ mất 3 giây khi bạn await từng hàm nối đuôi nhau, không thể về 0 giây vì vẫn phải chờ ngủ hết 1 giây, và càng không ra 2 giây."
  ],
  "c-142": [
    "✅ Hiểu nhanh: TLS 1.3 gửi luôn thông số khóa ngay phát đầu (ClientHello), nên bắt tay full chỉ mất đúng 1 vòng đi-về (1-RTT) là gửi dữ liệu ứng dụng được ngay.",
    "❌ Mấy câu kia sai vì: 2-RTT là kiểu cũ của TLS 1.2, 3-RTT là tính nhầm thêm TCP, còn 0-RTT chỉ dùng khi nối lại phiên cũ chứ không phải full handshake."
  ],
  "c-143": [
    "✅ Hiểu nhanh: TLS lo trọn 3 việc bảo mật: mã hóa cho người ngoài không đọc trộm (bảo mật), kiểm tra không bị sửa lén (toàn vẹn) và soi chứng chỉ đúng chủ (xác thực).",
    "❌ Mấy câu kia sai vì: Nén/cache là việc tầng ứng dụng, chống mất gói/sắp thứ tự là việc của TCP, và TLS không hề giấu địa chỉ IP."
  ],
  "c-144": [
    "✅ Hiểu nhanh: Timeout 1s mà GC khựng 1,5s (lại chỉ cần fall=1) nên backend bị đánh dấu chớp tắt liên tục. Cần tăng timeout + ngưỡng fall/rise và tối ưu GC.",
    "❌ Mấy câu kia sai vì: Ép interval 100 ms càng loạn hơn, IP hash không sửa lỗi health check, còn xóa hẳn backend làm hụt tải cụm."
  ],
  "c-145": [
    "✅ Hiểu nhanh: Forward secrecy dùng khóa tạm thời riêng cho từng phiên rồi hủy. Dù sau này kẻ xấu trộm được private key gốc của server cũng không giải mã nổi đống traffic cũ đã thu.",
    "❌ Mấy câu kia sai vì: Dùng lại khóa phiên là phản tác dụng, gửi dữ liệu trước là 0-RTT, còn gia hạn cert là chuyện vận hành PKI."
  ],
  "c-146": [
    "✅ Hiểu nhanh: Tick rate là nhịp tim của game server — số lần mỗi giây server tính toán lại vị trí, va chạm và trạng thái thế giới game (vd 60 Hz là 60 nhịp/giây).",
    "❌ Mấy câu kia sai vì: Tốc độ client gửi gói là send rate, số người tối đa là max players, còn tần số quét màn hình là refresh rate ở máy người chơi."
  ],
  "c-147": [
    "✅ Hiểu nhanh: WS-RM chỉ lo truyền SOAP tin cậy giữa 2 endpoint cố định. Message queue tách rời hẳn bên gửi–nhận qua broker, lại hỗ trợ pub/sub linh hoạt hơn.",
    "❌ Mấy câu kia sai vì: Hai kiến trúc không giống nhau, message queue bảo đảm tin cậy rất tốt, còn SOAP XML khó đọ hiệu năng với Kafka/RabbitMQ."
  ],
  "c-148": [
    "✅ Hiểu nhanh: io_uring giao tiếp bất đồng bộ với kernel qua vòng đệm chung, nên rất ít thread vẫn cân nhiều I/O cùng lúc, giảm hẳn RAM stack và context switch.",
    "❌ Mấy câu kia sai vì: Nó vẫn chạy qua kernel, không tự cache toàn bộ file lên RAM và ứng dụng vẫn phải kiểm tra lỗi I/O bình thường."
  ],
  "c-149": [
    "✅ Hiểu nhanh: Hai luồng khóa chéo nhau tạo vòng chờ chết (deadlock). Chỉ cần thống nhất tất cả mọi luồng đều khóa theo cùng một thứ tự là triệt tiêu tận gốc.",
    "❌ Mấy câu kia sai vì: Tăng thread không gỡ kẹt được, volatile không thay thế khóa lock, còn Thread.yield() không ngăn được deadlock."
  ],
  "c-150": [
    "✅ Hiểu nhanh: 50 kết nối chết đồng loạt ở phút 30 khiến app phải mở lại cả cụm cùng lúc (hiệu ứng bầy đàn). Thêm jitter ngẫu nhiên và thay dần từng cái sẽ êm ngay.",
    "❌ Mấy câu kia sai vì: Tăng lên 24h chỉ giãn đợt nghẽn, tắt hết hạn dễ gặp socket treo, còn hạ xuống 10 lại dễ thiếu kết nối."
  ],
  "c-151": [
    "✅ Hiểu nhanh: Mở mới một kết nối tốn công bắt tay TCP, TLS và xác thực DB. Tạo sẵn trước (warm-up) giúp mấy request đầu tiên lấy dùng ngay, tránh trễ cold start.",
    "❌ Mấy câu kia sai vì: Warm-up không tự tạo index DB, không giảm max_connections và không vô hiệu hóa connection validation."
  ],
  "c-152": [
    "✅ Hiểu nhanh: Ít node dễ bị chia khúc lệch trên vòng băm. Gán mỗi máy nhiều vnode rải đều khắp vòng sẽ cắt nhỏ các đoạn ra giúp chia key đều tay hơn.",
    "❌ Mấy câu kia sai vì: Đổi MD5 vẫn lệch với 3 điểm, mod 3 mất tính nhất quán khi đổi số máy, còn tăng replication chỉ nhân bản thêm dữ liệu."
  ],
  "c-153": [
    "✅ Hiểu nhanh: RMI gọi đồng bộ trực tiếp nên thanh toán nghẽn là dễ rớt đơn. Đẩy đơn vào message queue bền vững để xử lý dần và retry khi thanh toán hồi phục sẽ giữ trọn đơn hàng.",
    "❌ Mấy câu kia sai vì: Chịu mất đơn là sai yêu cầu, thêm cổng RMI Registry không đỡ nghẽn được, còn bỏ Remote interface thì hỏng luôn RMI."
  ],
  "c-154": [
    "✅ Hiểu nhanh: Client ở xa giữ tham chiếu qua mạng nên JVM server tự dọn không xuể; DGC phát 'vé thuê' định kỳ, hết người dùng mới thu hồi vùng nhớ.",
    "❌ Mấy câu kia sai vì: Compaction, Stub Recycling hay Lazy Loading đều là tên bịa, không có trong cơ chế dọn rác RMI."
  ],
  "c-155": [
    "✅ Hiểu nhanh: 300 × 10 = 3.000 kết nối làm DB nghẽn RAM và lock. Dùng proxy/pooler tập trung gom luồng và hạ pool mỗi instance xuống 2–5 cho đúng sức chạy thật.",
    "❌ Mấy câu kia sai vì: Tăng max_connections hay phình pool lên 100 chỉ làm DB ngốn RAM, tranh lock và chết nhanh hơn."
  ],
  "c-156": [
    "✅ Hiểu nhanh: UDP không bắt tay trước; gửi vào cổng chưa ai mở thì OS đích gửi về ICMP Type 3 Code 3 (Port Unreachable) để báo cổng đóng.",
    "❌ Mấy câu kia sai vì: Code 1 là mất dấu máy đích, Type 11 là hết TTL trên đường, còn Type 12 là lỗi header IP."
  ],
  "c-157": [
    "✅ Hiểu nhanh: Check isEmpty() rồi mới take() bị hở bước: thread khác hốt mất gói cuối làm take() treo mãi. Dùng poll(timeout) để tự tỉnh dậy kiểm tra cờ dừng.",
    "❌ Mấy câu kia sai vì: take() hay isEmpty() không lỗi và hàng đợi không hỏng, do hai lệnh rời nhau tạo race condition."
  ],
  "c-158": [
    "✅ Hiểu nhanh: SSM cần chỉ đích danh nguồn S và nhóm G, nên Java NIO dùng DatagramChannel.join(group, networkInterface, source) và trả về MembershipKey.",
    "❌ Mấy câu kia sai vì: joinGroup chỉ nhận mọi nguồn (ASM), connect() không gửi bản tin join, còn setTimeToLive chỉnh giới hạn hop."
  ],
  "c-159": [
    "✅ Hiểu nhanh: Tốc độ tối đa ≈ Window ÷ RTT = (64 KB × 8) ÷ 0,1 s ≈ 5 Mbps. Muốn đạt 100 Mbps phải tăng cửa sổ ≥ BDP (1,25 MB) hoặc bật auto-tuning.",
    "❌ Mấy câu kia sai vì: Cửa sổ 64 KB không thể lên 50–100 Mbps, 0,5 Mbps là tính sai, còn đổi sang TCP vẫn nghẽn nếu rwnd bé."
  ],
  "c-160": [
    "✅ Hiểu nhanh: MemorySegment dùng offset 64-bit nên map vượt xa ngưỡng 2 GB, lại có Arena quản lý đóng mở — dùng sau khi đóng sẽ ném exception chứ không crash JVM.",
    "❌ Mấy câu kia sai vì: Nó bỏ được giới hạn 2 GB của ByteBuffer và chạy được cả với vùng nhớ ngoài heap (off-heap)."
  ],
  "c-161": [
    "✅ Hiểu nhanh: Đúng như tên gọi 'gửi rồi chờ', Stop-and-Wait gửi đúng 1 gói xong ngồi đợi ACK của gói đó về mới chịu gửi gói tiếp theo.",
    "❌ Mấy câu kia sai vì: Go-Back-N và Selective Repeat cho phép bắn liên tiếp nhiều gói trong cửa sổ, còn Fast Retransmit là mẹo gửi lại sớm khi nhận 3 ACK trùng."
  ],
  "c-162": [
    "✅ Hiểu nhanh: Giới hạn thích ứng tự nhìn độ trễ mà co giãn: mạng mượt thì tăng dần số request, độ trễ nhích lên là siết giảm ngay trước khi nghẽn dây chuyền.",
    "❌ Mấy câu kia sai vì: Chốt theo core là giới hạn tĩnh, không giới hạn sẽ gây quá tải, còn nhìn mỗi RAM trống không thấy được nghẽn I/O hay CPU."
  ],
  "c-163": [
    "✅ Hiểu nhanh: Thấy backend lỗi 5xx liên tiếp là proxy cho tạm nghỉ (tái phạm phạt lâu hơn), kèm giới hạn % tối đa bị loại để không tự xóa sạch cả pool.",
    "❌ Mấy câu kia sai vì: Backend hết thời gian cách ly vẫn được quay lại pool, và hệ thống luôn khóa trần tỉ lệ loại để giữ tải."
  ],
  "c-164": [
    "✅ Hiểu nhanh: SSM chỉ rõ cặp (nguồn S, nhóm G) nên router nối thẳng tới nguồn S, bỏ được Rendezvous Point/MSDP và chặn luôn dữ liệu từ nguồn lạ.",
    "❌ Mấy câu kia sai vì: Receiver vẫn phải biết trước IP nguồn S để join, và router mạng vẫn phải bật hỗ trợ multicast."
  ],
  "c-165": [
    "✅ Hiểu nhanh: Gặp đọc đĩa chậm không non-blocking được, io_uring đẩy qua worker io-wq để app không bị chặn, và giới hạn số worker bằng IORING_REGISTER_IOWQ_MAX_WORKERS.",
    "❌ Mấy câu kia sai vì: io_uring_enter không mặc định chặn chờ đĩa xong, và io_uring hỗ trợ cả buffered I/O lẫn O_DIRECT."
  ],
  "c-166": [
    "✅ Hiểu nhanh: List chèn chữ làm gãy chữ ký DKIM và gửi bằng IP lạ làm trật SPF domain gốc nên DMARC fail. Phải dùng ARC để giữ chứng thực cũ hoặc cho list viết lại header From.",
    "❌ Mấy câu kia sai vì: Đổi port 587, sang IPv4 hay nén file không liên quan gì đến việc xác thực chữ ký DKIM và SPF."
  ],
  "c-167": [
    "✅ Hiểu nhanh: read()+write() tốn 4 lần copy; thay bằng mmap() giúp app đọc thẳng trên page cache nên bỏ được 1 lần CPU copy (page cache → user buffer), còn 3 lần.",
    "❌ Mấy câu kia sai vì: Gọi mmap/write vẫn có context switch, số lần DMA vẫn là 2, và dữ liệu vẫn nằm trên page cache."
  ],
  "c-168": [
    "✅ Hiểu nhanh: Nguồn bật cờ cấm cắt gói (DF = 1); gặp chặng MTU nhỏ, router hủy gói rồi gửi ICMP Type 3/Code 4 kèm Next-Hop MTU để nguồn thu nhỏ gói lại.",
    "❌ Mấy câu kia sai vì: PMTUD không dùng Echo Reply hay TTL = 1 như traceroute, và router không được phép tự cắt gói khi DF = 1."
  ],
  "c-169": [
    "✅ Hiểu nhanh: Trong bộ JDK có sẵn lệnh rmiregistry (mặc định mở cổng 1099) để chạy dịch vụ danh bạ giúp server đăng ký và client tìm remote object.",
    "❌ Mấy câu kia sai vì: rmicompile, javac -remote và rmistart đều là tên lệnh bịa, không có trong JDK."
  ],
  "c-170": [
    "✅ Hiểu nhanh: Thread-per-connection viết code tuần tự dễ đọc và debug; event-driven dùng ít thread nên tiết kiệm RAM khi nhiều kết nối idle.",
    "❌ Mấy câu kia sai vì: Event-driven không luôn nhanh hơn ở mọi mức tải, còn thread-per-connection chịu ảnh hưởng rất nặng từ context switching."
  ],
  "c-171": [
    "✅ Hiểu nhanh: ICMPv6 đổi mã so với ICMPv4: nhóm lỗi dùng Type 1–4 (1 = Dest Unreachable, 2 = Packet Too Big thay cho Frag Needed), còn nhóm thông tin như Echo Request nhảy lên Type 128.",
    "❌ Mấy câu kia sai vì: Time Exceeded trong ICMPv6 là Type 3 chứ không giữ Type 11 như ICMPv4."
  ],
  "c-172": [
    "✅ Hiểu nhanh: Sybil attack là kiểu tạo hàng loạt nick ảo (node ID giả) trong mạng P2P/DHT để áp đảo một vùng ID, từ đó thao túng định tuyến và dữ liệu.",
    "❌ Mấy câu kia sai vì: Chặn UDP hay spam FIND_VALUE là tấn công DoS, còn sửa nội dung chunk là giả mạo dữ liệu chứ không phải tạo nhiều danh tính ảo."
  ],
  "c-173": [
    "✅ Hiểu nhanh: MappedByteBuffer không có hàm unmap công khai mà phải chờ GC dọn mới nhả file; nhất là trên Windows, file đang map sẽ bị khóa không xóa/truncate được.",
    "❌ Mấy câu kia sai vì: Hết phạm vi biến nó chưa tự hủy ngay, cũng không hết hạn sau 60 giây hay tự map lại mỗi lần get()."
  ],
  "c-174": [
    "✅ Hiểu nhanh: asyncio chạy chung 1 event loop; gọi requests.get() blocking sẽ khóa cứng luồng đó khiến mọi client treo theo. Sửa bằng aiohttp/httpx hoặc asyncio.to_thread.",
    "❌ Mấy câu kia sai vì: requests hỗ trợ HTTPS đầy đủ, và lỗi treo này không liên quan tới thiếu bộ nhớ hay từ khóa global."
  ],
  "c-175": [
    "✅ Hiểu nhanh: Mô hình room-based tách mỗi trận thành một phòng độc lập có state và game loop riêng, dễ đặt lên nhiều server để mở rộng và cô lập lỗi.",
    "❌ Mấy câu kia sai vì: Gom chung 1 state là mô hình thế giới mở, còn chia server theo từng người chơi hay từng loại unit thì cực kỳ lãng phí."
  ],
  "c-176": [
    "✅ Hiểu nhanh: Kernel bypass thắng nhờ đi đường tắt: NIC đẩy DMA thẳng vào buffer user space (như UMEM), né hoàn toàn network stack và các lần copy của kernel.",
    "❌ Mấy câu kia sai vì: Nó không hoạt động bằng cách nén gói, đẩy MTU lên 64 KB hay ép toàn bộ lưu lượng sang TCP."
  ],
  "c-177": [
    "✅ Hiểu nhanh: Kiểm tra sức khỏe chủ động cần chốt hai thứ: tần suất hỏi thăm (interval) và số lần sai/đúng liên tiếp mới đổi trạng thái (fall/rise) để tránh báo nhầm.",
    "❌ Mấy câu kia sai vì: Nén response và kích thước MTU là cấu hình truyền tải, không liên quan đến tham số health check."
  ],
  "c-178": [
    "✅ Hiểu nhanh: Server trận chỉ là phòng tạm; tiền và vật phẩm phải gửi ngay sang service riêng có DB transaction quản lý để tránh mất mát hoặc dupe đồ khi server sập.",
    "❌ Mấy câu kia sai vì: Giữ trong RAM sẽ mất khi crash, lưu ở client dễ bị gian lận, còn ghi file log không đảm bảo transaction."
  ],
  "c-179": [
    "✅ Hiểu nhanh: Dùng try-with-resources cho Connection, Statement, ResultSet để Java tự động đóng và trả kết nối về pool ngay cả khi có exception.",
    "❌ Mấy câu kia sai vì: Đặt close() cuối try sẽ bị bỏ qua khi lỗi giữa chừng, chờ GC quá chậm làm cạn pool, còn System.exit() tắt luôn cả app."
  ],
  "c-180": [
    "✅ Hiểu nhanh: WSDL giống 'bản hợp đồng kỹ thuật' ghi rõ tên hàm (operation), kiểu dữ liệu và địa chỉ endpoint để server với client cứ thế mà giao tiếp khớp nhau.",
    "❌ Mấy câu kia sai vì: WSDL là tài liệu đặc tả kỹ thuật bằng XML chứ không phải hợp đồng pháp lý, văn bản thương mại hay giấy tờ kiện tụng."
  ],
  "c-181": [
    "✅ Hiểu nhanh: Mỗi gói QUIC có packet number chỉ dùng 1 lần; gửi lại dữ liệu thì bọc vào gói số mới nên ACK về biết ngay của lần nào, đo RTT không bị nhầm.",
    "❌ Mấy câu kia sai vì: QUIC không dùng lại số cũ kèm cờ RETRY, không bỏ mẫu như Karn và đo RTT suốt phiên chứ không chỉ lúc handshake."
  ],
  "c-182": [
    "✅ Hiểu nhanh: Selective Repeat cần không gian seq ≥ 2W để khỏi nhầm gói cũ/mới; bên nhận chỉ giao app đoạn liên tục và Cumulative ACK chỉ tiến khi lỗ hổng trước đã lấp.",
    "❌ Mấy câu kia sai vì: Receiver Go-Back-N không giữ gói sai thứ tự (out-of-order) hay ACK lẻ từng gói."
  ],
  "c-183": [
    "✅ Hiểu nhanh: Endpoint Reference (EPR) là cấu trúc chuẩn trong WS-Addressing gói đủ địa chỉ và tham số định tuyến để trỏ chính xác tới một endpoint.",
    "❌ Mấy câu kia sai vì: SOAP Fault Code dùng báo lỗi, WSDL Binding mô tả giao thức kết nối, còn UDDI Business Entity là hồ sơ doanh nghiệp trong UDDI."
  ],
  "c-184": [
    "✅ Hiểu nhanh: Thư báo lỗi dùng MAIL FROM:<> rỗng để nhỡ thư báo lỗi này cũng giao thất bại thì hủy luôn, tránh hai bên trả lỗi qua lại thành vòng lặp vô hạn.",
    "❌ Mấy câu kia sai vì: Nó không nhằm ẩn danh server gửi, không bỏ qua kiểm tra dung lượng và không yêu cầu báo đã đọc."
  ],
  "c-185": [
    "✅ Hiểu nhanh: Muốn chống trò xóa STARTTLS hạ cấp xuống bản rõ, phải ép dùng TLS: client dùng port 465 hoặc chặn gửi nếu không TLS, giữa các MTA dùng MTA-STS/DANE.",
    "❌ Mấy câu kia sai vì: Tăng timeout không ngăn được sửa gói, Base64 chỉ là encoding không mã hóa, còn về HELO càng thiếu bảo mật."
  ],
  "c-186": [
    "✅ Hiểu nhanh: IETF chuẩn hóa đặc tả cốt lõi của QUIC v1 trong RFC 9000 (kèm 9001 cho TLS 1.3 và 9002 cho phát hiện mất gói).",
    "❌ Mấy câu kia sai vì: RFC 793 là của TCP, RFC 8446 là của TLS 1.3, còn RFC 7540 là chuẩn HTTP/2."
  ],
  "c-187": [
    "✅ Hiểu nhanh: Demo pool chuẩn cần xuất histogram thời gian chờ/dùng qua Prometheus, bật leak detection lúc test và load test tăng dần tải để tìm size pool tối ưu.",
    "❌ Mấy câu kia sai vì: Chỉ log tổng query mỗi phút là số trung bình thô, không thấy được lúc pool cạn hay bị treo chờ."
  ],
  "c-188": [
    "✅ Hiểu nhanh: QUIC gộp thẳng TLS 1.3 vào handshake và mã hóa mặc định toàn bộ phiên, vừa giảm vòng bắt tay vừa chống nghe lén cả header.",
    "❌ Mấy câu kia sai vì: QUIC không dùng TLS 1.2 tách lớp bên trên, không có chế độ không mã hóa và không dùng IPsec."
  ],
  "c-189": [
    "✅ Hiểu nhanh: Dùng bounded queue/credit để truyền phanh ngược từ DB về ingest, quá tải ở biên thì xả bớt hoặc ngắt client quá quota, và ghi DB theo batch có timeout.",
    "❌ Mấy câu kia sai vì: Hàng đợi không giới hạn sẽ ngốn cạn RAM khi DB chậm, gây tràn bộ nhớ và mất dữ liệu."
  ],
  "c-190": [
    "✅ Hiểu nhanh: Xếp deadline vào priority queue và đặt timeout của select/poll theo gói hết hạn sớm nhất — 1 thread quản nghìn timer vẫn gọn nhẹ.",
    "❌ Mấy câu kia sai vì: Mở nghìn thread sleep tốn RAM, 1 timer chung thì gửi lại thừa cả window, còn quét hết danh sách mỗi gói thì quá chậm."
  ],
  "c-191": [
    "✅ Hiểu nhanh: Vòng đời pool là tạo → cho mượn → trả lại tái sử dụng, kiểm tra còn sống trước khi giao và chỉ hủy khi hỏng hoặc quá hạn.",
    "❌ Mấy câu kia sai vì: Mở TCP mới mỗi lần mượn là không dùng pool, còn kết nối đã loại khỏi pool sẽ bị đóng vĩnh viễn."
  ],
  "c-192": [
    "✅ Hiểu nhanh: Dịch vụ nội bộ đơn giản, 1 client gọi đồng bộ mà nhồi cả bộ WS-* vào chỉ làm nặng máy, tăng độ trễ và phức tạp vận hành một cách thừa thãi.",
    "❌ Mấy câu kia sai vì: WS-* không hề bắt buộc cho mọi SOAP service và chắc chắn làm tăng overhead chứ không giúp giảm độ trễ."
  ],
  "c-193": [
    "✅ Hiểu nhanh: Với buffer nông, BBRv1 lờ đi tín hiệu mất gói nên cứ bơm chiếm phần lớn băng thông (nhưng retransmit nhiều), trong khi CUBIC thấy rớt gói là hạ cwnd liên tục.",
    "❌ Mấy câu kia sai vì: BBRv1 không hạ tốc khi mất gói nên CUBIC không thể chiếm ưu thế, hai bên không chia đều và không tụt về 0."
  ],
  "c-194": [
    "✅ Hiểu nhanh: SOAP nguyên bản là viết tắt của Simple Object Access Protocol — giao thức trao đổi thông điệp XML kinh điển.",
    "❌ Mấy câu kia sai vì: Service Oriented, Standard Object hay Simple Open đều là các cụm từ đánh lạc hướng viết sai tên gốc."
  ],
  "c-195": [
    "✅ Hiểu nhanh: Một thread chỉ chạy trên 1 core; muốn tận dụng hết CPU phải mở N event loop theo số core rồi chia kết nối qua round-robin hoặc SO_REUSEPORT.",
    "❌ Mấy câu kia sai vì: Tăng buffer hay độ ưu tiên không giúp 1 thread chạy đa nhân, còn blocking mode phá vỡ kiến trúc event-loop."
  ],
  "c-196": [
    "✅ Hiểu nhanh: Đo fairness BBR vs CUBIC cần thử nhiều mức buffer (nông/sâu so với BDP), lặp lại nhiều lần, bỏ đoạn khởi động và lấy trung bình kèm độ lệch.",
    "❌ Mấy câu kia sai vì: Chạy 5 giây chưa đủ thời gian hội tụ, còn đi hai bottleneck khác nhau thì không hề cạnh tranh chung đường truyền."
  ],
  "c-197": [
    "✅ Hiểu nhanh: Nên tách pool riêng cho từng dịch vụ (Bulkhead), kẹp Circuit breaker + timeout để ngắt sớm khi lỗi và đặt giới hạn idle/lifetime để dọn kết nối cũ.",
    "❌ Mấy câu kia sai vì: Tạo mới client và pool theo từng request làm mất tái sử dụng kết nối, tốn handshake và nhanh cạn port."
  ],
  "c-198": [
    "✅ Hiểu nhanh: Cần đo số kết nối active/idle/pending cùng phân phối thời gian chờ lấy và thời gian sử dụng để biết ngay pool sắp cạn hay câu query chậm.",
    "❌ Mấy câu kia sai vì: Số dòng code tầng DAO và dung lượng ổ đĩa trống trên client không liên quan đến tải của connection pool."
  ],
  "c-199": [
    "✅ Hiểu nhanh: Traceroute gửi gói có TTL tăng dần 1, 2, 3...; mỗi router làm TTL về 0 sẽ hủy gói và trả về ICMP Time Exceeded, qua đó lộ diện từng chặng.",
    "❌ Mấy câu kia sai vì: Record Route ít được hỗ trợ và tối đa chỉ 9 chặng, SNMP bị khóa ngoài mạng, còn broadcast không qua được router."
  ],
  "c-200": [
    "✅ Hiểu nhanh: Áp công thức: N = 8 × (1 + 90 ÷ 10) = 80 thread. Tác vụ chờ mạng nhiều (tỉ lệ 9:1) nên mở thêm thread giúp CPU không ngồi không.",
    "❌ Mấy câu kia sai vì: 8 hay 16 thread khiến CPU rảnh nhiều lúc chờ I/O, còn 800 thread thì quá thừa gây tốn RAM và context switch."
  ],
  "c-201": [
    "✅ Hiểu nhanh: TCP Reno đoán nghẽn mạng qua dấu hiệu mất gói: nhẹ thì nhận 3 duplicate ACK (còn có gói sau lọt qua), nặng thì hết giờ chờ RTO mà chẳng thấy ACK nào về.",
    "❌ Mấy câu kia sai vì: Đo RTT tăng dần là kiểu của TCP Vegas, còn nhìn delivery rate giảm là đặc trưng của BBR chứ không phải Reno."
  ],
  "c-202": [
    "✅ Hiểu nhanh: Join kênh SSM (S,G) trên Linux phải dùng IP_ADD_SOURCE_MEMBERSHIP với ip_mreq_source để khai báo đủ cả nhóm G, interface và IP nguồn S.",
    "❌ Mấy câu kia sai vì: IP_ADD_MEMBERSHIP là kiểu cũ không lọc nguồn, IP_MULTICAST_IF chỉnh cổng phát, còn SO_BINDTODEVICE chỉ trói socket vào card mạng."
  ],
  "c-203": [
    "✅ Hiểu nhanh: Đổi mạng làm đổi IP khiến L4 băm 4-tuple đẩy nhầm server. Định tuyến theo Connection ID (kiểu QUIC-LB) giúp gói tin tìm về đúng backend ban đầu.",
    "❌ Mấy câu kia sai vì: Tắt migration là đi lùi, L4 không giải mã để đọc cookie HTTP, còn tăng timeout không sửa được lỗi định tuyến nhầm."
  ],
  "c-204": [
    "✅ Hiểu nhanh: Đổi 1250 byte = 10.000 bit; Stop-and-Wait mỗi lần chỉ gửi 1 gói rồi đợi trọn 1 RTT = 0,1 giây. Vậy tốc độ tối đa = 10.000 bit ÷ 0,1 s = 100.000 bps = 100 kbps.",
    "❌ Mấy câu kia sai vì: 12,5 kbps là do quên nhân 8 đổi từ byte sang bit, còn 1 Mbps và 10 Mbps đều bị lệch hàng chục lần."
  ],
  "c-205": [
    "✅ Hiểu nhanh: Shared memory cho 2 tiến trình đọc ghi chung 1 vùng RAM, khỏi phải copy qua lại qua kernel nên truyền file lớn nhanh nhất.",
    "❌ Mấy câu kia sai vì: Pipe và Unix socket đều phải copy dữ liệu qua kernel buffer; còn signal chỉ báo tín hiệu chứ không truyền dữ liệu lớn."
  ],
  "c-206": [
    "✅ Hiểu nhanh: HikariCP chuộng pool gọn nhẹ để tránh tranh chấp, nên mặc định maximumPoolSize là 10 kết nối.",
    "❌ Mấy câu kia sai vì: Các mức 5, 20 hay 100 đều không phải mặc định của HikariConfig (mức 100 còn dễ làm quá tải DB)."
  ],
  "c-207": [
    "✅ Hiểu nhanh: Chia partition theo key giúp cùng key luôn chạy tuần tự, khác key chạy song song; có thể gắn số thứ tự để ghép lại sau, nhưng key lệch sẽ làm nghẽn cục bộ.",
    "❌ Mấy câu kia sai vì: Nhiều consumer cùng rút từ 1 hàng đợi FIFO sẽ chạy nhanh chậm khác nhau, không thể giữ thứ tự toàn cục."
  ],
  "c-208": [
    "✅ Hiểu nhanh: LB proxy mở kết nối mới tới backend nên mất IP gốc; cần nhét IP thật vào header X-Forwarded-For (L7) hoặc PROXY protocol (L4).",
    "❌ Mấy câu kia sai vì: Tắt NAT hay bật TCP_NODELAY không truyền được IP thật qua proxy; IP hash chỉ để chọn đúng backend cố định."
  ],
  "c-209": [
    "✅ Hiểu nhanh: Benchmark chuẩn trên JVM phải warm-up cho JIT tối ưu code nóng trước, rồi báo cáo cả throughput lẫn độ trễ đuôi (p95, p99).",
    "❌ Mấy câu kia sai vì: Chạy tool bắn tải chung máy sẽ giành CPU với server; chỉ xem throughput trung bình sẽ che mất các cú giật lag."
  ],
  "c-210": [
    "✅ Hiểu nhanh: AIMD giống kiểu dò đường: lúc ổn thì tăng tốc từ từ, hễ thấy trễ hay hàng đợi phình là giảm mạnh theo tỷ lệ nên sẽ tự cân bằng quanh sức chịu đựng.",
    "❌ Mấy câu kia sai vì: Phóng tối đa hay nhân đôi mãi sẽ sập hệ thống; còn hạ về 0 khi hơi trễ lại khiến tốc độ tụt dốc giật cục."
  ],
  "c-211": [
    "✅ Hiểu nhanh: Thread trong pool được dùng đi dùng lại nên nếu quên xóa ThreadLocal, request sau ngồi đúng thread đó sẽ đọc nhầm data user trước.",
    "❌ Mấy câu kia sai vì: JVM không tự dọn ThreadLocal sau mỗi task, mỗi thread giữ bản riêng chứ không dùng chung và cũng không ném IllegalStateException."
  ],
  "c-212": [
    "✅ Hiểu nhanh: Thấy đường ra backend bị nghẽn (không writable) thì tắt autoRead phía client để TCP tự hãm tốc độ đọc, hết nghẽn mới bật lại.",
    "❌ Mấy câu kia sai vì: Tăng high water mark lên 1 GB chỉ làm tốn RAM thêm; gọi flush() hay tăng thread pool cũng không làm mạng backend nhanh lên."
  ],
  "c-213": [
    "✅ Hiểu nhanh: Event loop Python chỉ có 1 luồng và dính khóa GIL, nên việc nặng CPU như parse JSON 50 ms phải đẩy sang ProcessPoolExecutor hoặc tối ưu thuật toán.",
    "❌ Mấy câu kia sai vì: async def hay sleep(0) vẫn chạy trên 1 thread nên vẫn đơ cả loop; mở thêm kết nối càng làm nghẽn nặng hơn."
  ],
  "c-214": [
    "✅ Hiểu nhanh: Đo tốc độ đọc/ghi ổ đĩa với io_uring trên Linux thì dùng tool fio kèm cờ --ioengine=io_uring.",
    "❌ Mấy câu kia sai vì: iperf3, ping và traceroute đều là công cụ đo và kiểm tra mạng chứ không test I/O lưu trữ."
  ],
  "c-215": [
    "✅ Hiểu nhanh: TLS 1.3 dọn sạch các thuật toán yếu và chỉ giữ lại chuẩn mã hóa hiện đại AEAD như TLS_AES_128_GCM_SHA256 và TLS_CHACHA20_POLY1305_SHA256.",
    "❌ Mấy câu kia sai vì: Các suite dính RSA tĩnh, chế độ CBC hay dòng RC4 đều đã lỗi thời và bị loại bỏ hoàn toàn ở TLS 1.3."
  ],
  "c-216": [
    "✅ Hiểu nhanh: Dùng cờ PTHREAD_MUTEX_ROBUST để nếu tiến trình giữ khóa chết giữa chừng, tiến trình sau nhận lỗi EOWNERDEAD, dọn lại data rồi đánh dấu consistent.",
    "❌ Mấy câu kia sai vì: Hủy mutex đang có người chờ là lỗi undefined behavior; mmap không có timeout mở khóa; volatile cũng không sửa được khóa bị kẹt."
  ],
  "c-217": [
    "✅ Hiểu nhanh: Chạy 1 phòng game trên 1 luồng giúp mọi thứ diễn ra tuần tự: không đụng độ dữ liệu (hết race condition) và rất dễ tái hiện để debug.",
    "❌ Mấy câu kia sai vì: Chỉ có 1 luồng đụng vào state phòng nên không cần khóa từng entity, và 1 vòng lặp đơn luồng chỉ chạy trên tối đa 1 nhân CPU."
  ],
  "c-218": [
    "✅ Hiểu nhanh: Container hay chặn syscall mới như io_uring, nên app khôn ngoan cần dò thử lúc khởi động rồi tự lùi về epoll hoặc thread pool cho an toàn.",
    "❌ Mấy câu kia sai vì: Tăng ulimit -n không mở khóa được syscall; thoát app luôn thì mất dịch vụ; quyền root vẫn có thể bị seccomp chặn."
  ],
  "c-219": [
    "✅ Hiểu nhanh: Netty mặc định cho mỗi thread giữ cache buffer riêng; pool 500 thread sẽ om 500 đống RAM, nên cấp trên event loop hoặc tắt cache ở thread thường.",
    "❌ Mấy câu kia sai vì: Bộ nhớ pool do Netty tự quản chứ không phải lỗi GC; tăng arena lên 500 gây phân mảnh thêm; tăng chunk 1 GB càng ngốn RAM vô ích."
  ],
  "c-220": [
    "✅ Hiểu nhanh: IMAP xóa thư 2 bước cho chắc: gắn cờ \\Deleted trước, rồi gọi EXPUNGE/CLOSE mới bay màu hẳn; muốn xóa đích danh thì dùng UID EXPUNGE.",
    "❌ Mấy câu kia sai vì: Gắn cờ \\Deleted chưa xóa thư ngay lập tức; còn lệnh DELE là của giao thức POP3 chứ không phải IMAP."
  ],
  "c-221": [
    "✅ Hiểu nhanh: Trong TCP Reno, timeout là nghẽn nặng nên hạ cwnd về 1 MSS; còn 3 dup ACK chỉ là mất gói nhẹ vì gói sau vẫn tới. Cả hai đều giảm ssthresh còn một nửa.",
    "❌ Mấy câu kia sai vì: Hạ cwnd về 1 MSS khi gặp 3 dup ACK là kiểu của TCP Tahoe cũ, còn Reno chỉ giảm xuống khoảng một nửa."
  ],
  "c-222": [
    "✅ Hiểu nhanh: Ở chế độ transaction pooling, xong 1 giao dịch là kết nối DB bị thu hồi cho người khác mượn, nên mấy thứ bám theo phiên như SET, temp table hay advisory lock sẽ mất.",
    "❌ Mấy câu kia sai vì: Giữ kết nối suốt phiên là session pooling; lệnh lẻ vẫn tự chạy autocommit được; và PgBouncer dùng chung với pool ứng dụng bình thường."
  ],
  "c-223": [
    "✅ Hiểu nhanh: Với sendfile() và card mạng xịn (scatter-gather DMA), dữ liệu đi thẳng 2 chặng DMA (đĩa → page cache → card mạng), CPU không phải copy byte nào.",
    "❌ Mấy câu kia sai vì: Các câu nhắc CPU copy hay đi vòng qua heap ứng dụng đều là kiểu read/write cũ, đi ngược lại cơ chế zero-copy của sendfile()."
  ],
  "c-224": [
    "✅ Hiểu nhanh: P2C rất gọn: bốc đại 2 backend ngẫu nhiên rồi gửi vào thằng nào đang rảnh hơn, vừa nhanh vừa tránh mọi người bu vào 1 chỗ.",
    "❌ Mấy câu kia sai vì: P2C không ghim cố định 2 máy đầu hay 2 máy mạnh nhất, và cũng không gửi nhân đôi cùng lúc tới cả hai."
  ],
  "c-225": [
    "✅ Hiểu nhanh: HTTP/3 chạy trên QUIC nên gói đến lệch thứ tự; QPACK tách stream riêng để cập nhật bảng động và cho phép cân chỉnh giữa nén sâu hay tránh bị kẹt chờ (HOL blocking).",
    "❌ Mấy câu kia sai vì: QPACK ra đời để trị lỗi kẹt thứ tự HOL blocking trên QUIC chứ không phải để nén tốt gấp 10 lần HPACK."
  ],
  "c-226": [
    "✅ Hiểu nhanh: Nhận gói 40 byte mà xả trả 100 MB ngay rất dễ bị kẻ xấu giả IP nạn nhân để biến server thành máy bắn DDoS khuếch đại; cần xác minh IP bằng token/cookie trước.",
    "❌ Mấy câu kia sai vì: Tràn seq, tăng RTO hay giảm chunk size đều là chuyện truyền tải bình thường, không chặn được việc giả IP gửi DDoS."
  ],
  "c-227": [
    "✅ Hiểu nhanh: Cumulative ACK luôn báo số thứ tự gói tiếp theo đang mong đợi; mất gói 3 nên dù nhận 4 và 5, máy nhận vẫn réo lại ACK 3 hai lần để báo thiếu.",
    "❌ Mấy câu kia sai vì: Báo ACK 4, 5 hay 6 nghĩa là gói 3 đã tới rồi; máy nhận cũng không im lặng mà phải gửi duplicate ACK để kích hoạt gửi lại sớm."
  ],
  "c-228": [
    "✅ Hiểu nhanh: Tham số cục bộ truyền qua RMI phải implement Serializable để đóng gói và phía nhận phải có sẵn file class đó trong classpath mới mở ra được.",
    "❌ Mấy câu kia sai vì: Dùng chung phiên bản interface hay truyền kiểu nguyên thủy (int, boolean) là chuyện hoàn toàn bình thường, không gây lỗi."
  ],
  "c-229": [
    "✅ Hiểu nhanh: SynchronousQueue là hàng đợi sức chứa 0: người gửi put() phải đứng đợi trao tay trực tiếp cho người nhận take(), không chứa trung gian.",
    "❌ Mấy câu kia sai vì: Nó không hề lưu 1 hay 16 phần tử nào bên trong và hỗ trợ nhiều producer, nhiều consumer trao tay bình thường."
  ],
  "c-230": [
    "✅ Hiểu nhanh: Raw socket nhận tất cả gói ICMP vào máy, nên ping phải lọc đúng gói Type = 0 (Echo Reply) và khớp đúng Identifier (thường theo PID) của mình.",
    "❌ Mấy câu kia sai vì: ICMP nằm trên IP nên không có port để bind; TTL gói trả về phụ thuộc hệ điều hành máy đích nên không thể khớp với TTL lúc gửi."
  ],
  "c-231": [
    "✅ Hiểu nhanh: Bên nhận ngừng đọc thì buffer đầy, TCP báo cửa sổ nhận về 0 khiến bên gửi bị kẹt ở write() (hoặc EAGAIN) — đây là phanh tự nhiên của TCP.",
    "❌ Mấy câu kia sai vì: TCP truyền tin cậy nên không tự vứt dữ liệu, không tự ngắt kết nối ngay và càng không tự nhảy sang UDP."
  ],
  "c-232": [
    "✅ Hiểu nhanh: HTTP client dùng connection pool để mượn lại các kết nối TCP/TLS đang mở sẵn, đỡ tốn thời gian bắt tay nhiều lần cho mỗi request.",
    "❌ Mấy câu kia sai vì: Mã hóa là việc của TLS, retry do code xử lý lỗi, còn chia gói là việc của TCP/IP chứ không phải mục tiêu của pool."
  ],
  "c-233": [
    "✅ Hiểu nhanh: Ánh xạ bộ nhớ tạo bằng mmap() thì phải gỡ bằng cặp bài trùng munmap().",
    "❌ Mấy câu kia sai vì: free() dùng cho heap, close() chỉ đóng file descriptor chứ chưa gỡ ánh xạ, còn shm_unlink() là xóa tên file trong /dev/shm."
  ],
  "c-234": [
    "✅ Hiểu nhanh: SEI trong JAX-WS giống bản hợp đồng (interface) liệt kê các hàm Web Service cung cấp, tách riêng khỏi phần code xử lý bên dưới.",
    "❌ Mấy câu kia sai vì: SEI không cấu hình DB, không thay thế WSDL và dùng trực tiếp khi chạy thật chứ không phải chỉ để viết unit test."
  ],
  "c-235": [
    "✅ Hiểu nhanh: Twisted/Tornado chạy trên 1 event loop duy nhất, nên gọi time.sleep(2) sẽ làm đơ cả server; hãy dùng timer bất đồng bộ hoặc đẩy việc nặng sang thread pool.",
    "❌ Mấy câu kia sai vì: Event loop không tự đẻ thread phụ khi gặp hàm chặn, nên một chỗ ngủ là toàn bộ kết nối khác đều vạ lây."
  ],
  "c-236": [
    "✅ Hiểu nhanh: Đặt send buffer kernel quá to làm tin real-time cũ kẹt cứng bên dưới không sửa được; cần thu nhỏ nó hoặc dùng TCP_NOTSENT_LOWAT để giữ quyền drop/ghi đè tin cũ trên app.",
    "❌ Mấy câu kia sai vì: Phình buffer lên 64 MB càng trễ nặng; TCP_NODELAY không giải quyết kẹt mạng; gom batch 10 giây thì mất chất real-time."
  ],
  "c-237": [
    "✅ Hiểu nhanh: Nếu rơi đúng mấy gói cuối luồng thì không có gói sau để thấy khoảng trống; bên gửi cần định kỳ phát heartbeat báo seq cao nhất để bên nhận biết đường đòi lại.",
    "❌ Mấy câu kia sai vì: Bên nhận không thể tự đoán gửi NACK bừa; giao thức tự xây trên UDP không có timeout TCP; tăng TTL cũng không cứu được gói mất do nghẽn."
  ],
  "c-238": [
    "✅ Hiểu nhanh: Tắt SecurityManager và mở codebase tùy ý chẳng khác nào cho phép client nạp code lạ từ xa lên chạy thẳng với toàn quyền trên server chấm điểm (lỗi RCE).",
    "❌ Mấy câu kia sai vì: SecurityManager kiểm soát quyền lúc chạy chứ không biên dịch Java, RMI Registry vẫn chạy không cần nó và nó cũng không làm nghẽn băng thông mạng."
  ],
  "c-239": [
    "✅ Hiểu nhanh: TCP là dòng byte liền mạch không giữ ranh giới gói tin, nên trong Twisted cần dùng LineReceiver (hoặc tự buffer) để cắt đúng từng message.",
    "❌ Mấy câu kia sai vì: flush() hay tắt Nagle ở đầu gửi không ngăn đầu nhận đọc dính hoặc đứt gói; đổi sang UDP thì mất tính tin cậy của TCP."
  ],
  "c-240": [
    "✅ Hiểu nhanh: Theo thiết kế FSM, unit đã DEAD thì không có đường chuyển sang ATTACK; nếu nhận nhầm lệnh cũ hoặc gói gian lận thì server cứ bỏ qua an toàn.",
    "❌ Mấy câu kia sai vì: Hồi sinh hay đưa về IDLE làm sai luật chơi, còn ném exception làm sập game loop sẽ khiến cả phòng bị văng."
  ],
  "c-241": [
    "✅ Hiểu nhanh: Mô hình Reactor chỉ dùng một hoặc vài luồng kết hợp selector để canh chừng hàng loạt socket non-blocking cùng lúc, hễ ai có sự kiện thì mới xử lý.",
    "❌ Mấy câu kia sai vì: Tạo mỗi kết nối 1 process hay 1 thread chặn trên read() rất tốn RAM và context switch; Fork/Join dùng cho tính toán CPU chứ không canh socket."
  ],
  "c-242": [
    "✅ Hiểu nhanh: Hàng đợi trước stage 2 ùn tắc đầy ắp còn sau nó lại trống trơn, chứng tỏ stage 2 xử lý chậm nhất — chính nó là nút cổ chai cần tối ưu hoặc thêm consumer.",
    "❌ Mấy câu kia sai vì: Stage 1 đẩy rất nhanh, stage 3 thì đang đói việc nên thêm người cho 2 chỗ đó vô ích, và hàng đợi không hề bị lỗi."
  ],
  "c-243": [
    "✅ Hiểu nhanh: Parser IMAP phải đọc đúng n byte cho khối literal {n} (vì bên trong có cả dấu xuống dòng CRLF) và sẵn sàng hứng các dòng untagged (*) server bắn về bất chợt.",
    "❌ Mấy câu kia sai vì: Chỉ readLine() sẽ cắt đứt ngang nội dung literal chứa CRLF, và không phải dòng untagged nào cũng thuộc về lệnh vừa gửi."
  ],
  "c-244": [
    "✅ Hiểu nhanh: Vận hành SOAP khá cồng kềnh vì XML tốn băng thông/CPU, khó ghép với hệ thống REST/gRPC mới và phải giữ file WSDL đồng bộ cẩn thận.",
    "❌ Mấy câu kia sai vì: SOAP nặng nề chứ hoàn toàn không tự động chạy nhanh hơn các giao thức gọn nhẹ như REST/JSON hay gRPC."
  ],
  "c-245": [
    "✅ Hiểu nhanh: CPU DB mới 35% mà phần lớn độ trễ lại nằm ở bước chờ mượn kết nối, chứng tỏ DB chưa quá tải; chỉ cần tăng pool vừa phải và hạn chế luồng vào quá đông.",
    "❌ Mấy câu kia sai vì: Không phải DB yếu, không phải lỗi driver JDBC và cũng chẳng liên quan tới mất gói mạng để mà bật TCP_NODELAY."
  ],
  "c-246": [
    "✅ Hiểu nhanh: Ghi HeapByteBuffer lớn ra socket, JDK phải chép tạm qua direct buffer cache riêng theo từng thread nên native memory phình to; hãy chỉnh jdk.nio.maxCachedBufferSize.",
    "❌ Mấy câu kia sai vì: Kernel không nhân bản heap buffer, SocketChannel không tự nén dữ liệu và GC cũng không dọn được cache direct buffer đang bám theo ThreadLocal."
  ],
  "c-247": [
    "✅ Hiểu nhanh: Đừng nhét tin nhịp tim chung hàng với log debug kẻo bị kẹt lây; hãy tách hàng đợi ưu tiên cho nhịp tim và mạnh dạn vứt bớt log khi quá tải.",
    "❌ Mấy câu kia sai vì: Phình buffer chỉ làm tin xếp hàng trễ hơn, drop bừa dễ mất nhịp tim, còn gom batch theo phút thì bệnh nhân chờ không nổi."
  ],
  "c-248": [
    "✅ Hiểu nhanh: WS-Policy chỉ là khung sườn chung, muốn khai báo cụ thể yêu cầu bảo mật (ký số, mã hóa, token) thì phải ghép thêm phần mở rộng WS-SecurityPolicy.",
    "❌ Mấy câu kia sai vì: WS-Addressing lo định tuyến, UDDI lo danh bạ dịch vụ còn XSD chỉ định nghĩa cấu trúc XML chứ không quy định bảo mật."
  ],
  "c-249": [
    "✅ Hiểu nhanh: UIDVALIDITY đổi nghĩa là bảng mã UID cũ trong hộp thư đã bị xáo trộn lại; client bắt buộc phải xóa cache cũ và đồng bộ lại từ đầu.",
    "❌ Mấy câu kia sai vì: Đây là chỉ dấu đồng bộ hộp thư, không liên quan mật khẩu hay gửi lại thư và tuyệt đối không được bỏ qua kẻo hiển thị nhầm mail."
  ],
  "c-250": [
    "✅ Hiểu nhanh: PIM-SM lúc đầu gom qua điểm hẹn RP theo cây chung (*,G) rồi mới chuyển sang cây nguồn (S,G); còn PIM-SSM biết sẵn nguồn nên dựng thẳng cây (S,G) luôn.",
    "❌ Mấy câu kia sai vì: PIM-SSM không dùng điểm hẹn RP, và trò flood rồi cắt tỉa (prune) là kiểu của PIM-DM chứ không phải SSM."
  ],
  "c-251": [
    "✅ Hiểu nhanh: SOAP Document-style coi Body là cả một tài liệu XML tự do miễn khớp schema XSD, không bị gò bó theo tên hàm và tham số như kiểu RPC-style.",
    "❌ Mấy câu kia sai vì: Document-style vẫn chạy tốt với WSDL, HTTP và báo lỗi SOAP Fault bình thường."
  ],
  "c-252": [
    "✅ Hiểu nhanh: Area of Interest (AOI) giúp game server lọc ra đúng những gì nằm quanh tầm mắt người chơi để gửi, đỡ tốn băng thông và CPU vô ích cho cả hai đầu.",
    "❌ Mấy câu kia sai vì: AOI không tự tăng tick rate, không thay thế logic chống hack của server và không phải hệ thống ghép trận (matchmaking)."
  ],
  "c-253": [
    "✅ Hiểu nhanh: Quên gọi io_uring_cqe_seen() làm con trỏ CQ head đứng im; app cứ đọc đi đọc lại kết quả cũ còn hàng đợi CQ thì đầy ứ làm tràn mất kết quả mới.",
    "❌ Mấy câu kia sai vì: Lỗi này do user-space quên dịch con trỏ đọc, không phải kernel thiếu quyền, SQ tail reset hay ghi đè user_data."
  ],
  "c-254": [
    "✅ Hiểu nhanh: Đạt mức 1 triệu tin/giây cho 1 gửi - 1 nhận nên dùng ring buffer SPSC không khóa (như Disruptor/JCTools) kết hợp gom batch; ArrayBlockingQueue sẽ vướng khóa lock.",
    "❌ Mấy câu kia sai vì: Collections.synchronizedList khóa thô toàn bộ và không chuẩn kiểu hàng đợi blocking nên sẽ nghẽn nặng ngay ở tải thấp."
  ],
  "c-255": [
    "✅ Hiểu nhanh: SPF giống như danh sách trắng: server nhận sẽ tra bản ghi DNS TXT của domain gửi để xem IP đang kết nối SMTP có được phép gửi thư hộ hay không.",
    "❌ Mấy câu kia sai vì: Kiểm tra chữ ký số là việc của DKIM; SPF không đo độ dài tiêu đề thư và cũng không check xem tài khoản nhận có tồn tại không."
  ],
  "c-256": [
    "✅ Hiểu nhanh: Trong Java RMI, bind() giúp đăng ký tên cho đối tượng từ xa như kiểu giữ chỗ độc quyền; nếu tên đã có người lấy rồi là nó ném lỗi ngay.",
    "❌ Mấy câu kia sai vì: rebind() thì ghi đè tên cũ không báo lỗi, lookup() dùng để tìm, còn list() chỉ liệt kê danh sách tên."
  ],
  "c-257": [
    "✅ Hiểu nhanh: Buffer đầy khiến write() ghi dở làm response bị cắt nếu không gửi nốt; quên chuyển tiếp half-close (shutdownOutput) thì kết nối bị treo.",
    "❌ Mấy câu kia sai vì: round-robin hay health check không làm cắt dữ liệu, còn L4 proxy chỉ đẩy byte nên không phân biệt HTTP/1.1 hay HTTP/2."
  ],
  "c-258": [
    "✅ Hiểu nhanh: Khi UDP 443 bị chặn, QUIC thất bại hoặc thua cuộc đua kết nối nên trình duyệt tự động fallback sang HTTP/2 hoặc HTTP/1.1 chạy trên TCP.",
    "❌ Mấy câu kia sai vì: server không đổi port UDP bừa bãi, trình duyệt cũng không gói QUIC trong ICMP hay báo lỗi nghỉ tải khi TCP vẫn thông."
  ],
  "c-259": [
    "✅ Hiểu nhanh: UDP gọi connect() sẽ gắn với đích cố định, nên khi server trả ICMP Port Unreachable, kernel đối chiếu được và báo ECONNREFUSED ở lần recv() kế tiếp.",
    "❌ Mấy câu kia sai vì: UDP không đổi thành TCP để có RST, firewall chặn thì lỗi ngay lúc send(), và UDP không tự quy định gói rỗng báo từ chối."
  ],
  "c-260": [
    "✅ Hiểu nhanh: bind() giống đăng ký mới, trùng tên là báo lỗi; còn rebind() dùng khi muốn ghi đè tên cũ bằng đối tượng mới (rất tiện lúc restart server).",
    "❌ Mấy câu kia sai vì: cả hai đều dùng ở phía server để đăng ký dịch vụ, không cái nào mã hóa dữ liệu và cách xử lý trùng tên cũng khác hẳn nhau."
  ],
  "c-261": [
    "✅ Hiểu nhanh: (tail − head) là số phần tử chưa đọc trong ring buffer cỡ N, nên trước khi ghi phải kiểm tra tail − head < N để chắc còn ô trống, tránh ghi đè.",
    "❌ Mấy câu kia sai vì: tăng buffer gấp 10 chỉ trì hoãn lỗi tràn, bỏ sequence làm mất đồng bộ, còn reset head/tail về 0 sẽ mất hết dữ liệu cũ."
  ],
  "c-262": [
    "✅ Hiểu nhanh: SecurityManager đóng vai trò bảo vệ gác cổng, kiểm tra quyền mở file hay kết nối mạng khi RMI tải và chạy code từ xa.",
    "❌ Mấy câu kia sai vì: ClassLoader chỉ nạp bytecode, RMIRegistry chỉ lưu danh bạ tên-stub, còn ObjectInputStream chỉ làm nhiệm vụ deserialize."
  ],
  "c-263": [
    "✅ Hiểu nhanh: /health cho LB chỉ nên check nông xem backend còn sống, tách riêng check sâu DB và fail-open khi cả pool đỏ để DB chậm không làm rụng cả cụm.",
    "❌ Mấy câu kia sai vì: tăng timeout làm phát hiện máy chết quá chậm, bỏ check sẽ đẩy khách vào máy sập, còn thêm backend chỉ làm DB nghẽn thêm."
  ],
  "c-264": [
    "✅ Hiểu nhanh: Dải 232.x là multicast lọc đúng nguồn (SSM), nên sender phải bind/IP_MULTICAST_IF đúng IP 10.1.1.10 hoặc receiver join đúng nguồn 10.1.1.11.",
    "❌ Mấy câu kia sai vì: tắt IGMP snooping không chữa lệch IP nguồn, dải 232 không dùng IP_ADD_MEMBERSHIP mọi nguồn, còn TTL chỉ chỉnh số hop."
  ],
  "c-265": [
    "✅ Hiểu nhanh: Lỗi đi hết chuỗi Deferred mà không ai hứng sẽ báo 'Unhandled error'; gắn thêm errback ở cuối chuỗi để bắt và xử lý hết lỗi.",
    "❌ Mấy câu kia sai vì: tăng thread pool không sửa được lỗi thiếu errback, gọi callback 2 lần văng lỗi ngay, còn reactor.stop() làm tắt luôn tiến trình."
  ],
  "c-266": [
    "✅ Hiểu nhanh: RTT giữ ~250 ms từ hop 8 tới đích là trễ thật, nhưng mạng hay đi một đường về một nẻo nên có thể nghẽn ở chiều về; cần trace hai chiều.",
    "❌ Mấy câu kia sai vì: rate-limit ICMP chỉ làm trễ riêng một hop chứ không giữ nguyên tới đích, và chưa đo chiều về thì chưa kết luận được nghẽn chiều đi."
  ],
  "c-267": [
    "✅ Hiểu nhanh: Hàng đợi phình to dần y như quán đông khách mà bếp làm không kịp: consumer đang xử lý chậm hơn tốc độ producer đẩy việc vào.",
    "❌ Mấy câu kia sai vì: producer ngừng gửi thì hàng đợi phải cạn dần, còn rò bộ nhớ hay mất gói trên mạng không làm queue giữa 2 stage đầy lên đều đặn."
  ],
  "c-268": [
    "✅ Hiểu nhanh: Giải mã TLS tại LB giúp LB đọc HTTP để định tuyến L7 và đỡ tốn CPU cho backend; cần bảo mật nội bộ vẫn mã hóa lại được.",
    "❌ Mấy câu kia sai vì: LB vẫn cần certificate, đoạn client–LB vẫn được mã hóa, và việc này không tăng số kết nối tối đa của backend."
  ],
  "c-269": [
    "✅ Hiểu nhanh: Watermark ước lượng mốc thời gian sự kiện để biết lúc nào đóng cửa sổ tính toán; gói tin tới trễ sau mốc đó sẽ bị bỏ hoặc xử lý riêng.",
    "❌ Mấy câu kia sai vì: mã hóa luồng, giới hạn message mỗi giây hay đánh dấu commit đều là các cơ chế khác, không liên quan đến đóng cửa sổ event-time."
  ],
  "c-270": [
    "✅ Hiểu nhanh: Java 16+ hỗ trợ UDS kiểu stream: tạo địa chỉ UnixDomainSocketAddress.of(path), mở kênh StandardProtocolFamily.UNIX, và nhớ xóa file socket khi tắt server.",
    "❌ Mấy câu kia sai vì: Java 16+ chỉ hỗ trợ UDS cho SocketChannel/ServerSocketChannel (stream), không hỗ trợ DatagramSocket."
  ],
  "c-271": [
    "✅ Hiểu nhanh: Gọi hàm từ xa tốn chi phí mạng và dễ gặp lỗi một phần (mất gói, timeout), nên phải xử lý ngoại lệ kỹ hơn gọi hàm trong cùng JVM.",
    "❌ Mấy câu kia sai vì: gọi qua mạng luôn chậm hơn gọi cục bộ, RMI bắt buộc định nghĩa Remote interface và vẫn truyền được kiểu nguyên thủy."
  ],
  "c-272": [
    "✅ Hiểu nhanh: Dùng ObjectInputFilter để whitelist đúng những class an toàn khi deserialize, kết hợp cập nhật Java bản vá mới để chặn đứng RCE.",
    "❌ Mấy câu kia sai vì: tăng heap không chống được thực thi mã, chạy quyền root còn nguy hiểm hơn, và bỏ RemoteException là sai quy tắc RMI."
  ],
  "c-273": [
    "✅ Hiểu nhanh: Ngồi chơi lâu (10s), Linux TCP tự đưa cwnd về initial window nên phải chạy lại slow start; đặt tcp_slow_start_after_idle = 0 để giữ tốc độ cũ.",
    "❌ Mấy câu kia sai vì: Nagle chỉ giữ các gói nhỏ chưa đủ cỡ, còn rwnd và ssthresh không bị reset về 0 khi kết nối idle."
  ],
  "c-274": [
    "✅ Hiểu nhanh: Trong mạng BitTorrent DHT, mỗi torrent có một 'chứng minh thư' duy nhất là mã băm Infohash (SHA-1 160 bit của phần info trong file torrent) để tìm peer.",
    "❌ Mấy câu kia sai vì: tên file dễ trùng, dung lượng không định danh được file, còn DHT chạy không phụ thuộc vào IP của tracker."
  ],
  "c-275": [
    "✅ Hiểu nhanh: Đổi kiểu sang int mà giữ nguyên WSDL cũ thì client vẫn gửi string theo hợp đồng cũ, làm server lỗi parse hoặc trả SOAP Fault.",
    "❌ Mấy câu kia sai vì: WSDL dùng để sinh code chứ không phải tham khảo cho vui, và SOAP hay UDDI không tự động cập nhật code client."
  ],
  "c-276": [
    "✅ Hiểu nhanh: Từ Java 21, gọi Executors.newVirtualThreadPerTaskExecutor() là chuẩn bài để cứ mỗi task mới lại chạy trên một virtual thread siêu nhẹ.",
    "❌ Mấy câu kia sai vì: newFixedThreadPool, newWorkStealingPool và newCachedThreadPool đều dùng platform thread nặng của hệ điều hành."
  ],
  "c-277": [
    "✅ Hiểu nhanh: Direct ByteBuffer nằm ngoài Java heap nên có địa chỉ cố định; lúc OS đọc/ghi mạng hay file chỉ việc lấy thẳng mà không cần copy qua vùng nhớ tạm.",
    "❌ Mấy câu kia sai vì: Direct buffer không bị GC dời chỗ, dùng được cho cả mạng lẫn file, và không bị giới hạn mức 64 KB."
  ],
  "c-278": [
    "✅ Hiểu nhanh: Ánh xạ IP multicast sang MAC 01:00:5e chỉ dùng 23 bit cuối (bỏ 5 bit), nên 32 địa chỉ IP trùng một MAC làm NIC nhận nhầm frame ở tầng L2.",
    "❌ Mấy câu kia sai vì: IGMP snooping không gộp nhóm, TTL chỉ đếm số hop, còn router không tự đẩy mọi nhóm multicast về host khi host chưa join."
  ],
  "c-279": [
    "✅ Hiểu nhanh: Trong io_uring, việc nào xong trước thì trả CQE trước bất kể thứ tự gửi; dùng trường user_data để nhận mặt kết quả, trừ khi có link các SQE lại.",
    "❌ Mấy câu kia sai vì: thứ tự hoàn thành không cố định trước sau, và kernel cũng không vứt bỏ CQE của yêu cầu sau khi yêu cầu trước chưa xong."
  ],
  "c-280": [
    "✅ Hiểu nhanh: Trong WS-ReliableMessaging, bên nhận sẽ gửi lại Acknowledgment báo đã nhận được những gói nào để bên gửi yên tâm hoặc biết đường gửi lại.",
    "❌ Mấy câu kia sai vì: SOAP Header không để rỗng, còn UDDI chỉ để tra cứu dịch vụ và WSDL dùng mô tả hàm chứ không báo nhận gói tin."
  ],
  "c-281": [
    "✅ Hiểu nhanh: RTT 1,2s dài hơn chu kỳ gửi 1s nên reply về trễ; hãy lưu bảng (Sequence → thời điểm gửi) để khớp mọi reply đến muộn và tính đúng RTT.",
    "❌ Mấy câu kia sai vì: tăng TTL không tăng tốc độ mạng, reply không lỗi checksum, và Type 11 là Time Exceeded chứ không phải Echo Reply."
  ],
  "c-282": [
    "✅ Hiểu nhanh: POSIX shared memory do kernel giữ, nên tiến trình thoát rồi nó vẫn còn trong /dev/shm tới khi gọi shm_unlink() hoặc reboot.",
    "❌ Mấy câu kia sai vì: kernel không hẹn giờ 60s tự xóa, munmap() chỉ ngắt ánh xạ chứ không xóa object, và /dev/shm nằm trên RAM."
  ],
  "c-283": [
    "✅ Hiểu nhanh: Chuẩn ICMPv4 quy định gói ping đi hỏi (Echo Request) mang Type = 8, còn gói trả lời về (Echo Reply) mang Type = 0.",
    "❌ Mấy câu kia sai vì: 0 và 8 là ngược thứ tự, 3 và 11 là Destination Unreachable với Time Exceeded, còn 13 và 14 là Timestamp."
  ],
  "c-284": [
    "✅ Hiểu nhanh: Dùng delta compression để server chỉ gửi phần dữ liệu thay đổi so với mốc snapshot client đã nhận, đỡ tốn băng thông hơn gửi lại toàn bộ.",
    "❌ Mấy câu kia sai vì: hạ tick 1 Hz làm game giật lag, nén zip qua TCP vừa nặng vừa dễ trễ gói, còn gửi qua email thì quá vô lý."
  ],
  "c-285": [
    "✅ Hiểu nhanh: Chuẩn QUIC chia số thứ tự gói thành đúng 3 không gian riêng biệt theo mức mã hóa: Initial, Handshake và Application Data để tránh rối khi ACK.",
    "❌ Mấy câu kia sai vì: các tên Client/Server space, Stream/Datagram space hay Control/Data space đều không tồn tại trong đặc tả QUIC."
  ],
  "c-286": [
    "✅ Hiểu nhanh: Dù tốc độ nạp là 100 token/s (2 giây nạp được 200), nhưng cái xô chỉ chứa tối đa 50 token nên lúc gửi đột ngột chỉ đẩy đi ngay được đúng 50 message.",
    "❌ Mấy câu kia sai vì: 200 hay 250 đều vượt sức chứa tối đa của xô (50), còn 100 là nhầm sang tốc độ nạp theo giây."
  ],
  "c-287": [
    "✅ Hiểu nhanh: Để không ảnh hưởng request sau, pool tốt như HikariCP sẽ reset lại autoCommit/isolation bị đổi và rollback giao dịch dở dang khi trả kết nối.",
    "❌ Mấy câu kia sai vì: không phải pool nào cũng giữ nguyên trạng thái hỏng, và pool không bao giờ tự commit giao dịch dở dang vì dễ hỏng dữ liệu."
  ],
  "c-288": [
    "✅ Hiểu nhanh: Số 3 đổi sang nhị phân là 11: bit cuối bằng 1 là Server mở, bit kế bằng 1 là một chiều (unidirectional), nên Stream ID = 3 là server-initiated, unidirectional.",
    "❌ Mấy câu kia sai vì: bit cuối 0 mới là client mở, còn bit kế bằng 0 mới là hai chiều (bidirectional)."
  ],
  "c-289": [
    "✅ Hiểu nhanh: Mỗi receiver có thể rớt gói khác nhau, nên 1 gói FEC parity đủ giúp nhiều máy tự vá đúng chỗ mình thiếu trong cùng block mà khỏi gửi lại lẻ tẻ.",
    "❌ Mấy câu kia sai vì: parity không làm nhanh handshake, vẫn cần NACK khi mất quá số gói parity, và cỡ gói parity ngang ngửa gói dữ liệu gốc."
  ],
  "c-290": [
    "✅ Hiểu nhanh: Xếp lịch hẹn theo tick hết hạn vào priority queue (min-heap); mỗi vòng game loop chỉ cần ngó đầu hàng đợi xem tới giờ chưa là xử lý cực nhanh.",
    "❌ Mấy câu kia sai vì: tạo thread sleep cho mỗi nhà sẽ nổ RAM/CPU, để client đếm giờ thì dễ bị hack, còn quét database mỗi tick thì quá chậm."
  ],
  "c-291": [
    "✅ Hiểu nhanh: Dùng RMI thực tế hay vướng: khó qua firewall/NAT vì port động, bị khóa cứng vào hệ Java, và phải cấu hình security policy/codebase cẩn thận.",
    "❌ Mấy câu kia sai vì: Java Serialization khá cồng kềnh nên RMI không thể luôn nhanh hơn gRPC hay REST trong mọi trường hợp."
  ],
  "c-292": [
    "✅ Hiểu nhanh: Unicast phải gửi riêng 50 bản cho 50 máy nên tốn 50 × 10 = 500 Mbps ở đầu phát; còn multicast chỉ phát đúng 1 luồng 10 Mbps rồi router tự nhân bản ra.",
    "❌ Mấy câu kia sai vì: các đáp án còn lại đều đảo ngược bản chất giữa unicast/multicast hoặc tính sai phép nhân 50 × 10 Mbps."
  ],
  "c-293": [
    "✅ Hiểu nhanh: Hop 6 và đích vẫn nhanh (25–27 ms) chứng tỏ gói đi qua hop 5 vẫn vèo vèo; hop 5 chỉ chậm hoặc rate-limit ở CPU xử lý phản hồi ICMP cho traceroute thôi.",
    "❌ Mấy câu kia sai vì: nếu hop 5 nghẽn thật, mất gói hay bị loop thì mọi hop phía sau nó cũng phải chậm hoặc lỗi theo."
  ],
  "c-294": [
    "✅ Hiểu nhanh: Gọi mmap() cực nhanh vì OS mới chỉ đánh dấu bản đồ địa chỉ ảo cho file 5 GB chứ chưa đọc gì lên RAM; đụng tới đâu mới nạp lười tới đó qua page fault.",
    "❌ Mấy câu kia sai vì: kernel không nén file, không đọc trước song song cả 5 GB lúc gọi mmap(), và cũng không hề bỏ qua phần sau 4 KB đầu."
  ],
  "c-295": [
    "✅ Hiểu nhanh: cwnd là hạn mức bên gửi tự chỉnh theo tình trạng mạng để kiểm soát lượng dữ liệu đang bay trên đường mà chưa nhận được ACK.",
    "❌ Mấy câu kia sai vì: kích thước đệm bên nhận báo lên là rwnd, cỡ segment tối đa là MSS, còn số lần thử lại thuộc cơ chế retransmit."
  ],
  "c-296": [
    "✅ Hiểu nhanh: Để xử lý kẹt dữ liệu (backpressure), Reactor dùng onBackpressureBuffer (đệm tạm) và onBackpressureDrop (vứt bớt phần dư).",
    "❌ Mấy câu kia sai vì: subscribeOn chỉ chọn thread thực thi, còn flatMapIterable dùng biến đổi và trải phẳng phần tử chứ không xử lý tràn."
  ],
  "c-297": [
    "✅ Hiểu nhanh: Remote interface của RMI bắt buộc kế thừa java.rmi.Remote, mọi hàm đều throws RemoteException và tham số/kết quả phải Serializable (trừ remote object).",
    "❌ Mấy câu kia sai vì: RMI gọi hàm gắn với đối tượng cụ thể thông qua stub, chứ không bắt buộc hay hỗ trợ gọi hàm static từ xa."
  ],
  "c-298": [
    "✅ Hiểu nhanh: Memory pool kiểu như chuẩn bị sẵn một rổ đĩa sạch dùng xoay vòng thay vì mỗi lần ăn lại đi nặn đĩa mới rồi đập bỏ, giúp giảm tốn CPU và đỡ phân mảnh RAM.",
    "❌ Mấy câu kia sai vì: swap là bộ nhớ đĩa chậm rì, đệm card mạng là phần cứng trên NIC, còn nén RAM là việc riêng của hệ điều hành."
  ],
  "c-299": [
    "✅ Hiểu nhanh: Dù tên là 'slow start' nhưng cwnd lại tăng gấp đôi sau mỗi vòng RTT (1, 2, 4, 8...) khi không mất gói để nhanh chóng dò băng thông.",
    "❌ Mấy câu kia sai vì: tăng cộng 1 MSS mỗi RTT thuộc Congestion Avoidance, không đổi là sai, còn tăng hàm bậc ba là đặc trưng của CUBIC."
  ],
  "c-300": [
    "✅ Hiểu nhanh: Gắn nhiều chuẩn WS-* làm cấu hình/bảo trì phức tạp lên, nên phải xét kỹ nhu cầu thực tế và độ tương thích giữa các thư viện khác nhau.",
    "❌ Mấy câu kia sai vì: WS-* không miễn phí hiệu năng; xử lý XML, ký số và theo dõi trạng thái đều tốn rất nhiều CPU và băng thông."
  ],
  "c-301": [
    "✅ Hiểu nhanh: Khi thời gian xử lý biến thiên mạnh, Least Connections/P2C giảm tail latency tốt hơn round-robin; cần đo p99, phân bố tải và giả lập 1 backend chậm để test.",
    "❌ Mấy câu kia sai vì: round-robin chia mù theo lượt nên dễ dồn ứ vào máy đang bận, làm p99 tăng vọt."
  ],
  "c-302": [
    "✅ Hiểu nhanh: Nhân thẳng lên: 100 người × 20 tick/s × 200 byte = 400.000 byte/s ≈ 400 KB/s; đổi sang bit (nhân 8) sẽ ra xấp xỉ 3,2 Mbps.",
    "❌ Mấy câu kia sai vì: 40 KB/s và 320 kbps bị tính thiếu 10 lần, còn 40 MB/s lại nhân dư tới 100 lần."
  ],
  "c-303": [
    "✅ Hiểu nhanh: Có SecurityManager mà thiếu quyền trong policy thì lúc code từ xa đòi kết nối mạng, JVM lập tức chặn lại và ném AccessControlException.",
    "❌ Mấy câu kia sai vì: JVM không tự cấp toàn quyền hay tự tắt SecurityManager khi thiếu quyền, và các client hợp lệ ở Registry vẫn nối bình thường."
  ],
  "c-304": [
    "✅ Hiểu nhanh: RMI Activation cho phép khởi tạo đối tượng theo yêu cầu (on-demand) để đỡ tốn RAM, dùng lớp nền Activatable và được ActivationGroup quản lý JVM.",
    "❌ Mấy câu kia sai vì: tính năng này không hề bắt tắt SecurityManager, ngược lại còn cần policy bảo mật để kiểm soát việc kích hoạt."
  ],
  "c-305": [
    "✅ Hiểu nhanh: Trong phong bì SOAP Envelope, thẻ Body là chỗ chứa nội dung nghiệp vụ chính như tham số gọi hàm hay kết quả trả về.",
    "❌ Mấy câu kia sai vì: Header chứa thông tin phụ trợ (xác thực, định tuyến), Fault là thẻ con báo lỗi nằm trong Body, còn Envelope là vỏ bọc ngoài cùng."
  ],
  "c-306": [
    "✅ Hiểu nhanh: Request nặng nhẹ khác nhau mà chia đều lượt kiểu round-robin dễ dồn ứ một máy; chọn Least Connections để đẩy về máy ít việc đang chờ nhất.",
    "❌ Mấy câu kia sai vì: round-robin vẫn hỗ trợ HTTP và không tự làm mất request, nhưng chia đều đầu việc không có nghĩa là tải trên các máy đều nhau."
  ],
  "c-307": [
    "✅ Hiểu nhanh: UDS gắn với một file trên ổ đĩa; server sập ngang thì file đó còn kẹt lại, lần sau bind() đụng mặt là báo lỗi ngay nên phải unlink() xóa trước.",
    "❌ Mấy câu kia sai vì: TIME_WAIT và SO_REUSEADDR là chuyện của port TCP, kernel không tự dọn file sau 60s, còn dài quá 108 byte ra lỗi tên dài."
  ],
  "c-308": [
    "✅ Hiểu nhanh: Khi bên nhận chậm, onBackpressureLatest chỉ giữ đúng 1 món mới nhất, vứt hết đồ cũ ở giữa để khi rảnh là nhận ngay trạng thái mới tinh.",
    "❌ Mấy câu kia sai vì: gom hết là onBackpressureBuffer, báo lỗi ngay là onBackpressureError, còn Reactor chạy non-blocking nên không chặn bên gửi."
  ],
  "c-309": [
    "✅ Hiểu nhanh: Hàng chung giúp ai rảnh tự bốc việc (cân tải tốt); hàng riêng đỡ tranh lock và chia theo key sẽ giữ đúng thứ tự từng key.",
    "❌ Mấy câu kia sai vì: khi task nặng nhẹ chênh lệch, hàng riêng dễ bị 1 task lâu làm tắc cả hàng sau (head-of-line) dù máy khác rảnh."
  ],
  "c-310": [
    "✅ Hiểu nhanh: Hàm read() chặn truyền thống không thèm nghe lệnh interrupt của shutdownNow(), nên phải đóng thẳng socket để read() văng SocketException mà thoát.",
    "❌ Mấy câu kia sai vì: Thread.stop() quá nguy hiểm đã bị bỏ, còn gọi lại shutdownNow() hay chờ vô hạn thì read() vẫn cứ đứng trơ ra đó."
  ],
  "c-311": [
    "✅ Hiểu nhanh: Muốn chạy lẹ một SOAP endpoint mà khỏi cài Tomcat hay server nặng nề thì gọi Endpoint.publish(), Java có sẵn HTTP server nhúng lo giùm.",
    "❌ Mấy câu kia sai vì: Registry.bind() và Naming.rebind() là của Java RMI, còn ServiceFactory.create() thuộc JAX-RPC cũ để tạo client."
  ],
  "c-312": [
    "✅ Hiểu nhanh: Ở 2% mất gói, HTTP/3 nhanh hơn vì QUIC tách riêng từng stream nên mất 1 gói không làm kẹt các stream khác, lại khôi phục gói chuẩn hơn.",
    "❌ Mấy câu kia sai vì: HTTP/3 không tự nén ảnh, QUIC vẫn kiểm soát nghẽn đàng hoàng, và TCP luôn truyền lại chứ không chịu thua ở 1%."
  ],
  "c-313": [
    "✅ Hiểu nhanh: Cờ MAP_SHARED giống như mở chung một tờ giấy nháp: tiến trình nào sửa vào vùng nhớ thì tiến trình khác thấy liền và kernel ghi xuống file gốc.",
    "❌ Mấy câu kia sai vì: sửa riêng mình thấy là MAP_PRIVATE, chỉ đọc do cờ quyền prot quyết định, còn mmap chỉ dùng nội bộ trên một máy."
  ],
  "c-314": [
    "✅ Hiểu nhanh: Xin buffer to hơn chunk size thì Netty đẩy ra ngoài pool (unpooled huge), cấp/hủy thẳng với OS cực tốn sức nên tốt nhất là chia nhỏ hay stream.",
    "❌ Mấy câu kia sai vì: Netty không tự tăng chunk size lúc chạy, cũng không ném lỗi ngay hay tự ghép nhiều chunk nếu bạn không dùng CompositeByteBuf."
  ],
  "c-315": [
    "✅ Hiểu nhanh: Không bắt lỗi thì một message hư đủ giết chết luôn thread consumer trong im lặng; phải try-catch, ghi log rồi đẩy nó qua dead-letter queue.",
    "❌ Mấy câu kia sai vì: nới hàng đợi chỉ chờ tràn RAM, khởi động lại định kỳ là chữa cháy, còn thread daemon vẫn chết bình thường nếu dính exception."
  ],
  "c-316": [
    "✅ Hiểu nhanh: R1 thấy R2 nằm cùng mạng với A (đường tắt gần hơn), nên vẫn chuyển gói sang R2 giùm rồi gửi ICMP Redirect báo A lần sau đi thẳng tới R2.",
    "❌ Mấy câu kia sai vì: đường tới R2 vẫn thông nên không báo Unreachable, Source Quench đã lỗi thời, còn im lặng chuyển tiếp thì lần sau A vẫn đi vòng."
  ],
  "c-317": [
    "✅ Hiểu nhanh: Muốn chia sẻ nhanh như gió mà không chạm ổ cứng thì ném file vào /dev/shm vì đó là tmpfs nằm thẳng trên RAM.",
    "❌ Mấy câu kia sai vì: /var/log, /home hay /boot đều nằm trên đĩa vật lý, dùng MAP_SHARED ở đó sớm muộn kernel cũng đẩy dữ liệu xuống ổ."
  ],
  "c-318": [
    "✅ Hiểu nhanh: Server giật do xả rác (GC) nhiều quá; cách trị gốc là bớt tạo object tạm trong tick (dùng pool, tránh boxing), đổi GC độ trễ thấp và đo đạc lại.",
    "❌ Mấy câu kia sai vì: tăng tick rate càng đẻ rác nhanh hơn, gọi System.gc() mỗi tick làm đơ toàn server, còn biến static không giảm rác tạm."
  ],
  "c-319": [
    "✅ Hiểu nhanh: Trên vòng consistent hashing, máy nào mạnh gấp đôi thì cấp cho nó số vnode gấp đôi để tự nhiên gánh lượng key gấp đôi.",
    "❌ Mấy câu kia sai vì: đặt ở vị trí 0 không chia đều được tải, ôm hết replica gây nghẽn cổ chai, còn đổi hàm băm khác sẽ làm loạn vòng băm chung."
  ],
  "c-320": [
    "✅ Hiểu nhanh: QUIC chạy ở user space nên cập nhật lẹ hơn TCP trong kernel, lại gộp bắt tay mạng + TLS 1.3 gọn vào đúng 1 RTT (hoặc 0-RTT).",
    "❌ Mấy câu kia sai vì: QUIC đánh số theo từng gói chứ không tính theo byte gộp cả kết nối như TCP, và nó vẫn bắt buộc kiểm soát nghẽn."
  ],
  "c-321": [
    "✅ Hiểu nhanh: Dù TLS 1.3 mã hóa gần hết, gói chào ClientHello đầu tiên vẫn gửi trơn tên miền (SNI) để server biết đường chọn chứng chỉ; muốn giấu phải bật ECH.",
    "❌ Mấy câu kia sai vì: TLS 1.3 có mã hóa certificate và phần sau handshake, còn header HTTP Host nằm an toàn bên trong ống mã hóa rồi."
  ],
  "c-322": [
    "✅ Hiểu nhanh: Nhờ WS-ReliableMessaging, bên gửi sẽ giữ lại bản sao và tự gửi lại thông điệp SOAP cho tới khi nhận được giấy báo (ACK) hoặc hết lượt thử.",
    "❌ Mấy câu kia sai vì: không có chuyện hủy ngay hay ghi log bỏ mặc (thế thì hết 'reliable'), và WS-RM chỉ gắn header chứ không tự đổi sang UDP."
  ],
  "c-323": [
    "✅ Hiểu nhanh: Anonymous pipe như cái ống nước một chiều trong RAM, không có tên trên ổ đĩa nên thường tạo trước lúc fork() để tiến trình cha-con nói chuyện.",
    "❌ Mấy câu kia sai vì: nói hai chiều qua đường dẫn là Unix Domain Socket, giữ ranh giới message/ưu tiên là message queue, còn pipe không lưu xuống đĩa."
  ],
  "c-324": [
    "✅ Hiểu nhanh: Nếu file nhị phân nhỏ xíu thì công tách phần MIME của MTOM còn tốn hơn encode Base64 thẳng, chưa kể cả hai đầu phải cùng hỗ trợ XOP/MTOM.",
    "❌ Mấy câu kia sai vì: MTOM giúp nhẹ hơn Base64 chứ không gấp đôi, chuẩn này sinh ra cho SOAP 1.2 (dùng được với 1.1) và vẫn chạy chung với WS-Security."
  ],
  "c-325": [
    "✅ Hiểu nhanh: Số 16-bit chạy hết 65535 sẽ quay về 0; dùng (int16_t)(a - b) > 0 (RFC 1982) sẽ biết chuẩn xác gói nào mới hơn trong nửa vòng mà không sợ lật số.",
    "❌ Mấy câu kia sai vì: so a > b hay trừ kiểu 32-bit không dấu đều sai bét lúc vừa quay vòng qua 0, còn cộng hai số lại chả liên quan gì thứ tự."
  ],
  "c-326": [
    "✅ Hiểu nhanh: SOAP RPC-style mô phỏng y hệt cách gọi hàm từ xa, nên bên trong SOAP Body sẽ chứa tên phương thức cần gọi kèm danh sách tham số truyền vào.",
    "❌ Mấy câu kia sai vì: XSD schema và endpoint URL nằm trong file WSDL, còn mã trạng thái HTTP thuộc tầng vận chuyển bên ngoài Body."
  ],
  "c-327": [
    "✅ Hiểu nhanh: Thu cùng lúc cả hai đường A và B: gói nào tới trước theo số thứ tự thì lấy xử lý ngay, gói trùng đến sau vứt đi, chỉ báo thiếu khi cả hai cùng mất.",
    "❌ Mấy câu kia sai vì: chờ đứt hẳn mới đổi đường sẽ mất nhịp dữ liệu, xử lý cả hai gây trùng lệnh, còn mới mất 1 đường thì chưa cần đòi gửi bù."
  ],
  "c-328": [
    "✅ Hiểu nhanh: Mặc định chỉ client gọi được server; muốn server gọi ngược lại (callback) thì client phải gửi stub của chính mình (this) để server giữ mà gọi về.",
    "❌ Mấy câu kia sai vì: RMI không chép mã nguồn client, mọi hàm Remote vẫn phải khai báo RemoteException, và callback không nhằm giới hạn số client."
  ],
  "c-329": [
    "✅ Hiểu nhanh: Cả hai đều tăng dần TTL để dò từng chặng, chỉ khác gói mồi: tracert Windows dùng ICMP Echo, còn traceroute Linux bắn UDP port cao.",
    "❌ Mấy câu kia sai vì: đảo ngược hai công cụ là sai, cả hai không mặc định dùng TCP 80 hay IP Record Route."
  ],
  "c-330": [
    "✅ Hiểu nhanh: Gặp bên sản xuất nhanh quá thì hoặc giới hạn hàng đợi rồi chặn lại khi đầy (hãm phanh), hoặc bỏ bớt/gộp giữ tin mới nhất (xả tải có kiểm soát).",
    "❌ Mấy câu kia sai vì: nới buffer vô hạn sớm muộn cũng nổ RAM (OOM), còn phớt lờ tín hiệu quá tải sẽ làm sập luôn bên nhận."
  ],
  "c-331": [
    "✅ Hiểu nhanh: Zero-copy nghĩa là dữ liệu đi thẳng giữa các vùng đệm (hoặc dùng chung RAM), không phải chép đi chép lại tốn công CPU giữa kernel và user space.",
    "❌ Mấy câu kia sai vì: nó không nén dữ liệu về 0 byte, vẫn cần cấp buffer bình thường và kernel vẫn kiểm tra quyền truy cập đầy đủ."
  ],
  "c-332": [
    "✅ Hiểu nhanh: Khác với pipe chảy thành dòng byte dính liền, POSIX message queue giữ nguyên ranh giới từng tin nhắn và cho gắn độ ưu tiên để tin gấp lấy trước.",
    "❌ Mấy câu kia sai vì: nó chỉ chạy nội bộ trên một máy chứ không qua LAN, kích thước và số tin đều có trần giới hạn và vẫn đi qua kernel."
  ],
  "c-333": [
    "✅ Hiểu nhanh: Unix Domain Socket dùng họ địa chỉ AF_UNIX (tên khác là AF_LOCAL) để giao tiếp nội bộ qua file path, bỏ qua luôn tầng mạng TCP/IP rườm rà.",
    "❌ Mấy câu kia sai vì: AF_INET là mạng IPv4 (kể cả 127.0.0.1), AF_PACKET để bắt gói thô tầng L2, còn AF_NETLINK để app nói chuyện với kernel."
  ],
  "c-334": [
    "✅ Hiểu nhanh: UDP không tự hãm tốc nên phải tách thread đọc thật nhanh ra hàng đợi, nới SO_RCVBUF, canh lỗi RcvbufErrors và báo cảm biến giảm nhịp gửi.",
    "❌ Mấy câu kia sai vì: TCP_NODELAY chỉ có ở TCP, băm gói nhỏ 64 byte làm tăng tần suất đọc khiến nghẽn hơn, còn tắt checksum không giúp đọc kịp."
  ],
  "c-335": [
    "✅ Hiểu nhanh: io_uring dùng 2 hàng đợi vòng chung giữa app và kernel: app bỏ lệnh vào Submission Queue (SQ), xong việc kernel trả kết quả qua Completion Queue (CQ).",
    "❌ Mấy câu kia sai vì: Read/Write, Ready/Wait hay Input/Output Queue đều sai tên, mọi I/O đều đi qua cặp SQ và CQ."
  ],
  "c-336": [
    "✅ Hiểu nhanh: Mọi gói ICMP đều mở màn bằng 4 byte cố định: Type (8 bit) cho biết loại tin, Code (8 bit) nói chi tiết hơn và Checksum (16 bit) kiểm tra lỗi.",
    "❌ Mấy câu kia sai vì: Identifier/Sequence nằm ở 4 byte sau (chỉ có ở vài loại như Ping), Type không dài 16 bit, còn TTL nằm ở phần đầu IP."
  ],
  "c-337": [
    "✅ Hiểu nhanh: Để RTS server mượt mà dễ mở rộng: mỗi trận chạy một vòng lặp tick cố định riêng, I/O mạng non-blocking đẩy qua queue, còn matchmaking/DB tách thành service ngoài.",
    "❌ Mấy câu kia sai vì: dùng chung một lock toàn cục cho mọi trận thì khác gì bắt cả server xếp hàng chạy từng trận một, hết mở rộng."
  ],
  "c-338": [
    "✅ Hiểu nhanh: Một thread mất 200 ms (0,2 giây) xử lý 1 request → 1 giây nó làm được 5 request; có 50 thread nên tổng tối đa là 50 × 5 = 250 req/s.",
    "❌ Mấy câu kia sai vì: 50 req/s là nhầm mỗi thread chỉ chạy 1 req/s, còn 1.000 hay 10.000 req/s là đổi nhầm đơn vị mili-giây."
  ],
  "c-339": [
    "✅ Hiểu nhanh: MapMode.PRIVATE chạy kiểu copy-on-write: lúc đầu đọc chung dữ liệu file, hễ sửa gì thì nhân OS tách riêng bản nháp trong RAM cho bạn dùng, không ghi xuống đĩa.",
    "❌ Mấy câu kia sai vì: nó không cấm app khác đọc file, ghi thẳng xuống đĩa là READ_WRITE, và map kiểu này không tự động khóa file."
  ],
  "c-340": [
    "✅ Hiểu nhanh: 10 app × 50 kết nối = 500 kết nối, vượt xa trần 200 của PostgreSQL; phải hạ size pool từng app hoặc đặt PgBouncer gom kết nối ở giữa.",
    "❌ Mấy câu kia sai vì: tăng timeout chỉ làm chờ lâu thêm, giảm idleTimeout vô dụng lúc cao tải, còn bật leak detection chỉ soi lỗi rò chứ không hạ trần pool."
  ],
  "c-341": [
    "✅ Hiểu nhanh: Chuẩn TLS an toàn hiện nay: tắt hẳn các bản cổ lỗ (SSLv3, TLS 1.0/1.1), ưu tiên ECDHE + AEAD để bảo mật chuyển tiếp, và dùng đường cong chuẩn X25519 hoặc P-256.",
    "❌ Mấy câu kia sai vì: thuật toán RC4 đã bị bẻ gãy và bị cấm tuyệt đối, không được phép bật lại dù để chiều máy cũ."
  ],
  "c-342": [
    "✅ Hiểu nhanh: TCP dồn hết vào 1 ống nên rớt 1 gói là cả đám đứng chờ; QUIC tách riêng từng stream, mất gói ở đâu chỉ stream đó chờ, mấy stream kia vẫn chạy.",
    "❌ Mấy câu kia sai vì: QUIC không gửi đúp mọi gói, dùng 1 hàng đợi là lỗi của TCP, và QUIC vẫn truyền lại gói mất."
  ],
  "c-343": [
    "✅ Hiểu nhanh: Trên máy 64-bit, mmap chỉ mượn địa chỉ ảo chứ không nhét hết 200 GB vào RAM ngay; dùng tới đâu nạp trang tới đó, chia cửa sổ map và gọi madvise giúp tránh giật cache.",
    "❌ Mấy câu kia sai vì: mmap hoàn toàn không bắt buộc dung lượng RAM vật lý phải to bằng kích thước file."
  ],
  "c-344": [
    "✅ Hiểu nhanh: Đọc lỡ dở còn dư vài byte thì gọi compact(): nó dồn phần chưa đọc đó về đầu buffer rồi chuyển sang chế độ ghi với position nằm ngay sau chỗ vừa dồn.",
    "❌ Mấy câu kia sai vì: xóa sạch cả phần chưa đọc là clear(), và việc dồn dữ liệu về đầu vẫn phải copy bộ nhớ nên vẫn tốn công CPU."
  ],
  "c-345": [
    "✅ Hiểu nhanh: Lấy số kết nối chia trọng số, ai nhỏ nhất thì chọn: A = 30÷3 = 10, B = 8÷1 = 8, C = 18÷2 = 9 → Backend B nhẹ gánh nhất (8) nên được chọn.",
    "❌ Mấy câu kia sai vì: tỉ lệ của A (10) và C (9) đều lớn hơn B (8), và ba con số này khác hẳn nhau nên không chọn ngẫu nhiên."
  ],
  "c-346": [
    "✅ Hiểu nhanh: SMTP dùng dòng chỉ có 1 dấu chấm để kết thúc thư; nên nếu nội dung có dòng bắt đầu bằng dấu chấm, client chèn thêm 1 chấm (dot-stuffing) để server tước lại.",
    "❌ Mấy câu kia sai vì: xóa dòng là mất chữ, không cần ép base64 cả thư, và một lệnh DATA gửi liền cả thư."
  ],
  "c-347": [
    "✅ Hiểu nhanh: FIND_NODE dò từng vòng tìm k node gần target ID nhất cho STORE/FIND_VALUE, dừng khi hỏi hết k node gần nhất mà không thấy ai gần hơn.",
    "❌ Mấy câu kia sai vì: dừng ở phản hồi đầu sẽ sót node gần hơn, và Kademlia hỏi song song α node mỗi vòng."
  ],
  "c-348": [
    "✅ Hiểu nhanh: Dùng BODY[] là server tự đánh dấu thư đã đọc (\\Seen), còn thêm .PEEK vào (BODY.PEEK[]) để xem trộm nội dung mà vẫn giữ nguyên trạng thái chưa đọc.",
    "❌ Mấy câu kia sai vì: BODY.PEEK[] vẫn tải đủ cả header lẫn body, không nén nhanh hơn và lệnh FETCH tuyệt đối không xóa thư."
  ],
  "c-349": [
    "✅ Hiểu nhanh: HTTPS chỉ khóa chặt từng đoạn nối giữa hai máy; qua gateway trung gian TLS bị mở ra đọc trơn, nên phải dùng WS-Security ký/mã hóa thẳng vào tin nhắn từ đầu tới cuối.",
    "❌ Mấy câu kia sai vì: SOAP chạy ngon lành với HTTPS, HTTPS dùng TCP/QUIC chứ không phải UDP, và không hề bắt tắt SOAP Header."
  ],
  "c-350": [
    "✅ Hiểu nhanh: Luồng Leader đứng canh sự kiện; có việc tới nó nhường ghế Leader cho Follower rảnh lên canh tiếp rồi tự xử luôn việc đó, khỏi tốn công chuyển tay qua queue.",
    "❌ Mấy câu kia sai vì: đẩy qua queue cho worker là Half-Sync/Half-Async, ôm 1 kết nối là thread-per-connection, còn Leader không chỉ ghi log."
  ],
  "c-351": [
    "✅ Hiểu nhanh: Đọc file rồi ghi ra socket đi vòng qua user space: tốn 4 lần chép (2 DMA đĩa/card mạng + 2 CPU) và 4 lần chuyển ngữ cảnh (vào/ra kernel cho read và write).",
    "❌ Mấy câu kia sai vì: các con số khác đếm thiếu hoặc thừa lượt DMA/CPU copy và các bước chuyển ngữ cảnh."
  ],
  "c-352": [
    "✅ Hiểu nhanh: Base64 trong AUTH PLAIN/LOGIN chỉ là đổi cách viết chữ chứ không khóa mật mã, ai bắt được dịch ngược ra ngay mật khẩu nên bắt buộc phải bọc TLS.",
    "❌ Mấy câu kia sai vì: server vẫn hiểu Base64 không TLS, cổng 25 không ép TLS mọi lệnh, và nó chẳng liên quan IPv6."
  ],
  "c-353": [
    "✅ Hiểu nhanh: Bơm 2 GB/s mà mỗi tin lại tạo mảng mới khiến GC chạy sấp mặt gây khựng p99; phải dùng buffer pool (ưu tiên off-heap) để xài đi xài lại và né GC.",
    "❌ Mấy câu kia sai vì: phình buffer lên 1 MB càng tốn RAM, gọi System.gc() mỗi tin làm treo máy, còn tăng gấp đôi thread chỉ làm tranh chấp nặng hơn."
  ],
  "c-354": [
    "✅ Hiểu nhanh: Sợ tin SOAP đi qua nhiều trạm bị sửa trộm thì dùng XML Digital Signature ký số lên thông điệp, lệch dù 1 bit là bên nhận phát hiện ngay.",
    "❌ Mấy câu kia sai vì: UsernameToken chỉ xác thực người gửi chứ không chống sửa nội dung, bỏ Header mất chỗ chứa bảo mật, phình Envelope vô ích."
  ],
  "c-355": [
    "✅ Hiểu nhanh: Connection leak giống mượn đồ quên trả: app lấy kết nối từ pool dùng xong không close() trả lại, lâu dần cạn sạch pool khiến request sau timeout.",
    "❌ Mấy câu kia sai vì: firewall cắt kết nối rảnh là stale connection, lộ dữ liệu do thiếu TLS, còn pool chuẩn không vượt maximumPoolSize."
  ],
  "c-356": [
    "✅ Hiểu nhanh: Đa luồng Python dùng queue.Queue (có task_done() và join() chờ xử xong), còn chạy event loop asyncio thì dùng asyncio.Queue với await put()/get().",
    "❌ Mấy câu kia sai vì: nhét queue.Queue vào coroutine làm đơ event loop, còn maxsize=0 nghĩa là không giới hạn chứ không phải 0 phần tử."
  ],
  "c-357": [
    "✅ Hiểu nhanh: RMI mặc định không mã hóa (dễ nghe lén), lại dùng Java Serialization dễ bị nhét payload chạy mã độc, cộng thêm rủi ro tải nhầm bytecode lạ từ codebase.",
    "❌ Mấy câu kia sai vì: RMI Registry và JRMP mặc định chạy chữ trơn (clear-text), không tự mã hóa nếu không cấu hình SSL/TLS."
  ],
  "c-358": [
    "✅ Hiểu nhanh: Code tải từ xa có thể chứa mã độc, nên RMI dùng Policy file (file cấu hình bảo mật) để cấp quyền rõ ràng xem nó được phép đọc file hay mở mạng gì.",
    "❌ Mấy câu kia sai vì: Manifest chỉ mô tả thông tin file JAR, còn Registry file và Codebase file không phải file phân quyền bảo mật."
  ],
  "c-359": [
    "✅ Hiểu nhanh: Nếu >50% backend chết, LB xả tải đều ra hết để tránh dồn vào vài máy sống khiến sập dây chuyền, và phòng khi health check báo lỗi giả.",
    "❌ Mấy câu kia sai vì: Cơ chế này chỉ đổi cách chia tải lúc khẩn cấp, không giúp dò lỗi nhanh hơn hay ép backend khởi động lại."
  ],
  "c-360": [
    "✅ Hiểu nhanh: CORBA dùng ngôn ngữ trung gian IDL nên C++, Python, Java gọi nhau thoải mái, còn RMI chỉ chơi thuần trong hệ sinh thái Java.",
    "❌ Mấy câu kia sai vì: CORBA vẫn chạy qua mạng TCP/IP bình thường và bắt buộc phải định nghĩa interface bằng IDL chứ không bỏ qua."
  ],
  "c-361": [
    "✅ Hiểu nhanh: Lệnh ss -ti soi tận ruột từng kết nối TCP đang chạy (-t lọc TCP, -i lấy thông số nội bộ), hiện đủ cwnd, ssthresh, rtt và pacing_rate.",
    "❌ Mấy câu kia sai vì: netstat -r với ip route show chỉ xem bảng định tuyến IP, còn tc -s qdisc show xem hàng đợi ở card mạng chứ không phải từng socket."
  ],
  "c-362": [
    "✅ Hiểu nhanh: RPC truyền thống chỉ gọi hàm rời rạc, còn RMI nâng cấp lên gọi thẳng phương thức trên đối tượng từ xa, giữ được đóng gói và đa hình.",
    "❌ Mấy câu kia sai vì: RMI truyền dữ liệu nhị phân qua mạng TCP/IP giữa nhiều máy chứ không dùng mỗi chữ thuần hay chạy cục bộ."
  ],
  "c-363": [
    "✅ Hiểu nhanh: TCP được kernel và card mạng gánh hộ (TSO, GRO), còn QUIC tự xử lý ở user space, mã hóa từng gói và tốn nhiều syscall nên ăn CPU hơn ở tốc độ cao.",
    "❌ Mấy câu kia sai vì: QUIC không nén nặng payload, không gửi mỗi gói hai lần và vẫn chạy mã hóa phần cứng AES rất ngon."
  ],
  "c-364": [
    "✅ Hiểu nhanh: Stub và skeleton làm \"phiên dịch\" ngầm chuyện đóng gói và truyền socket, giúp lập trình viên gọi hàm từ xa nhẹ nhàng như gọi hàm cục bộ.",
    "❌ Mấy câu kia sai vì: Chúng không tự tối ưu logic nghiệp vụ, không bỏ qua ngoại lệ mạng (RemoteException) và vẫn cần JVM để chạy."
  ],
  "c-365": [
    "✅ Hiểu nhanh: BBR dùng Startup (gain ~2,89) tăng tốc gần gấp đôi mỗi RTT để dò trần băng thông, rồi sang Drain (gain < 1) xả bớt hàng đợi vừa tạo.",
    "❌ Mấy câu kia sai vì: Startup chỉ dừng khi băng thông bão hòa chứ không dừng vì mất gói đầu; Drain giảm tốc để xả queue chứ không bơm thêm 4 × BDP."
  ],
  "c-366": [
    "✅ Hiểu nhanh: Seq chỉ có 1 bit (0-1) nên trên Internet gói hoặc ACK cũ đi trễ dễ bị tưởng nhầm là gói mới, làm nhận sai dữ liệu.",
    "❌ Mấy câu kia sai vì: Timeout vẫn báo được mất gói, Stop-and-Wait không cần buffer vô hạn và chạy rất chậm chứ không tăng tốc gây nghẽn."
  ],
  "c-367": [
    "✅ Hiểu nhanh: Với m = 4 (vòng tròn 0..15), finger[3] của node 1 trỏ tới successor của (1 + 2^(3-1)) mod 16 = 5. Trong tập {1, 4, 9, 11, 14}, node gần nhất ≥ 5 là Node 9.",
    "❌ Mấy câu kia sai vì: Node 4 nhỏ hơn 5 (là finger[1], [2]), còn Node 11 ứng với điểm nhảy 1 + 8 = 9 (tức finger[4])."
  ],
  "c-368": [
    "✅ Hiểu nhanh: Pool chỉ cấp khối sẵn có vừa đủ chứa 5 KB, nên phải lấy khối nhỏ nhất ≥ 5 KB là 8 KB; phần dư bỏ trống là 8 - 5 = 3 KB (tức 3 ÷ 8 = 37,5%).",
    "❌ Mấy câu kia sai vì: Khối 4 KB bị thiếu không chứa nổi, khối 16 KB quá dư, còn lấy 8 KB cho 5 KB chắc chắn thừa 3 KB chứ không thể hết sạch."
  ],
  "c-369": [
    "✅ Hiểu nhanh: Kafka hợp khi cần xử lý bất đồng bộ: bên gửi cứ đẩy event rồi đi làm việc khác không cần đợi bên nhận, và nhiều consumer đọc chung một sự kiện được.",
    "❌ Mấy câu kia sai vì: Gọi hàm lấy kết quả ngay thì dùng RMI/RPC gọn hơn, còn 1-1 đơn giản hay chạy một máy thì không cần dựng thêm queue."
  ],
  "c-370": [
    "✅ Hiểu nhanh: Chờ cả 3 producer xong hết việc rồi mới thả đúng 5 poison pill, để mỗi consumer nhận 1 viên và dừng sạch sẽ.",
    "❌ Mấy câu kia sai vì: Thả 3 viên thì 2 đứa chờ mãi hoặc dừng sớm, thả 1 viên không đủ tắt hết, còn queue tạm rỗng chưa chắc đã hết dữ liệu."
  ],
  "c-371": [
    "✅ Hiểu nhanh: Game server giữ toàn bộ state trận đấu ngay trong RAM nên không dời nóng được: tắt bớt phải đợi hết trận, mở thêm thì chỉ đón trận mới.",
    "❌ Mấy câu kia sai vì: Game server vẫn chạy container, vẫn ngốn CPU mạnh và vẫn có đủ công cụ monitor bình thường."
  ],
  "c-372": [
    "✅ Hiểu nhanh: DGC dùng cơ chế \"thuê bao\" (lease) có thời hạn: client còn dùng phải gia hạn liên tục, hết lease không ai dùng nữa thì server mới biết để thu hồi object.",
    "❌ Mấy câu kia sai vì: DGC chỉ gỡ tham chiếu từ xa thôi, sau đó local GC của JVM server vẫn phải tự chạy để dọn vùng nhớ."
  ],
  "c-373": [
    "✅ Hiểu nhanh: HTTP/3 chính là giao thức HTTP chạy trực tiếp trên nền QUIC (thay cho cặp TCP + TLS), giúp loại bỏ lỗi nghẽn đầu hàng ở tầng TCP.",
    "❌ Mấy câu kia sai vì: HTTP/2 + TLS 1.3 vẫn là HTTP/2, WebSocket chạy trên HTTP chứ không làm transport cho HTTP/3, còn nén header có từ HTTP/2."
  ],
  "c-374": [
    "✅ Hiểu nhanh: Tiện đường gửi dữ liệu chiều ngược về thì kẹp luôn ACK vào chung một gói (piggybacking), đỡ phải tốn thêm gói ACK riêng lẻ gây nặng mạng.",
    "❌ Mấy câu kia sai vì: Gom nhiều data là batching/Nagle, không ai ACK trước khi nhận gói, và kẹp ACK cũng không phải để mã hóa."
  ],
  "c-375": [
    "✅ Hiểu nhanh: liburing là thư viện C chuẩn giúp bọc hết phần quản lý ring buffer và memory barrier rườm rà của io_uring thành mấy hàm gọi cực gọn.",
    "❌ Mấy câu kia sai vì: libevent và libuv là thư viện event loop kiểu cũ (epoll/kqueue), còn libaio là API bất đồng bộ đời cũ nhiều hạn chế."
  ],
  "c-376": [
    "✅ Hiểu nhanh: Quá tải kéo dài mà giữ hàng đợi 100.000 chỗ chỉ làm khách đợi mòn mỏi 30 giây; cắt xuống 1.000 và trả 503 sớm giúp giữ độ trễ thấp.",
    "❌ Mấy câu kia sai vì: Hàng đợi nhỏ không làm CPU nhanh hơn, mã 503 không làm gói tin nhỏ lại, và hàng đợi lớn không tự làm mất message."
  ],
  "c-377": [
    "✅ Hiểu nhanh: UDDI viết tắt của Universal Description, Discovery and Integration — đóng vai trò \"trang vàng\" giúp đăng ký và tìm kiếm SOAP Web Service.",
    "❌ Mấy câu kia sai vì: Ba tên gọi kia đều là từ ghép nhiễu bịa ra chứ không phải tên chuẩn của đặc tả UDDI."
  ],
  "c-378": [
    "✅ Hiểu nhanh: Client crash đột ngột không báo hủy khiến DGC cứ giữ tham chiếu remote object đến hết lease, tích tụ nhiều ngày gây OutOfMemoryError.",
    "❌ Mấy câu kia sai vì: DGC chạy định kỳ chứ không phải một lần, Registry không nhân bản object, và tràn RAM này liên quan trực tiếp đến giữ tham chiếu."
  ],
  "c-379": [
    "✅ Hiểu nhanh: Để chặn chèn thư giả qua SMTP smuggling, server chỉ được nhận đúng dấu kết thúc chuẩn CRLF.CRLF và thẳng tay từ chối CR hoặc LF đứng lẻ trong DATA.",
    "❌ Mấy câu kia sai vì: Tắt PIPELINING, ép dùng HELO hay tăng độ dài dòng lệnh đều không ngăn được lỗi hiểu lệch ranh giới thư."
  ],
  "c-380": [
    "✅ Hiểu nhanh: Fan-out là chia việc ra nhiều worker chạy song song cho lẹ, còn fan-in là gom kết quả từ các worker đó đổ chung về một chỗ xử lý tiếp.",
    "❌ Mấy câu kia sai vì: Gửi cố định 1-1 hay phát bản sao cho tất cả (broadcast) không phải fan-out/fan-in, còn gộp về 1 thread thì mất luôn tính song song."
  ],
  "c-381": [
    "✅ Hiểu nhanh: Firewall chặn ICMP và UDP nhưng lại mở cổng 443 cho HTTPS, nên dùng TCP traceroute gửi gói SYN vào port 443 là đi thông được tới tận đích.",
    "❌ Mấy câu kia sai vì: Gửi thêm probe vẫn bị chặn, giảm TTL thì dừng non trước đích, còn IP Record Route bị đa số router hiện đại chặn hoặc bỏ qua."
  ],
  "c-382": [
    "✅ Hiểu nhanh: Để chống giả IP khuếch đại lưu lượng, QUIC bắt gói Initial của client phải đệm ≥ 1200 byte, và server chưa xác thực chỉ được gửi tối đa gấp 3 lần số byte đã nhận.",
    "❌ Mấy câu kia sai vì: Server không được gửi thả ga trước khi xác thực, và tấn công khuếch đại xảy ra trên cả IPv4 lẫn IPv6."
  ],
  "c-383": [
    "✅ Hiểu nhanh: Sai bản chất nhất là nói client tự giữ bản sao đầy đủ để chạy cục bộ; thực tế object nghiệp vụ luôn nằm trên server trung tâm để đồng bộ vé.",
    "❌ Mấy câu kia sai vì: Logic chạy ở server, client cầm stub proxy và rớt mạng ném RemoteException đều là sự thật về RMI."
  ],
  "c-384": [
    "✅ Hiểu nhanh: QUIC báo mất gói khi thấy có gói gửi sau đã được ACK (mặc định cách 3 gói) hoặc chờ quá ngưỡng thời gian tính theo RTT.",
    "❌ Mấy câu kia sai vì: QUIC không dùng mỗi 3 dup ACK kiểu TCP, không có frame NACK, còn sai checksum UDP thì gói bị vứt âm thầm ở tầng dưới."
  ],
  "c-385": [
    "✅ Hiểu nhanh: Điểm yếu chí mạng của Linux AIO cũ là chỉ bất đồng bộ thật với file mở cờ O_DIRECT; dùng buffered I/O bình thường vẫn bị block và hỗ trợ socket rất kém.",
    "❌ Mấy câu kia sai vì: Linux AIO không giới hạn file 1 MB, có từ lâu trước kernel 6.x và vẫn có hàng đợi nộp lệnh qua io_submit."
  ],
  "c-386": [
    "✅ Hiểu nhanh: Máy mới 0 kết nối dễ bị least connections dồn tải ồ ạt lúc cache/JIT còn lạnh; phải dùng slow start tăng dần tải hoặc P2C để chia đều nhẹ nhàng.",
    "❌ Mấy câu kia sai vì: Chuyển hết sang IP hash dễ lệch tải, còn nâng trọng số gấp 10 từ đầu chỉ càng đẩy node mới vào chỗ sập."
  ],
  "c-387": [
    "✅ Hiểu nhanh: Để bật MTOM gửi file nhị phân gọn nhẹ trong JAX-WS, ta gắn annotation @MTOM (hoặc @BindingType với địa chỉ MTOM binding) lên lớp dịch vụ.",
    "❌ Mấy câu kia sai vì: @WebService, @WebMethod và @XmlRootElement không hề có thuộc tính mtom=true."
  ],
  "c-388": [
    "✅ Hiểu nhanh: LinkedBlockingQueue dùng 2 khóa riêng (putLock, takeLock) nên đưa vào và lấy ra chạy song song mượt hơn kiểu 1 khóa chung của ArrayBlockingQueue.",
    "❌ Mấy câu kia sai vì: Nó vẫn dùng lock, node vẫn nằm trên Java heap, còn ArrayBlockingQueue dùng mảng vòng chứ không sao chép cả mảng mỗi lần put."
  ],
  "c-389": [
    "✅ Hiểu nhanh: Nhờ ring buffer dùng chung, app và kernel trao đổi SQE/CQE thẳng không cần copy, và gom được nhiều request nộp một lần qua io_uring_enter.",
    "❌ Mấy câu kia sai vì: Không phải lúc nào cũng bỏ được hết mọi syscall, và kernel vẫn bắt buộc kiểm tra phân quyền file."
  ],
  "c-390": [
    "✅ Hiểu nhanh: Game loop chạy từng tick cực gắt (vài chục ms), nên I/O database phải đẩy ra worker chạy nền hoặc gom ghi bất đồng bộ (write-behind) rồi báo lại bằng sự kiện.",
    "❌ Mấy câu kia sai vì: Nới thời gian tick làm game giật tung, còn gọi DB đồng bộ ngay trong tick là lỗi thiết kế cực nặng."
  ],
  "c-391": [
    "✅ Hiểu nhanh: Tuyệt đối không tin client vì người chơi có thể hack hoặc sửa gói tin; server authoritative phải tự kiểm tra lại tiền, vị trí và quyền trước khi xây.",
    "❌ Mấy câu kia sai vì: Check lại không giảm băng thông hay giúp client bỏ state, còn UDP không tự làm méo tọa độ."
  ],
  "c-392": [
    "✅ Hiểu nhanh: Hai rủi ro lớn của mmap: máy 32-bit ít địa chỉ ảo nên khó map file bự, và nếu tiến trình khác cắt ngắn (truncate) file đang map thì đọc vào sẽ dính lỗi SIGBUS văng app.",
    "❌ Mấy câu kia sai vì: mmap không tự mã hóa dữ liệu, và nó chuyên trị file lớn chứ không bị giới hạn dưới 4 KB."
  ],
  "c-393": [
    "✅ Hiểu nhanh: TLS 1.3 rút xuống 1-RTT nhờ client đoán trước nhóm ECDHE và gửi kèm luôn key_share trong ClientHello đầu tiên, đỡ mất một lượt hỏi qua lại.",
    "❌ Mấy câu kia sai vì: Server vẫn gửi certificate xác thực, không dùng khóa cài sẵn và cũng không gộp TCP handshake vào TLS."
  ],
  "c-394": [
    "✅ Hiểu nhanh: Cây Merkle giúp nhận chunk nào từ peer lạ là kiểm tra được ngay độ chuẩn xác của chunk đó qua root hash, không phải đợi tải xong cả file.",
    "❌ Mấy câu kia sai vì: Hash không nén nhỏ file, sửa file là đổi hash ngay, và XOR lookup là cơ chế của Kademlia."
  ],
  "c-395": [
    "✅ Hiểu nhanh: Gọi setsockopt(fd, IPPROTO_TCP, TCP_CONGESTION, 'bbr', 3) sẽ ép riêng socket đó chạy BBR trước khi truyền mà không ảnh hưởng các kết nối khác.",
    "❌ Mấy câu kia sai vì: SO_PRIORITY chỉ chỉnh độ ưu tiên gói, sysctl áp dụng cho cả hệ thống, còn TCP_NODELAY chỉ để tắt Nagle."
  ],
  "c-396": [
    "✅ Hiểu nhanh: Trong file WSDL, phần service (port) giống như \"địa chỉ nhà\" cuối cùng, chứa đúng đường link URL endpoint để client kết nối tới.",
    "❌ Mấy câu kia sai vì: types chỉ khai kiểu dữ liệu, message mô tả cấu trúc gói, còn portType chỉ liệt kê danh sách hàm giống interface."
  ],
  "c-397": [
    "✅ Hiểu nhanh: Hai request chạy song song cùng đọc thấy item còn nên cộng tiền hai lần (race condition); phải xếp hàng đợi tuần tự theo người chơi và check lại trạng thái item.",
    "❌ Mấy câu kia sai vì: UDP không tự nhân bản lệnh bán, client tính sai giá không nhân đôi tiền, còn tăng 60 Hz không hết lỗi đa luồng."
  ],
  "c-398": [
    "✅ Hiểu nhanh: Channel SSM đòi hỏi máy nhận chỉ định rõ cả địa chỉ nguồn phát S lẫn nhóm G, mà chỉ từ IGMPv3 trở lên mới hỗ trợ lọc nguồn gửi như vậy.",
    "❌ Mấy câu kia sai vì: IGMPv1 và IGMPv2 chỉ đăng ký chung theo địa chỉ nhóm (*, G), không khai báo được IP nguồn cụ thể."
  ],
  "c-399": [
    "✅ Hiểu nhanh: Khi thread SQPOLL ngủ quên vì rảnh lâu, app kiểm tra cờ IORING_SQ_NEED_WAKEUP rồi gọi io_uring_enter với IORING_ENTER_SQ_WAKEUP để đánh thức nó.",
    "❌ Mấy câu kia sai vì: Tạo instance mới làm mất trạng thái, SIGUSR1 không gọi được kernel thread, và khi đã ngủ nó không tự thức dậy."
  ],
  "c-400": [
    "✅ Hiểu nhanh: Ghi non-blocking chỉ đẩy được phần vừa chỗ trống kernel buffer; cứ giữ phần còn lại, bật OP_WRITE để chờ socket rảnh thì ghi nốt.",
    "❌ Mấy câu kia sai vì: Đây không phải lỗi để đóng kết nối, lặp while liên tục làm treo 100% CPU, còn bỏ qua thì dữ liệu mất luôn."
  ],
  "c-401": [
    "✅ Hiểu nhanh: Bộ chuẩn mở rộng WS-* đi cùng SOAP gồm WS-Addressing (định tuyến), WS-Policy (chính sách) và WS-ReliableMessaging (truyền tin cậy không mất/trùng).",
    "❌ Mấy câu kia sai vì: OAuth 2.0 là chuẩn ủy quyền cho thế giới HTTP/REST API hiện đại, không thuộc họ WS-* của SOAP."
  ],
  "c-402": [
    "✅ Hiểu nhanh: Trong JAX-WS, cứ dán annotation @WebService lên đầu class là đánh dấu ngay lớp Java đó làm một SOAP Web Service endpoint.",
    "❌ Mấy câu kia sai vì: @WebMethod dùng cho hàm, @WebParam dùng cho tham số, còn @SOAPBinding chỉ để cấu hình kiểu đóng gói gói tin."
  ],
  "c-403": [
    "✅ Hiểu nhanh: Weighted round-robin gán trọng số riêng cho từng server, cực hợp khi dàn backend cấu hình mạnh yếu khác nhau để máy khỏe gánh nhiều việc hơn.",
    "❌ Mấy câu kia sai vì: Có 1 máy thì khỏi cân bằng tải, máy giống hệt nhau dùng round-robin thường là đủ, còn giữ session theo IP phải dùng IP hash."
  ],
  "c-404": [
    "✅ Hiểu nhanh: Activation Framework giúp tiết kiệm RAM cho JVM: các object ít dùng không cần bật sẵn, khi nào có người gọi mới tự kích hoạt lại.",
    "❌ Mấy câu kia sai vì: Vẫn phải có Remote interface, server vẫn xử lý đa luồng bình thường và không hề đổi giao thức sang HTTP/2."
  ],
  "c-405": [
    "✅ Hiểu nhanh: MappedByteBuffer là direct buffer nằm ngoài heap nên I/O đỡ tốn công copy qua heap, mặc định BIG_ENDIAN và đổi được qua order().",
    "❌ Mấy câu kia sai vì: Nó không nằm trên Java heap, và giống mọi ByteBuffer khác, ghi nhiều luồng đồng thời mà không khóa là toang."
  ],
  "c-406": [
    "✅ Hiểu nhanh: epoll chỉ biết báo khi socket có sẵn dữ liệu, còn với file trên đĩa thì lúc nào nó cũng báo sẵn sàng nhưng gọi read() vẫn phải chờ ổ cứng quay đọc lên (bị block).",
    "❌ Mấy câu kia sai vì: epoll vẫn làm việc với file descriptor, chạy tốt trên IPv4 lẫn IPv6, và mọi file mở ra đều có fd hợp lệ."
  ],
  "c-407": [
    "✅ Hiểu nhanh: Từ Tornado 5.0, IOLoop trở thành lớp bọc chạy trên event loop chuẩn asyncio của Python để dùng chung async/await dễ dàng.",
    "❌ Mấy câu kia sai vì: Tornado không chạy trên Twisted, không tạo thread mỗi kết nối, còn tự dùng select() riêng là chuyện từ bản 4.x trở về trước."
  ],
  "c-408": [
    "✅ Hiểu nhanh: Khi client cũng biến thành một remote object để server chủ động gọi ngược lại báo tin khi có sự kiện, kỹ thuật đó gọi là Callback.",
    "❌ Mấy câu kia sai vì: Rebind là đăng ký tên lên Registry, Marshalling là đóng gói dữ liệu, còn Activation là kích hoạt object theo nhu cầu."
  ],
  "c-409": [
    "✅ Hiểu nhanh: Quá 60 giây (60000 ms) mà chưa trả kết nối về pool, HikariCP sẽ ghi log cảnh báo kèm stack trace ngay chỗ mượn để bạn truy vết lỗi quên close().",
    "❌ Mấy câu kia sai vì: nó không tự đóng kết nối, giới hạn query là setQueryTimeout, còn dọn kết nối rảnh là idleTimeout."
  ],
  "c-410": [
    "✅ Hiểu nhanh: Muốn đỡ copy cả cục payload lớn, bạn dùng CompositeByteBuf của Netty (ghép logic nhiều buffer) hoặc gathering write để OS gửi thẳng mảng [header, payload] luôn.",
    "❌ Mấy câu kia sai vì: chép sang buffer mới hay đổi ra byte[] trên heap đều phải copy lại toàn bộ payload, vừa chậm vừa tốn RAM."
  ],
  "c-411": [
    "✅ Hiểu nhanh: Kademlia chuộng \"người cũ còn sống\" vì node online lâu thường ổn định hơn. Bucket đầy thì ping node cũ nhất: còn phản hồi thì giữ (đẩy xuống cuối) và bỏ node mới.",
    "❌ Mấy câu kia sai vì: kích thước k cố định nên không mở rộng được, cũng không thay bừa hay xóa ngẫu nhiên."
  ],
  "c-412": [
    "✅ Hiểu nhanh: Nhờ bảng finger table nhảy theo lũy thừa 2, mỗi bước đi tắt được ít nhất nửa vòng tròn tới đích, nên chỉ mất trung bình O(log N) hop.",
    "❌ Mấy câu kia sai vì: O(N) là đi dò từng node kế tiếp, O(1) phải lưu hết cả N node ở mỗi máy, còn O(√N) không phải độ phức tạp của Chord."
  ],
  "c-413": [
    "✅ Hiểu nhanh: Gặp lỗi khi xử lý request (như sai tham số), server nhét thẻ SOAP Fault vào phần Body để báo mã lỗi và lý do chuẩn cho client dễ bắt.",
    "❌ Mấy câu kia sai vì: WSDL là file mô tả dịch vụ, UDDI là danh bạ dịch vụ, còn XML Schema định nghĩa kiểu dữ liệu chứ không báo lỗi runtime."
  ],
  "c-414": [
    "✅ Hiểu nhanh: MappedByteBuffer kế thừa ByteBuffer mà mọi vị trí/kích thước đều dùng kiểu int 32-bit, nên tối đa chỉ map được khoảng 2 GB (Integer.MAX_VALUE byte).",
    "❌ Mấy câu kia sai vì: 4 KB chỉ là cỡ 1 page nhớ, mmap nằm ngoài JVM heap (-Xmx), và giới hạn kiểu int vẫn còn dù chạy OS 64-bit."
  ],
  "c-415": [
    "✅ Hiểu nhanh: Bật SQPOLL thì kernel tạo sẵn 1 luồng đứng canh liên tục Submission Queue (SQ). App chỉ việc thả yêu cầu vào queue chung mà không tốn syscall gọi kernel.",
    "❌ Mấy câu kia sai vì: poll completion thiết bị NVMe là chế độ IOPOLL, còn poll bằng epoll hay gộp nhiều file đều không phải SQPOLL."
  ],
  "c-416": [
    "✅ Hiểu nhanh: LB chỉ hứng request chiều vào rồi chuyển sang backend; backend gắn thêm VIP để trả response thẳng về client đỡ nghẽn LB (chỉ dùng cho L4).",
    "❌ Mấy câu kia sai vì: response quay qua LB hay LB giải mã TLS là kiểu proxy L7 rồi, còn client nối thẳng backend thì đâu còn qua LB."
  ],
  "c-417": [
    "✅ Hiểu nhanh: Mặc định Apache HttpClient chỉ cho tối đa 2 kết nối tới cùng 1 host (defaultMaxPerRoute = 2). 100 req gọi cùng API sẽ xếp hàng chờ dù API rảnh; cần tăng maxPerRoute/maxTotal.",
    "❌ Mấy câu kia sai vì: lỗi keep-alive, DNS hay heap không gây ra cảnh chỉ vài kết nối mở cố định như vậy."
  ],
  "c-418": [
    "✅ Hiểu nhanh: Event loop lag là độ trễ từ lúc callback được hẹn giờ chạy cho tới khi thực sự được chạy. Số này cao nghĩa là luồng event loop đang bị tác vụ nặng làm nghẽn.",
    "❌ Mấy câu kia sai vì: số kết nối TCP, RTT mạng hay dung lượng RAM đo tài nguyên khác, không phản ánh event loop bị kẹt lịch."
  ],
  "c-419": [
    "✅ Hiểu nhanh: Trên Linux, tham số kernel quản lý thuật toán tắc nghẽn TCP mặc định (cubic, bbr...) nằm ở net.ipv4.tcp_congestion_control, xem bằng lệnh sysctl.",
    "❌ Mấy câu kia sai vì: default_qdisc và tc qdisc xem bộ xếp hàng gói tin, còn ip link show chỉ xem trạng thái card mạng."
  ],
  "c-420": [
    "✅ Hiểu nhanh: idleTimeout chỉ đóng kết nối rảnh vượt mức minimumIdle. Mặc định minimumIdle = maximumPoolSize nên chẳng dư cái nào để đóng; cần đặt minimumIdle nhỏ hơn.",
    "❌ Mấy câu kia sai vì: tham số này tính theo ms (60 giây), không cần chờ DB restart và không chỉ áp dụng cho leak."
  ],
  "c-421": [
    "✅ Hiểu nhanh: Gửi mail chuẩn dùng port 465 (TLS ngầm định ngay từ đầu) hoặc port 587 (cho client submission và thường đòi AUTH chống spam).",
    "❌ Mấy câu kia sai vì: port 25 cho server relay nên hay bị nhà mạng chặn, còn port 587 chạy plaintext trước rồi mới bật STARTTLS."
  ],
  "c-422": [
    "✅ Hiểu nhanh: Lần đầu chưa có trong RAM nên nổ major page fault đọc từ đĩa (cold cache). Lần hai đã nằm sẵn trong page cache của OS nên đọc cực nhanh (warm cache).",
    "❌ Mấy câu kia sai vì: JIT không bù nổi tốc độ đọc đĩa 20 GB, file không tự nén và đọc cũng không ghi xuống đĩa."
  ],
  "c-423": [
    "✅ Hiểu nhanh: io_uring chạy bất đồng bộ: hàm return là biến stack đã bay màu, trong khi kernel vẫn ghi dữ liệu vào vùng nhớ cũ (use-after-free). Buffer phải sống tới khi nhận CQE.",
    "❌ Mấy câu kia sai vì: 4096 byte chuẩn page, io_uring không bắt buộc O_DIRECT, còn user_data chỉ dùng đánh dấu kết quả."
  ],
  "c-424": [
    "✅ Hiểu nhanh: notify() gọi ngẫu nhiên 1 luồng; nhỡ gọi nhầm luồng cùng loại (consumer gọi consumer lúc rỗng) thì cả đám treo. Cần dùng notifyAll() hoặc tách 2 Condition notFull/notEmpty.",
    "❌ Mấy câu kia sai vì: volatile, tăng cỡ queue hay giới hạn monitor không trị được lỗi gọi nhầm hàng chờ."
  ],
  "c-425": [
    "✅ Hiểu nhanh: Netty cấp ByteBuf ngoài heap (direct memory) tự đếm tham chiếu. Quên release() ở nhánh lỗi hay return sớm sẽ rò rỉ tới OOM; cần bật leak detection và giới hạn MaxDirectMemorySize.",
    "❌ Mấy câu kia sai vì: tăng -Xmx vô ích vì nó nằm ngoài heap, giảm kết nối hay bỏ sang java.io chỉ né lỗi."
  ],
  "c-426": [
    "✅ Hiểu nhanh: Hàng đợi này tự mở rộng mảng nên không giới hạn dung lượng (put() chẳng bao giờ bị chặn), còn take() sẽ luôn bốc phần tử ưu tiên cao nhất ra trước.",
    "❌ Mấy câu kia sai vì: giới hạn cứng là ArrayBlockingQueue, cấu trúc heap không giữ FIFO cho phần tử đồng hạng, và class này có thread-safe."
  ],
  "c-427": [
    "✅ Hiểu nhanh: Zero-copy nghĩa là dẹp bớt công đoạn CPU copy dữ liệu lòng vòng qua lại giữa kernel space và user space (dùng sendfile hoặc DMA đẩy thẳng ra card mạng).",
    "❌ Mấy câu kia sai vì: chữ \"zero\" là 0 lần copy thừa qua user space, chứ truyền mạng vẫn cần RAM, vẫn có file thật và TCP vẫn cần ACK."
  ],
  "c-428": [
    "✅ Hiểu nhanh: Để tránh cấp state cho IP giả, server QUIC trả gói Retry kèm token. Chỉ client thật nhận được mới gửi lại Initial có token hợp lệ, đổi lại tốn thêm 1 RTT.",
    "❌ Mấy câu kia sai vì: CONNECTION_CLOSE chặn nhầm khách thật, không đổi sang TCP, còn nới giới hạn 10x càng dễ bị khuếch đại."
  ],
  "c-429": [
    "✅ Hiểu nhanh: asyncio.timeout(5) tự hủy khối lệnh nếu quá 5 giây. Từ Python 3.8, CancelledError kế thừa BaseException nên except Exception không nuốt nhầm lệnh hủy.",
    "❌ Mấy câu kia sai vì: không được nuốt CancelledError, và task.cancel() chỉ dừng ở điểm await chứ không ngắt vòng lặp CPU."
  ],
  "c-430": [
    "✅ Hiểu nhanh: Chuẩn nhất là thả bot giả lập người chơi thật gửi input liên tục, rồi đo p99 thời gian xử lý mỗi tick, băng thông và độ trễ xem server có gánh nổi không.",
    "❌ Mấy câu kia sai vì: gửi HTTP GET hay ping không tái hiện được vòng lặp tick/trạng thái game, còn chạy 1 client thật thì quá ít tải."
  ],
  "c-431": [
    "✅ Hiểu nhanh: HTTP/2 dùng chung 1 ống TCP nên rớt 1 gói là cả 50 stream đứng chờ (HoL blocking). HTTP/3 dùng QUIC tách riêng từng stream nên rớt đâu chỉ chậm đó.",
    "❌ Mấy câu kia sai vì: nén header không phải mấu chốt khi loss 2%, HTTP/3 chạy 1 kết nối QUIC/UDP và mạng nào cũng mất gói được."
  ],
  "c-432": [
    "✅ Hiểu nhanh: Round-robin kiểu chia bài xoay vòng: request 1 vào server 1, request 2 vào server 2, hết danh sách lại quay từ đầu, không cần soi tải từng máy.",
    "❌ Mấy câu kia sai vì: chọn ít kết nối nhất là Least Connections, độ trễ thấp là Least Response Time, còn băm IP là IP Hash."
  ],
  "c-433": [
    "✅ Hiểu nhanh: Như phát phiếu: bên nhận nhắm sức chứa tới đâu cấp bấy nhiêu credit; bên gửi chỉ bắn trong hạn mức đó rồi chờ cấp tiếp, tránh tràn buffer.",
    "❌ Mấy câu kia sai vì: gửi bừa rồi vứt gây lãng phí, NACK là báo mất gói, còn chốt tốc độ cứng không theo kịp lúc tải đổi."
  ],
  "c-434": [
    "✅ Hiểu nhanh: Thay vì truyền vị trí cả nghìn lính, các máy chỉ gửi lệnh điều khiển rồi chạy chung logic tất định (cùng lệnh + cùng tick = kết quả y hệt) nên cực nhẹ băng thông.",
    "❌ Mấy câu kia sai vì: gửi hết state mỗi tick quá nặng, không đồng bộ sẽ lệch ngay, còn gửi ảnh màn hình là bất khả thi."
  ],
  "c-435": [
    "✅ Hiểu nhanh: Dùng gathering write (writev) để OS đọc nối tiếp mảng [header, body] rồi gửi đi trong 1 lần gọi, khỏi cấp phát hay copy lại cục 1 MB.",
    "❌ Mấy câu kia sai vì: tạo buffer mới tốn copy 1 MB, tách 2 kết nối TCP sai giao thức, còn đổi String vừa chậm vừa lỗi nhị phân."
  ],
  "c-436": [
    "✅ Hiểu nhanh: Theo RFC 792, gói lỗi ICMP kẹp theo IP header gốc + 8 byte đầu payload gốc. Đủ cặp IP và port (trong 8 byte TCP/UDP đầu) để máy gửi biết socket nào lỗi.",
    "❌ Mấy câu kia sai vì: kẹp cả gói gốc làm gói ICMP quá to, chỉ có IP thì thiếu port, còn checksum không định danh được kết nối."
  ],
  "c-437": [
    "✅ Hiểu nhanh: Hàng làm ra nhanh hơn tốc độ tiêu thụ mà kho chứa lại vô hạn thì hàng tồn chất đống: RAM phình dần tới OutOfMemoryError, còn độ trễ chờ tăng vọt.",
    "❌ Mấy câu kia sai vì: queue vô hạn không bao giờ đầy để ép producer chậm lại, consumer không tự nhanh lên được và dữ liệu cũng không tự nén."
  ],
  "c-438": [
    "✅ Hiểu nhanh: netem (Network Emulator) trong lệnh tc của Linux dùng để giả lập mạng \"đểu\" trên card mạng như thêm độ trễ, jitter hay làm rớt gói để test độ lì của app.",
    "❌ Mấy câu kia sai vì: chọn congestion control dùng sysctl/setsockopt, đo throughput dùng iperf3, còn soi cwnd TCP dùng lệnh ss."
  ],
  "c-439": [
    "✅ Hiểu nhanh: Bộ JAX-WS chuẩn Java cho SOAP dùng @WebService (đánh dấu lớp dịch vụ), @WebMethod (khai báo hàm mở ra WSDL) và @WebParam (đặt tên tham số SOAP).",
    "❌ Mấy câu kia sai vì: @RequestMapping là hàng của Spring Web MVC chuyên làm REST/HTTP controller, không thuộc chuẩn JAX-WS."
  ],
  "c-440": [
    "✅ Hiểu nhanh: Thuần Java gọi object chặt thì chọn RMI; microservices đa ngôn ngữ cần nhanh chọn gRPC; cần bất đồng bộ, tách thời gian giữa các bên chọn Message Queue.",
    "❌ Mấy câu kia sai vì: 3 công nghệ khác hẳn nhau về đồng bộ/bất đồng bộ và tính đa ngôn ngữ nên không thể thay thế bừa."
  ],
  "c-441": [
    "✅ Hiểu nhanh: Từ Python 3.8, Windows mặc định dùng ProactorEventLoop không hỗ trợ add_reader. Chuyển sang SelectorEventLoop (WindowsSelectorEventLoopPolicy) là xong.",
    "❌ Mấy câu kia sai vì: Windows chạy TCP bình thường, không phải lỗi thiếu quyền Admin, còn uvloop không hỗ trợ Windows."
  ],
  "c-442": [
    "✅ Hiểu nhanh: Ổ NVMe chạy song song rất mạnh. pread() đơn luồng gửi 1 lệnh rồi đứng đợi (queue depth = 1), còn io_uring đẩy hàng loạt yêu cầu vào ring buffer cùng lúc nên hết công suất SSD.",
    "❌ Mấy câu kia sai vì: io_uring không nén file, mặc định vẫn qua page cache, và pread() cũng dùng được DMA."
  ],
  "c-443": [
    "✅ Hiểu nhanh: Với BlockingQueue, offer(e) trả về false ngay nếu hàng đợi đầy, còn put(e) sẽ đứng chờ (chặn thread) cho tới khi có chỗ trống.",
    "❌ Mấy câu kia sai vì: add(e) và remove() thuộc nhóm ném ngoại lệ ngay lập tức chứ không hề chặn thread chờ."
  ],
  "c-444": [
    "✅ Hiểu nhanh: SOAP vẫn sống khỏe ở hệ thống doanh nghiệp/ngân hàng cần bảo mật chặt WS-Security, giao dịch phân tán theo hợp đồng WSDL cứng hoặc nối với đối tác cũ.",
    "❌ Mấy câu kia sai vì: app di động cần nhẹ và độ trễ thấp không hợp SOAP do XML rất cồng kềnh, parse chậm hơn JSON hay Protobuf nhiều."
  ],
  "c-445": [
    "✅ Hiểu nhanh: memfd_create tạo file ẩn danh trên RAM để mmap dùng chung. Thêm file sealing (F_SEAL_WRITE/SHRINK) giúp bên nhận chắc chắn dữ liệu không bị sửa hay cắt lén.",
    "❌ Mấy câu kia sai vì: memfd nằm trên RAM chứ không tạo file trên đĩa, và nhận fd qua SCM_RIGHTS nên chẳng cần pathname."
  ],
  "c-446": [
    "✅ Hiểu nhanh: Khoảng mỗi 10 giây, BBR giảm cwnd xuống ~4 gói trong ≥200 ms để xả sạch hàng đợi trên router, đo lại RTT nhỏ nhất thực tế (RTprop).",
    "❌ Mấy câu kia sai vì: nhân đôi cwnd là Slow Start (làm tăng hàng đợi), còn BBR đo qua TCP ACK chứ không gửi ICMP hay chỉ đo lúc SYN."
  ],
  "c-447": [
    "✅ Hiểu nhanh: Pending threads đếm số luồng đang phải xếp hàng chờ lấy kết nối vì pool đã cạn. Số này tăng vọt là dấu hiệu pool quá tải hoặc bị rò rỉ kết nối.",
    "❌ Mấy câu kia sai vì: số kết nối đang chạy là active, đang rảnh là idle, còn chờ trong database là hàng đợi bên phía DB server."
  ],
  "c-448": [
    "✅ Hiểu nhanh: Gói gửi lại (retransmit) không rõ ACK trả về cho lần đầu hay lần gửi lại. Thuật toán Karn yêu cầu bỏ qua mẫu RTT của gói gửi lại để khỏi đo sai.",
    "❌ Mấy câu kia sai vì: lấy mẫu lần gửi lại làm lệch RTT, duplicate ACK không dùng đo RTT theo Karn, và RTO phải cập nhật động."
  ],
  "c-449": [
    "✅ Hiểu nhanh: Bắt desync bằng cách trao đổi hash state định kỳ để tìm tick lệch, ghi log lệnh để replay lại lúc lệch, và hash từng phân hệ để khoanh vùng module lỗi.",
    "❌ Mấy câu kia sai vì: tăng tick rate không làm logic hết bất định (non-deterministic), thậm chí còn làm lệch nhanh hơn."
  ],
  "c-450": [
    "✅ Hiểu nhanh: Tăng nhiều vnode giúp chia tải đều hơn trên vòng băm, nhưng metadata phình to và nhiều dải nhỏ lẻ làm việc repair/streaming phức tạp hơn.",
    "❌ Mấy câu kia sai vì: đều có đánh đổi cả, lookup dùng tìm nhị phân O(log V) không chậm O(N) lần, và vnode độc lập với số bản sao."
  ],
  "c-451": [
    "✅ Hiểu nhanh: Bình thường switch không biết ai cần multicast nên xả bừa ra mọi cổng như broadcast. IGMP snooping giúp switch nghe lén tin IGMP để chỉ đẩy multicast tới đúng cổng có người nhận.",
    "❌ Mấy câu kia sai vì: nó không đổi IGMP sang PIM, không chặn hết multicast và chẳng liên quan gì tới DHCP."
  ],
  "c-452": [
    "✅ Hiểu nhanh: Trước MTOM có SOAP with Attachments (SwA), dùng chuẩn MIME multipart để nhét file nhị phân thô đi kèm bên ngoài SOAP Envelope đỡ phải ép sang Base64.",
    "❌ Mấy câu kia sai vì: WS-ReliableMessaging lo độ tin cậy, WS-Addressing lo định tuyến, còn XML Digital Signature là chữ ký số."
  ],
  "c-453": [
    "✅ Hiểu nhanh: Fixed timestep chạy theo bước thời gian cố định (ví dụ 1/60s) nên tính vật lý luôn ổn định, tất định và dễ replay, không bị phụ thuộc tốc độ vòng lặp.",
    "❌ Mấy câu kia sai vì: fixed timestep không hẳn nhẹ CPU hơn, variable vẫn chạy tốt trên Linux và game nào cũng phải xử lý input."
  ],
  "c-454": [
    "✅ Hiểu nhanh: So công bằng cần giữ ngang kèo: cùng congestion control, so QUIC+HTTP/3 với TCP+TLS 1.3+HTTP/2, rồi đo lặp lấy median/p95 trên nhiều kịch bản.",
    "❌ Mấy câu kia sai vì: đem QUIC (có mã hóa, đa kênh) so với HTTP/1.1 trần không mã hóa là lệch chuẩn, không đánh giá đúng được."
  ],
  "c-455": [
    "✅ Hiểu nhanh: Gói Time Exceeded nhét kèm IP header + 8 byte đầu của gói Echo gốc trong phần data; traceroute đọc Identifier/Sequence ở đó để khớp đúng probe đã gửi.",
    "❌ Mấy câu kia sai vì: header gói Time Exceeded để trống phần đó, IP nguồn chỉ ra router, còn gói mạng có thể về lộn thứ tự."
  ],
  "c-456": [
    "✅ Hiểu nhanh: Giá trị mặc định của IP_MULTICAST_TTL là 1. Chạm tới router đầu tiên TTL tụt về 0 là bị hủy ngay, giúp gói multicast chỉ quẩn quanh trong subnet nội bộ tránh tràn mạng.",
    "❌ Mấy câu kia sai vì: 64 là TTL mặc định của unicast, 255 là đi tối đa, còn 0 thì gói kẹt chết ngay tại máy gửi."
  ],
  "c-457": [
    "✅ Hiểu nhanh: Đỡ tốn RAM khi idle: đọc mới mượn buffer từ pool, dùng buffer tự co giãn (AdaptiveRecvByteBufAllocator), hoặc dùng chung buffer mỗi event loop / io_uring.",
    "❌ Mấy câu kia sai vì: tăng heap lên 16 GB chỉ tốn thêm RAM và gánh GC chứ không sửa kiểu cấp phát thừa."
  ],
  "c-458": [
    "✅ Hiểu nhanh: Server chưa bật, sai port hay bị tường lửa chặn khiến không nối được TCP tới RMI server sẽ ném ra ConnectException.",
    "❌ Mấy câu kia sai vì: NotBoundException là nối được rồi nhưng chưa đăng ký tên, ClassCastException là lỗi ép kiểu, còn NullPointerException là lỗi code null."
  ],
  "c-459": [
    "✅ Hiểu nhanh: uvloop là event loop thay thế cho asyncio mặc định của Python, viết bằng Cython bọc quanh thư viện libuv (nền tảng Node.js) nên nhanh hơn hẳn.",
    "❌ Mấy câu kia sai vì: uvloop chỉ là vòng lặp sự kiện chứ không phải web framework, không phải thư viện mã hóa và không phải Twisted."
  ],
  "c-460": [
    "✅ Hiểu nhanh: UDP gốc không quản thứ tự hay mất gói, nên app tự thêm sequence number (đánh số thứ tự) và loại gói (DATA, ACK, FIN) để điều khiển.",
    "❌ Mấy câu kia sai vì: MAC đích do tầng 2 lo, TTL là của IP tầng 3, tầng ứng dụng trên UDP không cần tới."
  ],
  "c-461": [
    "✅ Hiểu nhanh: Muốn nhận hết cả nhóm trừ 1 kẻ phá đám thì dùng chế độ EXCLUDE: join nhóm kiểu any-source rồi gọi block(10.0.0.66) để kernel chặn giùm.",
    "❌ Mấy câu kia sai vì: Join (nguồn, nhóm) là chỉ nhận mình nguồn đó; TTL=0 chỉ ảnh hưởng gói gửi đi; LOOP chỉ tắt/bật tự nhận gói mình gửi."
  ],
  "c-462": [
    "✅ Hiểu nhanh: Dùng MTOM phải xét 3 thứ: client đối tác có hỗ trợ không, file có đủ to/gửi nhiều không, và đánh đổi CPU vs băng thông có lời không.",
    "❌ Mấy câu kia sai vì: MTOM không phải lúc nào cũng ngon nhất — file nhỏ xíu gửi ít thì overhead gói MIME còn nặng hơn Base64."
  ],
  "c-463": [
    "✅ Hiểu nhanh: Least connections nghĩa là thấy server nào đang gánh ít kết nối chạy nhất thì đẩy khách mới vào đó, tránh dồn việc vào máy đang bận.",
    "❌ Mấy câu kia sai vì: Thuật toán này đếm số kết nối đang mở thực tế, chứ không nhìn ID nhỏ, thứ tự mới thêm hay CPU mạnh (tính CPU là bản Weighted)."
  ],
  "c-464": [
    "✅ Hiểu nhanh: Để biết hệ thống có đang nghẽn (backpressure) hay không thì nhìn độ dài hàng đợi/buffer (đang đầy lên) và consumer lag cùng độ trễ (xử lý bị tụt hậu).",
    "❌ Mấy câu kia sai vì: Số dòng code hay phiên bản JVM là thông tin tĩnh, không nói lên lưu lượng đang ùn tắc tới đâu."
  ],
  "c-465": [
    "✅ Hiểu nhanh: Một state machine cốt lõi chỉ cần tập hợp các trạng thái (như Chờ → Chơi → Xong) và các sự kiện kèm luật chuyển giữa chúng.",
    "❌ Mấy câu kia sai vì: Port mạng hay database chỉ là đồ hạ tầng để chạy server thôi, không phải thành phần gốc của máy trạng thái."
  ],
  "c-466": [
    "✅ Hiểu nhanh: Gọi lookup() trên RMI Registry sẽ trả về stub nếu tìm thấy tên, ném NotBoundException nếu chưa đăng ký, hoặc RemoteException nếu rớt mạng tới registry.",
    "❌ Mấy câu kia sai vì: lookup() chỉ là đi tra danh bạ thôi, không tự đẻ ra remote object mới nếu tên chưa có."
  ],
  "c-467": [
    "✅ Hiểu nhanh: Traceroute Linux gửi gói UDP vào port cao lạ hoắc; tới đúng máy đích thì không có app nào nghe port đó nên đích trả về ICMP Port Unreachable.",
    "❌ Mấy câu kia sai vì: Echo Reply là của ping/Windows tracert; Time Exceeded Code 1 là hết giờ ghép mảnh; UDP probe không hề bắt tay TCP SYN-ACK."
  ],
  "c-468": [
    "✅ Hiểu nhanh: High/low watermark giống phao bồn nước: đầy tới mức cao (high) thì khóa van, chờ rút xuống dưới mức thấp (low) mới mở lại để khỏi bật/tắt giật cục.",
    "❌ Mấy câu kia sai vì: Watermark không gắn nhãn ưu tiên message, không giới hạn cỡ gói lẻ và cũng chẳng dùng đo độ trễ mạng."
  ],
  "c-469": [
    "✅ Hiểu nhanh: Khách bỏ đi rồi mà bếp vẫn nấu thì phí công; gắn deadline vào mỗi request để worker thấy quá hạn thì vứt luôn khỏi xử lý, nhường sức cho request mới.",
    "❌ Mấy câu kia sai vì: Tăng timeout chỉ treo khách lâu hơn, chạy ngẫu nhiên vẫn tốn công vô ích, còn nới hàng đợi càng làm kẹt lâu hơn."
  ],
  "c-470": [
    "✅ Hiểu nhanh: Theo kiểu TCP (next expected), gửi ACK = N nghĩa là \"mấy gói trước N nhận đủ sạch rồi, giờ đưa tui gói N đi\".",
    "❌ Mấy câu kia sai vì: Không phải chỉ mới nhận riêng gói N, không phải đòi gửi lại từ 0 đến N, và số slot trống là của rwnd chứ không phải ACK."
  ],
  "c-471": [
    "✅ Hiểu nhanh: TCP chỉ có 1 cửa sổ chung; 1 luồng đọc chậm làm đầy cửa sổ là vạ lây cả kết nối, nên app phải làm flow control riêng từng luồng.",
    "❌ Mấy câu kia sai vì: TCP có flow control qua rwnd; TTL là chuyện đếm hop của IP; còn kernel không hề biết stream ID tầng ứng dụng là gì."
  ],
  "c-472": [
    "✅ Hiểu nhanh: HikariCP khuyên đừng chỉnh minimumIdle (để mặc định bằng maximumPoolSize) tạo pool cố định, có sẵn kết nối xài ngay khi tải tăng vọt.",
    "❌ Mấy câu kia sai vì: Đặt 0 hay 1 để co giãn sẽ bị khựng khi tải dồn vì tốn công mở kết nối mới, còn đặt lớn hơn max là cấu hình vô lý."
  ],
  "c-473": [
    "✅ Hiểu nhanh: Lên production phải bịt mọi lỗ hổng treo máy: giới hạn hàng đợi và trả 503 khi quá tải, đặt read/idle timeout tránh client giữ kết nối im ru, và đo metric để chỉnh pool.",
    "❌ Mấy câu kia sai vì: newCachedThreadPool đẻ thread vô tội vạ, gặp bão request là sập RAM (OOM) ngay."
  ],
  "c-474": [
    "✅ Hiểu nhanh: Game real-time cần vị trí mới nhất chứ không cần vị trí cũ; xài TCP rớt 1 gói là nó chặn hết các gói mới phía sau chờ gửi lại gói cũ, gây giật lag.",
    "❌ Mấy câu kia sai vì: UDP không bảo đảm thứ tự hay chống mất gói, không có mã hóa sẵn, còn TCP vẫn gửi được gói nhỏ bình thường."
  ],
  "c-475": [
    "✅ Hiểu nhanh: Khách chỉ chờ tối đa 2 giây mà đi chờ lấy kết nối DB tới 30 giây là quá trễ, dồn ứ sập cả server; phải hạ connectionTimeout nhỏ hơn SLA để fail fast.",
    "❌ Mấy câu kia sai vì: Chờ 30s, 60s hay vô hạn (0) chỉ làm thread kẹt cứng lâu hơn khi DB nghẽn, không làm DB nhanh lên được."
  ],
  "c-476": [
    "✅ Hiểu nhanh: XOAUTH2/OAUTHBEARER cho phép đăng nhập mail bằng access token thay mật khẩu thật: có hạn dùng, thu hồi được ngay và đi chung với MFA ngon lành.",
    "❌ Mấy câu kia sai vì: Token vẫn cần TLS kẻo bị nghe trộm xài ké, vẫn gắn với tài khoản đàng hoàng, và cơ chế này không giúp gửi thư nhanh hơn."
  ],
  "c-477": [
    "✅ Hiểu nhanh: Fan-out nhiều task, ExecutorCompletionService gom kết quả vào hàng đợi theo thứ tự xong trước lấy trước, đỡ phải chờ theo thứ tự submit.",
    "❌ Mấy câu kia sai vì: Nó trả kết quả theo thứ tự xong trước chứ không giữ thứ tự submit, cũng không tự retry lỗi hay giới hạn số task chạy cùng lúc."
  ],
  "c-478": [
    "✅ Hiểu nhanh: Trong vòng tròn Chord, key k được giao cho successor(k): đi theo chiều kim đồng hồ, gặp node đầu tiên có ID ≥ k là gửi cho nó giữ.",
    "❌ Mấy câu kia sai vì: Gần nhất theo XOR là của Kademlia; node nhỏ nhất chỉ nhận khi quay vòng; vị trí phải tính cố định theo hash, không theo ai chèn."
  ],
  "c-479": [
    "✅ Hiểu nhanh: Trong JAX-WS, gắn @WebMethod ngay trên hàm để đánh dấu \"đây là một operation cho phép gọi từ xa qua SOAP\".",
    "❌ Mấy câu kia sai vì: @WebService gắn cho cả class, @XmlMimeType gợi ý kiểu file nhị phân, còn @Endpoint là của Spring chứ không phải annotation chuẩn cho hàm."
  ],
  "c-480": [
    "✅ Hiểu nhanh: BBRv1 hay tụt tốc lúc ProbeRTT và dễ ứ queue do trần 2×BDP khi chạy chung luồng, nên BBRv2/v3 thêm tín hiệu mất gói và ECN để dịu lại.",
    "❌ Mấy câu kia sai vì: BBRv1 không hề giảm tốc một nửa khi rớt gói như Reno — chính vì \"lì\" không giảm nên mới hay ép các luồng khác."
  ],
  "c-481": [
    "✅ Hiểu nhanh: Thay vì biến file nhị phân thành chuỗi Base64 phình to 33% nhét vào XML, MTOM tách gửi dạng byte gốc ở ngoài nên vừa nhẹ mạng vừa đỡ tốn CPU.",
    "❌ Mấy câu kia sai vì: MTOM không tăng bảo mật, không bỏ SOAP Envelope và vẫn chạy trên HTTP bình thường chứ không đổi sang UDP."
  ],
  "c-482": [
    "✅ Hiểu nhanh: Dùng while vì thread có thể tự thức dậy giả (spurious wakeup) hoặc lúc vừa dậy thì thread khác đã hớt tay trên đổi điều kiện rồi.",
    "❌ Mấy câu kia sai vì: while không nhanh hơn if, không giảm số lần lấy lock và Java cũng không cấm viết wait() trong if (chỉ là chạy sai logic)."
  ],
  "c-483": [
    "✅ Hiểu nhanh: Muốn chia tải thông minh thì LB phải theo dõi sức khỏe backend liên tục: đếm kết nối đang chạy (Least connections) và đo độ trễ phản hồi (Least response time).",
    "❌ Mấy câu kia sai vì: Round-robin chỉ xoay vòng đều còn Random thì bốc đại, chẳng cần dòm trạng thái server đang bận hay nhanh."
  ],
  "c-484": [
    "✅ Hiểu nhanh: RFC 9002 lấy thuật toán kiểu NewReno làm chuẩn mặc định cho QUIC cho an toàn, còn ai triển khai muốn nâng lên CUBIC hay BBR đều được.",
    "❌ Mấy câu kia sai vì: QUIC không bao giờ bắn xả láng không phanh, cũng không bắt buộc BBR hay lấy Vegas làm mặc định."
  ],
  "c-485": [
    "✅ Hiểu nhanh: MTOM giúp gửi file nhị phân không cần Base64 toàn bộ, đỡ tốn CPU nén/giải mã file lớn, và bật dễ dàng qua annotation hoặc BindingType trong JAX-WS.",
    "❌ Mấy câu kia sai vì: MTOM chỉ là tùy chọn tối ưu khi có dữ liệu nhị phân nặng, gói SOAP thường không bắt buộc phải bật."
  ],
  "c-486": [
    "✅ Hiểu nhanh: Trong mẫu producer-consumer, \"poison pill\" là một phần tử đặc biệt thả vào queue để ra hiệu cho consumer biết \"hết việc rồi, nghỉ thôi\".",
    "❌ Mấy câu kia sai vì: Trong mẫu này nó là dấu hiệu báo dừng êm đẹp, không phải gói ưu tiên cao nhất, gói độc hại mạng hay message lỗi đẩy sang DLQ."
  ],
  "c-487": [
    "✅ Hiểu nhanh: Connection draining kiểu \"đóng cửa hàng nhưng không đuổi khách\": ngừng nhận khách (kết nối) mới, đợi khách cũ xử lý xong xuôi rồi mới rút server.",
    "❌ Mấy câu kia sai vì: Cắt ngang gây lỗi cho khách, xóa cache không liên quan, còn kết nối TCP đang chạy dở không thể bưng sang máy khác."
  ],
  "c-488": [
    "✅ Hiểu nhanh: Tạo 50.000 thread riêng rất ngốn RAM; dùng async thì mỗi kết nối chỉ tốn một coroutine nhỏ xíu nên vài thread đã gánh hết.",
    "❌ Mấy câu kia sai vì: Async vẫn phải giữ socket cho mỗi kết nối, không tự nén dữ liệu, và thread vẫn chạy được WebSocket nếu ít kết nối."
  ],
  "c-489": [
    "✅ Hiểu nhanh: Muốn so găng công bằng giữa các framework thì mọi thứ xung quanh phải y chang nhau: cùng giao thức, cùng logic handler, cùng số worker và loại event loop.",
    "❌ Mấy câu kia sai vì: Đổi phiên bản Python hay chạy khác phần cứng thì thành ra đo máy đo Python chứ không phải đo framework nữa."
  ],
  "c-490": [
    "✅ Hiểu nhanh: UDS pathname dùng file thật nên phân quyền như file Linux: chỉnh bằng chmod/chown và client cần quyền write trên file socket để connect().",
    "❌ Mấy câu kia sai vì: UDS không hề dùng số port như TCP, và quyền file chặn truy cập rất gắt chứ không phải ai cũng vào được."
  ],
  "c-491": [
    "✅ Hiểu nhanh: Cài asyncioreactor để Twisted chạy trên event loop của asyncio, và dùng Deferred.fromFuture/asFuture để đổi qua lại giữa hai bên.",
    "❌ Mấy câu kia sai vì: Gọi reactor.run() trong coroutine sẽ làm đứng hoặc lỗi event loop, còn Twisted vốn hỗ trợ chạy chung asyncio chính thức."
  ],
  "c-492": [
    "✅ Hiểu nhanh: Trong WSDL, portType giống như cái interface liệt kê hết các hàm (operation) mà dịch vụ có kèm dữ liệu vào/ra.",
    "❌ Mấy câu kia sai vì: types chỉ định nghĩa kiểu dữ liệu, binding chọn giao thức truyền, còn service chỉ ra địa chỉ URL thật."
  ],
  "c-493": [
    "✅ Hiểu nhanh: gRPC gom nhiều request vào 1 kết nối TCP dài; L4 LB chỉ chia theo kết nối nên bị dồn 1 chỗ, cần L7 LB để chia đều từng request.",
    "❌ Mấy câu kia sai vì: Round-robin ở L4 vẫn dính 1 kết nối dài, chỉnh trọng số hay đổi sang REST đều không giải quyết đúng gốc vấn đề."
  ],
  "c-494": [
    "✅ Hiểu nhanh: Trong RMI: client gọi qua đại diện Stub, tham số được Marshalling thành byte truyền qua mạng, tới server (bản cũ) có Skeleton nhận giải mã.",
    "❌ Mấy câu kia sai vì: RMI Registry chỉ là cuốn danh bạ lưu tên và địa chỉ đối tượng chứ không chứa dữ liệu nghiệp vụ của server."
  ],
  "c-495": [
    "✅ Hiểu nhanh: Trong lệnh ping, gói Echo Reply mang Type = 0 và bắt buộc phải nhét trả lại y nguyên phần payload mà Echo Request đã gửi qua.",
    "❌ Mấy câu kia sai vì: ICMP chạy tầng IP nên không có port (port 7 là TCP/UDP), còn lấy PID làm Identifier chỉ là thói quen của app chứ RFC không ép."
  ],
  "c-496": [
    "✅ Hiểu nhanh: Trong QUIC, 2 bit cuối của Stream ID quy định nguồn và chiều: số 4 là 100 nhị phân, đuôi 00 nghĩa là client mở và truyền 2 chiều (bidirectional).",
    "❌ Mấy câu kia sai vì: Đuôi 01 mới là server 2 chiều, đuôi 10 là client 1 chiều, còn đuôi 11 là server 1 chiều."
  ],
  "c-497": [
    "✅ Hiểu nhanh: IOPOLL trong io_uring tự đi hỏi phần cứng liên tục thay vì đợi ngắt (interrupt), nên độ trễ thấp mà tốn CPU, và bắt buộc bật O_DIRECT trên ổ hỗ trợ (như NVMe).",
    "❌ Mấy câu kia sai vì: IOPOLL không chạy được với socket mạng TCP/UDP; mạng thì phải dùng cơ chế khác như SQPOLL."
  ],
  "c-498": [
    "✅ Hiểu nhanh: Lời gọi mmap() ánh xạ thẳng nội dung file vào vùng địa chỉ ảo của tiến trình, để code đọc/ghi file bằng con trỏ RAM như biến bình thường.",
    "❌ Mấy câu kia sai vì: Mở file lấy fd là việc của open(), mmap() không hề nén file và cũng không copy cả file vào heap."
  ],
  "c-499": [
    "✅ Hiểu nhanh: Reactor là trái tim của Twisted — chính là event loop trung tâm ngồi canh sự kiện I/O tới từ các socket rồi gọi callback xử lý.",
    "❌ Mấy câu kia sai vì: Phân tích cú pháp là của Protocol, quản lý tiến trình con chỉ là tiện ích phụ, và Reactor không phải thread pool HTTP."
  ],
  "c-500": [
    "✅ Hiểu nhanh: Muốn soi từng bước bắt tay TLS trong Java khi debug thì truyền cờ -Djavax.net.debug=ssl:handshake lúc chạy JVM.",
    "❌ Mấy câu kia sai vì: -Xss/-Xlog không có tag ssl=handshake, JDK không đọc biến JAVA_TLS_LOG, còn setSoTimeout(0) chỉ chỉnh thời gian chờ đọc."
  ],
  "c-501": [
    "✅ Hiểu nhanh: slice() tạo view chung bộ nhớ với buffer gốc: ghi vào slice là gốc đổi theo, ByteBuf slice có index riêng, và giữ slice nhỏ dễ làm kẹt luôn buffer to.",
    "❌ Mấy câu kia sai vì: slice() không copy dữ liệu và không đồng bộ nặng nề gì cả nên nhanh hơn copy, không bao giờ chậm hơn."
  ],
  "c-502": [
    "✅ Hiểu nhanh: Có gửi lại mà cứ bắn tối đa lúc mạng nghẽn thì rớt càng nhiều, càng tốn công gửi lại, nên phải có congestion control để hãm tốc độ.",
    "❌ Mấy câu kia sai vì: Sequence number vẫn phải kiểm tra, UDP header chẳng có trường cwnd, và cơ chế gửi lại không phụ thuộc cwnd mới chạy được."
  ],
  "c-503": [
    "✅ Hiểu nhanh: Có sẵn file WSDL muốn sinh code client stub trong Java thì chạy công cụ wsimport (nhớ mẹo: import WSDL vào code).",
    "❌ Mấy câu kia sai vì: wsgen đi chiều ngược lại (từ code ra WSDL), javac là trình biên dịch Java, còn jarsigner để ký file JAR."
  ],
  "c-504": [
    "✅ Hiểu nhanh: Gói bật cấm cắt (DF=1) mà to quá đường chặng tới, router đành hủy và báo ICMP Type 3 Code 4 kèm Next-Hop MTU để bên gửi thu nhỏ gói.",
    "❌ Mấy câu kia sai vì: Không phải lỗi offset hay thiếu RAM ghép mảnh ở đích, cũng không phải router ép bật DF=1 hay biết được MTU của cả tuyến."
  ],
  "c-505": [
    "✅ Hiểu nhanh: Bắt tay TCP tốn 1 RTT (100 ms). Thêm TLS 1.2 mất 2 RTT nữa thành 300 ms; còn TLS 1.3 gọn hơn chỉ mất 1 RTT nên tổng còn 200 ms.",
    "❌ Mấy câu kia sai vì: Các mốc kia hoặc quên TLS 1.3 nhanh hơn 1 RTT, hoặc đếm dư 1 RTT cho TCP, hoặc bỏ quên luôn 1 RTT của TCP."
  ],
  "c-506": [
    "✅ Hiểu nhanh: Dùng Half-Sync/Half-Async tách tầng I/O non-blocking và tầng logic blocking qua hàng đợi, giúp giữ nhiều kết nối mà event loop không bị đứng.",
    "❌ Mấy câu kia sai vì: Chạy blocking trên event loop là treo cả server, 1 kết nối 1 thread rất ngốn RAM, còn Fork/Join dùng để chia nhỏ tác vụ CPU."
  ],
  "c-507": [
    "✅ Hiểu nhanh: Producer-Consumer đặt một hàng đợi ở giữa để tách khâu đọc mạng và khâu xử lý, bên nào nhanh chậm lệch nhịp nhau vẫn chạy mượt.",
    "❌ Mấy câu kia sai vì: Gộp chung 1 thread làm hai khâu kẹt nhau, hàng đợi vẫn cần đồng bộ hóa chứ không bỏ được, và nó chẳng liên quan tới mã hóa."
  ],
  "c-508": [
    "✅ Hiểu nhanh: Phải chiều theo giới hạn nhỏ hơn giữa mạng (cwnd) và bộ đệm đầu nhận (rwnd) nên mức tối đa được gửi là min(cwnd, rwnd).",
    "❌ Mấy câu kia sai vì: Chỉ nhìn cwnd dễ làm tràn bộ đệm người nhận, còn cộng (cwnd + rwnd) hay lấy max thì chắc chắn vượt quá sức chịu gây mất gói."
  ],
  "c-509": [
    "✅ Hiểu nhanh: Backpressure (áp suất ngược) là lúc bên nhận ăn không kịp nên báo ngược lại để bên gửi hãm phanh, tránh đầy tràn bộ nhớ.",
    "❌ Mấy câu kia sai vì: Nó không phải mã hóa hay nén dữ liệu, càng không phải tăng tốc bên gửi (làm thế càng tràn nặng hơn)."
  ],
  "c-510": [
    "✅ Hiểu nhanh: Client giữ tham chiếu kiểu thuê có hạn (lease) và gia hạn định kỳ; rớt mạng hết hạn không gia hạn là server tự dọn object.",
    "❌ Mấy câu kia sai vì: RMI không bắn heartbeat UDP mỗi giây, server không đi hỏi mỗi 24h, và object có được thu hồi chứ không tồn tại vĩnh viễn."
  ],
  "c-511": [
    "✅ Hiểu nhanh: Để tránh vòng lặp báo lỗi vô tận và bão mạng, tuyệt đối không sinh ICMP error khi gói gốc đã là ICMP error hoặc gửi tới broadcast/multicast.",
    "❌ Mấy câu kia sai vì: Fragment đầu tiên (offset = 0) và gói Echo Request (truy vấn, không phải error) vẫn được trả ICMP error bình thường."
  ],
  "c-512": [
    "✅ Hiểu nhanh: SSM (Source-Specific Multicast) chỉ nhận từ đúng 1 nguồn xác định, nên mỗi kênh được nhận diện bằng cặp (S, G) — nguồn S và nhóm G.",
    "❌ Mấy câu kia sai vì: SSM không dùng Rendezvous Point như ASM, TTL chỉ đếm số hop, còn port UDP thuộc tầng socket chứ không phải channel."
  ],
  "c-513": [
    "✅ Hiểu nhanh: Chọn công nghệ giao tiếp phải cân theo luồng đồng bộ hay bất đồng bộ, có đa ngôn ngữ không, và khả năng mở rộng, chịu lỗi cùng hệ sinh thái.",
    "❌ Mấy câu kia sai vì: RMI trói chặt vào Java và không hề tự đảm bảo nhất quán dữ liệu phân tán, nên không thể lúc nào cũng ưu tiên."
  ],
  "c-514": [
    "✅ Hiểu nhanh: C10K là bài toán làm sao để 1 server gánh cùng lúc ~10.000 kết nối mở mà không sập vì tốn RAM và chuyển thread (thúc đẩy epoll, non-blocking).",
    "❌ Mấy câu kia sai vì: C10K không phải truyền file 10 KB, port có tới 65.535 chứ không phải 10.000, và nó đo kết nối đồng thời chứ không phải req/s."
  ],
  "c-515": [
    "✅ Hiểu nhanh: CPU của DB đã 100% nghĩa là DB đang nghẽn cổ chai. Tăng pool chỉ dồn thêm áp lực vào DB; cần giảm pool vừa phải và tối ưu query/index.",
    "❌ Mấy câu kia sai vì: Tăng pool lên 500 làm DB sập nhanh hơn, thêm web thread cũng chỉ đứng chờ DB, còn nghẽn không nằm ở băng thông mạng."
  ],
  "c-516": [
    "✅ Hiểu nhanh: Thay vì lắt nhắt take() từng món rồi xin lock mỗi lần, drainTo(batch, 256) hốt một mẻ tới 256 phần tử chỉ với 1 lần lock để xử lý theo lô.",
    "❌ Mấy câu kia sai vì: drainTo không đảm bảo chống mất tin, không tự sắp xếp theo thời gian và cũng chẳng làm giảm số lượng producer."
  ],
  "c-517": [
    "✅ Hiểu nhanh: Multicast bị flood làm CPU các server khác tăng cao xảy ra khi switch chưa bật IGMP snooping, VLAN thiếu IGMP querier duy trì bảng snooping, hoặc địa chỉ nhóm trùng MAC 32:1 khiến NIC lọc sót.",
    "❌ Mấy câu kia sai vì: Tăng TTL chỉ cho gói đi qua nhiều router hop hơn ở tầng 3 chứ không hề giảm flood multicast ở tầng switch L2."
  ],
  "c-518": [
    "✅ Hiểu nhanh: Tin bừa mọi chứng chỉ và bỏ check tên miền chẳng khác nào mở cửa cho kẻ nghe lén MITM; đúng chuẩn là nạp CA hoặc cert tự ký vào truststore riêng.",
    "❌ Mấy câu kia sai vì: Mã hóa mà không xác thực đầu kia vẫn bị giả mạo bình thường, chỉ giữ HostnameVerifier không đủ, và tắt TLS thì mất luôn bảo mật."
  ],
  "c-519": [
    "✅ Hiểu nhanh: io_uring chia sẻ ring buffer thẳng với kernel và có quá nhiều cơ chế phức tạp, từng dính nhiều lỗi leo quyền nên Android/container hay khóa bớt.",
    "❌ Mấy câu kia sai vì: io_uring chạy tốt trên cả ARM, hỗ trợ đủ ext4 và thường nhanh hơn epoll chứ không hề chậm hơn."
  ],
  "c-520": [
    "✅ Hiểu nhanh: ByteBuffer.flip() lật buffer từ chế độ ghi sang đọc bằng cách khóa limit = position (chặn đúng chỗ vừa ghi) và đưa con trỏ position về 0.",
    "❌ Mấy câu kia sai vì: Đặt limit = capacity là của clear(), đổi thứ tự byte là order(), còn flip() không đảo ngược mảng byte."
  ],
  "c-521": [
    "✅ Hiểu nhanh: Recycler của Netty giống rổ đồ dùng lại đặt riêng cho từng thread, giúp tái sử dụng object ngắn hạn thay vì tạo mới liên tục làm mệt GC.",
    "❌ Mấy câu kia sai vì: Thu hồi TCP idle là việc của IdleStateHandler, direct memory do allocator dọn, còn tái sử dụng port là SO_REUSEADDR của OS."
  ],
  "c-522": [
    "✅ Hiểu nhanh: Quy tắc của ThreadPoolExecutor: đủ 4 core đang bận thì nhét task mới vào queue trước, chưa tạo thêm thread chừng nào queue 100 chỗ chưa đầy.",
    "❌ Mấy câu kia sai vì: Chỉ tạo thread thứ 5 khi queue đầy, chỉ ném RejectedExecutionException khi đạt max 8, và không tự chạy trên thread gọi."
  ],
  "c-523": [
    "✅ Hiểu nhanh: HikariCP không vượt trần maximumPoolSize để bảo vệ DB; khi hết kết nối rảnh, thread phải xếp hàng chờ tối đa connectionTimeout rồi mới báo lỗi.",
    "❌ Mấy câu kia sai vì: Pool không tự mở thêm quá trần, không dùng chung một kết nối cho hai thread, và luôn ném exception chứ không im lặng bỏ qua."
  ],
  "c-524": [
    "✅ Hiểu nhanh: SEND_ZC giúp NIC đọc thẳng buffer từ user space không cần copy qua kernel; app nhận 2 CQE: một báo đã gửi, một báo phần cứng xong để tái sử dụng buffer.",
    "❌ Mấy câu kia sai vì: Zero-copy không bỏ TCP checksum, không phải nén dữ liệu và hỗ trợ cả TCP/UDP chứ không chỉ UDP broadcast."
  ],
  "c-525": [
    "✅ Hiểu nhanh: BBR đo băng thông cổ chai BtlBw và độ trễ gốc RTprop: tốc độ phát bám pacing_gain × BtlBw, còn cwnd quanh cwnd_gain × BtlBw × RTprop.",
    "❌ Mấy câu kia sai vì: BBR không dùng rwnd/ssthresh hay tăng 1 MSS kiểu Reno, và không phát max line rate NIC (Wmax thuộc CUBIC)."
  ],
  "c-526": [
    "✅ Hiểu nhanh: UDDI như \"danh bạ vàng\" cho SOAP: nơi đăng ký dịch vụ để đối tác tự tìm (find) rồi lấy WSDL kết nối tự động mà không cần hỏi tay.",
    "❌ Mấy câu kia sai vì: SOAP Header chỉ kẹp metadata lúc gọi, SOAP Fault để báo lỗi, còn XML Schema chỉ mô tả kiểu dữ liệu chứ không phải danh bạ."
  ],
  "c-527": [
    "✅ Hiểu nhanh: Java chỉ có Root CA sẵn chứ không tự tải intermediate như trình duyệt, nên server cần gửi đủ bộ leaf + intermediate khi bắt tay TLS.",
    "❌ Mấy câu kia sai vì: Tắt check cert gây hổng MITM, self-signed không có CA bảo chứng, còn chép leaf vào mọi client rất cực khi đổi chứng chỉ."
  ],
  "c-528": [
    "✅ Hiểu nhanh: Bảng giá chứng khoán chỉ cần con số mới nhất, nên dùng conflation: đè giá mới lên giá cũ theo từng mã để vừa nhẹ RAM vừa khỏi hiển thị tin cũ rích.",
    "❌ Mấy câu kia sai vì: Buffer vô hạn sớm muộn gây tràn RAM, chặn nguồn phát làm kẹt dây chuyền, còn gửi lại cả lịch sử thì tốn băng thông vô ích."
  ],
  "c-529": [
    "✅ Hiểu nhanh: Activatable đúng như tên gọi — cho phép remote object \"ngủ đông\" đỡ tốn RAM, chỉ khi nào có client gọi tới mới được đánh thức khởi tạo theo yêu cầu.",
    "❌ Mấy câu kia sai vì: UnicastRemoteObject chạy thường trực, RMIClassLoader chỉ tải class qua mạng, còn NamingContext là khái niệm của CORBA."
  ],
  "c-530": [
    "✅ Hiểu nhanh: RSA tĩnh không có forward secrecy: kẻ xấu thu thập traffic nhiều năm, chỉ cần lộ private key server là giải mã sạch mọi phiên cũ.",
    "❌ Mấy câu kia sai vì: RSA không dùng để mã hóa payload, vẫn hỗ trợ khóa >1024 bit, và TLS 1.3 vẫn dùng cert RSA để ký xác thực."
  ],
  "c-531": [
    "✅ Hiểu nhanh: Khi nhiều LB độc lập cùng đẩy tải: least connections cục bộ dễ cùng dồn vào 1 backend vừa rảnh (herd), P2C dùng chọn ngẫu nhiên giúp giảm herd, còn round-robin cục bộ chạy độc lập không cần đồng bộ.",
    "❌ Mấy câu kia sai vì: Least connections toàn cục vẫn bị lệch do độ trễ cập nhật trạng thái (stale), không thể chính xác tuyệt đối."
  ],
  "c-532": [
    "✅ Hiểu nhanh: Remote interface đóng vai trò hợp đồng chung: client chỉ phụ thuộc giao diện đó, server thoải mái nâng cấp code bên trong mà không ảnh hưởng client.",
    "❌ Mấy câu kia sai vì: Lớp thường không bắt buộc có interface, interface không làm mạng nhanh hơn và không giữ độc quyền ném RemoteException."
  ],
  "c-533": [
    "✅ Hiểu nhanh: CPU mới 30% mà worker kẹt chờ socket nghĩa là nghẽn I/O-bound. Dùng virtual threads/async I/O hoặc nới pool theo wait/compute để tận dụng CPU rảnh.",
    "❌ Mấy câu kia sai vì: Thêm core CPU không gỡ nghẽn chờ mạng, giảm pool 50 làm tắc hơn, còn synchronized biến thành chạy tuần tự."
  ],
  "c-534": [
    "✅ Hiểu nhanh: UDP giao gói bừa bãi nên cần đánh số thứ tự (sequence number) để bên nhận biết gói nào mất (thủng số), gói nào trùng (lặp số) và xếp lại đúng thứ tự.",
    "❌ Mấy câu kia sai vì: Giao đúng socket là việc của port đích, phát hiện sai bit dùng checksum, còn giới hạn số hop là nhiệm vụ của TTL."
  ],
  "c-535": [
    "✅ Hiểu nhanh: io_uring ăn tiền ở gom syscall và async file I/O thật. Lúc ít kết nối và file nằm sẵn trong RAM thì chi phí đó nhỏ nên chỉ hơn epoll chút ít.",
    "❌ Mấy câu kia sai vì: io_uring lợi cả với file nhỏ, epoll không lỗi ở 10k kết nối, và page cache không hề làm io_uring chậm đi."
  ],
  "c-536": [
    "✅ Hiểu nhanh: Load shedding (\"xả tải\") là chủ động từ chối bớt request lúc quá tải (trả 429/503 nhanh) để cứu phần còn lại thay vì ôm hết rồi sập cả cụm.",
    "❌ Mấy câu kia sai vì: Chia đều tải là load balancing, nén gói là compression, còn thêm server/replica là autoscaling."
  ],
  "c-537": [
    "✅ Hiểu nhanh: 20 Hz nghĩa là 1 giây (1000 ms) phải chạy đủ 20 tick, nên mỗi tick chỉ có tối đa 1000 ÷ 20 = 50 ms để xử lý mọi thứ.",
    "❌ Mấy câu kia sai vì: 20 ms ứng với 50 Hz, 100 ms ứng với 10 Hz và 200 ms ứng với 5 Hz."
  ],
  "c-538": [
    "✅ Hiểu nhanh: WebSocket chạy trên TCP nên không tự vứt tin; client mạng chậm sẽ làm buffer gửi phía server phình to tới tràn RAM. Phải theo dõi buffer để drop/gộp tin hoặc ngắt kết nối chậm.",
    "❌ Mấy câu kia sai vì: Cả WebSocket lẫn TCP đều không tự bỏ bớt message ứng dụng khi đường truyền bị nghẽn."
  ],
  "c-539": [
    "✅ Hiểu nhanh: Tải file lớn cần sendfile/transferTo (zero-copy) để đỡ tốn RAM/CPU, hỗ trợ HTTP Range để resume/chia đoạn, và giới hạn luồng tải để tránh nghẽn đĩa.",
    "❌ Mấy câu kia sai vì: Đọc nguyên file lớn vào byte[] trên heap sẽ làm JVM tràn bộ nhớ (OOM) hoặc GC treo cứng khi nhiều người tải cùng lúc."
  ],
  "c-540": [
    "✅ Hiểu nhanh: NORM dùng GRTT để biết độ trễ lớn nhất trong nhóm nhận, từ đó canh timer chờ (backoff) trước khi báo mất gói và phát gói sửa lỗi để tránh bão NACK.",
    "❌ Mấy câu kia sai vì: GRTT không đo băng thông từng máy, không chỉnh giá trị TTL và cũng không dùng để đồng bộ đồng hồ hệ thống."
  ],
  "c-541": [
    "✅ Hiểu nhanh: Đọc tuần tự 1 lượt file 10 GB thì read() 1 MB + OS đọc trước (readahead) đã quá mượt; mmap lại tốn chi phí page fault/TLB, chỉ hợp khi đọc ngẫu nhiên hoặc lặp lại.",
    "❌ Mấy câu kia sai vì: OS 64-bit mmap tốt file >4 GB, read() vẫn dùng DMA nạp vào page cache, và mmap không copy dữ liệu hai lần."
  ],
  "c-542": [
    "✅ Hiểu nhanh: Mô hình pull-based nghĩa là consumer tự chủ kéo dữ liệu khi thấy mình rảnh (như Kafka poll), tự nhiên tránh được cảnh bị dội tin quá tải.",
    "❌ Mấy câu kia sai vì: Producer đẩy bất chấp là push-based, broker tự quyết tốc độ không sát tải từng consumer, còn gửi theo lịch là batch định kỳ."
  ],
  "c-543": [
    "✅ Hiểu nhanh: Thay thẳng vào công thức RFC 6298: RTO = SRTT + 4 × RTTVAR = 100 + 4 × 20 = 180 ms.",
    "❌ Mấy câu kia sai vì: 120 ms là nhân hệ số 1, 140 ms nhân hệ số 2, còn 200 ms là tính sai phép cộng/nhân (chuẩn bắt buộc hệ số 4)."
  ],
  "c-544": [
    "✅ Hiểu nhanh: Nhúng file vào XML phải đổi sang Base64 làm phình ~33% kích thước; MTOM tách file ra đính kèm nhị phân thô nên nhẹ băng thông và đỡ tốn CPU.",
    "❌ Mấy câu kia sai vì: MTOM vẫn giữ SOAP Envelope, không đổi sang FTP và không làm nhiệm vụ mã hóa AES."
  ],
  "c-545": [
    "✅ Hiểu nhanh: Để qua bước kiểm tra hostname, lệnh chuẩn phải tạo cặp khóa (-genkeypair) định dạng PKCS12 và khai báo rõ SAN cho cả localhost lẫn 127.0.0.1.",
    "❌ Mấy câu kia sai vì: -list chỉ xem chứ không tạo, RSA 512 bit quá yếu và thiếu SAN, còn -importcert thiếu private key."
  ],
  "c-546": [
    "✅ Hiểu nhanh: JAX-WS viết tắt của Java API for XML Web Services — bộ API chuẩn của Java dùng để xây và gọi dịch vụ SOAP/XML.",
    "❌ Mấy câu kia sai vì: Các cụm \"Extended Web Security\", \"XSLT Web Systems\" hay \"JSON API\" đều bịa sai tên chuẩn của JAX-WS."
  ],
  "c-547": [
    "✅ Hiểu nhanh: Cần kẹp 2 lớp bảo vệ: CRC32 kiểm tra từng chunk để hỏng mảnh nào đòi lại ngay, và SHA-256 cuối phiên để xác nhận cả file nguyên vẹn.",
    "❌ Mấy câu kia sai vì: Checksum 16-bit của UDP quá yếu để tin cậy hoàn toàn, còn sequence number chỉ kiểm soát thứ tự chứ không soi được sai bit."
  ],
  "c-548": [
    "✅ Hiểu nhanh: Truyền fd qua SCM_RIGHTS khiến A và B dùng chung một open file description (chung con trỏ offset), nên B đọc 100 byte thì A đọc tiếp ngay sau đó.",
    "❌ Mấy câu kia sai vì: Chỉ khi open() riêng mới có offset độc lập; gửi fd không đóng fd bên A (không EBADF) và không tạo snapshot."
  ],
  "c-549": [
    "✅ Hiểu nhanh: Trong WS-Security, UsernameToken chính là thẻ dùng để kẹp tên đăng nhập và mật khẩu (hoặc bản băm mật khẩu) vào SOAP Header.",
    "❌ Mấy câu kia sai vì: X.509 dùng chứng chỉ khóa công khai, SAML Assertion dùng cho SSO dạng XML, còn Kerberos dùng vé xác thực riêng."
  ],
  "c-550": [
    "✅ Hiểu nhanh: 8 byte đầu của TCP/UDP đã chứa trọn port nguồn và port đích; ghép với IP nguồn, IP đích và protocol trong IP header là đủ bộ 5-tuple để OS tìm đúng socket lỗi.",
    "❌ Mấy câu kia sai vì: IP packet không chứa địa chỉ MAC, HTTP header nằm tuốt phía sau, và 8 byte đầu TCP chưa có trường window size."
  ],
  "c-551": [
    "✅ Hiểu nhanh: REST API ưa dùng JSON vì nó nhẹ, dễ đọc với cả người lẫn trình duyệt/mobile và ngôn ngữ lập trình nào cũng đọc viết được ngay.",
    "❌ Mấy câu kia sai vì: RMI Stub và Java Serialized Object trói vào Java, còn CORBA IDL là ngôn ngữ mô tả giao diện chứ không phải định dạng truyền dữ liệu."
  ],
  "c-552": [
    "✅ Hiểu nhanh: Đặt server gần người chơi giúp rút ngắn quãng đường truyền để giảm RTT, và matchmaking cần xem ping từng region để chọn server mượt nhất.",
    "❌ Mấy câu kia sai vì: Một datacenter không thể phục vụ ping thấp toàn cầu, còn CDN chỉ phát file tĩnh chứ không thay thế game server real-time."
  ],
  "c-553": [
    "✅ Hiểu nhanh: REST và gRPC thắng thế RMI nhờ chạy đa ngôn ngữ, hệ sinh thái/cộng đồng cực lớn và bắt tay mượt với web, mobile lẫn kiến trúc microservices qua HTTP.",
    "❌ Mấy câu kia sai vì: Không phải lúc nào REST/JSON cũng nhanh hơn giao thức nhị phân thuần của RMI khi chạy nội bộ cùng JVM."
  ],
  "c-554": [
    "✅ Hiểu nhanh: Lệnh ping báo 56(84) nghĩa là 56 byte dữ liệu, cộng thêm 8 byte ICMP header và 20 byte IPv4 header nữa ra đúng 84 byte trọn gói IP.",
    "❌ Mấy câu kia sai vì: Ethernet header 14 byte (không tính vào gói IP 84), ping không chạy trên TCP/UDP, và 84 không phải MTU tối thiểu."
  ],
  "c-555": [
    "✅ Hiểu nhanh: Gọi hàm qua mạng luôn có nguy cơ rớt mạng hay timeout, nên chuẩn Java RMI ép mọi hàm trong Remote interface phải khai báo throws java.rmi.RemoteException.",
    "❌ Mấy câu kia sai vì: Exception hay IOException quá chung chung không đúng chuẩn đặc tả RMI, còn NotBoundException chỉ ném lúc tra tên lookup."
  ],
  "c-556": [
    "✅ Hiểu nhanh: RTO (Retransmission Timeout) là đồng hồ hẹn giờ của bên gửi: hết giờ này mà chưa thấy ACK về thì coi như rớt gói và gửi lại.",
    "❌ Mấy câu kia sai vì: Thời gian giữ gói sai thứ tự thuộc reorder buffer bên nhận, không phải tổng thời gian phiên hay khoảng cách giữa hai gói gửi."
  ],
  "c-557": [
    "✅ Hiểu nhanh: Vì IPv6 bỏ checksum ở IP header, ICMPv6 phải tính gộp cả pseudo-header IPv6 để bảo vệ địa chỉ; còn ICMPv4 chỉ tính riêng phần ICMP.",
    "❌ Mấy câu kia sai vì: Cả hai đều dùng tổng bù 1 (không phải CRC-32/SHA-1), ICMPv6 vẫn có checksum và ICMPv4 không gộp IPv4 header."
  ],
  "c-558": [
    "✅ Hiểu nhanh: Throughput tỉ lệ nghịch với RTT; luồng A có RTT = 20 ms (nhỏ hơn 10 lần so với 200 ms) nên mở cửa sổ nhanh hơn và chiếm băng thông gấp ~10 lần B.",
    "❌ Mấy câu kia sai vì: Reno không chia 50–50 khi lệch RTT, RTT lớn chạy chậm hơn chứ không nhanh hơn, và RTT không nằm trong căn bậc hai."
  ],
  "c-559": [
    "✅ Hiểu nhanh: Multishot recv nộp 1 SQE dùng nhiều lần: cờ IORING_CQE_F_MORE báo vẫn còn CQE tiếp, và hay ghép provided buffers để kernel tự lấy chỗ chứa gói.",
    "❌ Mấy câu kia sai vì: Nộp SQE mỗi gói là kiểu oneshot truyền thống, và multishot hoàn toàn dùng kèm được provided buffers."
  ],
  "c-560": [
    "✅ Hiểu nhanh: Kiểu blocking 1 thread/kết nối khiến 200 kết nối keep-alive nhàn rỗi giữ chết cả 200 worker, nên CPU rảnh mà khách thứ 201 vẫn bị treo chờ.",
    "❌ Mấy câu kia sai vì: Backlog chỉnh được, JVM không giới hạn 200 socket và thuật toán Nagle không hề chặn kết nối mới."
  ],
  "c-561": [
    "✅ Hiểu nhanh: Restart đếm lại seq từ 0 dễ bị gói trễ phiên cũ lọt vào ghép nhầm; kẹp thêm session ID (hoặc ISN) ngẫu nhiên giúp nhận diện và vứt sạch gói lạc.",
    "❌ Mấy câu kia sai vì: Seq 32 bit vẫn reset về 0 khi crash, giảm RTO không lọc được gói cũ, và đổi port liên tục bất khả thi."
  ],
  "c-562": [
    "✅ Hiểu nhanh: QUIC tách flow control 2 cấp: MAX_STREAM_DATA cho từng stream và MAX_DATA cho cả kết nối, cộng thêm MAX_STREAMS giới hạn số stream mở.",
    "❌ Mấy câu kia sai vì: Dùng 1 cửa sổ như TCP dễ nghẽn chéo, chạy trên UDP nhưng QUIC vẫn tự làm flow control, và khóa mỗi số stream chưa chống tràn byte."
  ],
  "c-563": [
    "✅ Hiểu nhanh: Lộ private key chỉ làm bung các phiên dùng RSA tĩnh; phiên ECDHE vẫn an toàn vì khóa tạm tạo riêng từng phiên đã bị xóa sau handshake.",
    "❌ Mấy câu kia sai vì: TLS 1.2 không mặc định có hay mất PFS cho mọi phiên (tùy cách trao đổi khóa), còn AES-GCM chỉ là mã hóa đối xứng."
  ],
  "c-564": [
    "✅ Hiểu nhanh: Marshalling là gói tham số và kết quả thành luồng byte để gửi qua mạng trong RMI, giống đóng gói hàng trước khi ship.",
    "❌ Mấy câu kia sai vì: Compiling là biên dịch code, còn Binding và Registering là gắn tên đối tượng lên danh bạ RMIRegistry."
  ],
  "c-565": [
    "✅ Hiểu nhanh: BDP tận ~19 MB mà in-flight kẹt ở 1 MB tức là bị bóp bởi rwnd/buffer; tăng tcp_rmem/tcp_wmem và bật window scaling là thông ngay.",
    "❌ Mấy câu kia sai vì: Đổi Reno hay giảm cwnd càng chậm hơn, còn mở ICMP không nới được giới hạn buffer."
  ],
  "c-566": [
    "✅ Hiểu nhanh: Thuộc tính chuẩn java.rmi.server.codebase chỉ đường dẫn URL nơi JVM kia tải động các file .class còn thiếu khi chạy RMI.",
    "❌ Mấy câu kia sai vì: registry.port chỉ chỉnh cổng (mặc định 1099), hai tên kia không có thật (chính sách bảo mật là java.security.policy)."
  ],
  "c-567": [
    "✅ Hiểu nhanh: Asyncio chỉ chạy 1 core nên dễ đầy core đó dù CPU tổng thấp; cần đo loop lag để bắt chỗ blocking/CPU nặng và mở thêm process worker.",
    "❌ Mấy câu kia sai vì: Coroutine không chứa nhiều thread bên trong để mà tăng số lượng được."
  ],
  "c-568": [
    "✅ Hiểu nhanh: Bộ ba trụ cột của WS-Security là UsernameToken để xác thực, XML Digital Signature bảo toàn nội dung và XML Encryption để mã hóa.",
    "❌ Mấy câu kia sai vì: UDDI chỉ là danh bạ tra cứu Web Service, không mã hóa và không thuộc WS-Security."
  ],
  "c-569": [
    "✅ Hiểu nhanh: Object nhỏ cấp phát qua TLAB và dọn bằng Young GC cực nhanh, tự viết pool chỉ thêm nặng lock, dễ sót state cũ và kéo rác sang Old Gen.",
    "❌ Mấy câu kia sai vì: Direct buffer lớn, kết nối DB/TCP hay tài nguyên nặng dùng chung lâu mới thật sự đáng tạo pool."
  ],
  "c-570": [
    "✅ Hiểu nhanh: Trong Kademlia, node sống càng lâu càng ổn định, giữ nó lại giúp bảng định tuyến bớt xáo trộn và ngăn kẻ xấu nhồi node giả chiếm k-bucket.",
    "❌ Mấy câu kia sai vì: Node cũ không hẳn mạng khỏe hay ID gần hơn, và bucket đầy vẫn phải ping kiểm tra bình thường."
  ],
  "c-571": [
    "✅ Hiểu nhanh: Connection pool giữ sẵn các kết nối mở để xài đi xài lại, đỡ tốn công bắt tay TCP/TLS và xác thực DB cho mỗi request.",
    "❌ Mấy câu kia sai vì: Mã hóa là việc của TLS, tối ưu SQL do DB làm, còn pool giúp chặn bớt chứ không tăng giới hạn kết nối của DB."
  ],
  "c-572": [
    "✅ Hiểu nhanh: IP hash băm địa chỉ IP của client để khách từ cùng một IP luôn đi về đúng một backend quen, giữ được session và cache cục bộ.",
    "❌ Mấy câu kia sai vì: Nó không chia tải đều tuyệt đối (dễ lệch nếu chung NAT), không đo độ trễ và không dùng để mã hóa IP."
  ],
  "c-573": [
    "✅ Hiểu nhanh: Đặt maxLifetime ngắn hơn wait_timeout của DB/firewall vài chục giây đến vài phút để pool chủ động thay kết nối mới trước khi bị cắt ngầm.",
    "❌ Mấy câu kia sai vì: Đặt dài hơn, bằng đúng hoặc bằng 0 đều dễ khiến ứng dụng bốc trúng kết nối đã bị hạ tầng đóng lén."
  ],
  "c-574": [
    "✅ Hiểu nhanh: Client gọi qua stub (đại diện) để đóng gói gửi đi; đầu server/skeleton giải mã, chạy hàm thật rồi đóng kết quả trả ngược về.",
    "❌ Mấy câu kia sai vì: Registry chỉ để tra cứu lúc đầu, client không gọi thẳng skeleton qua UDP và cũng không tự tải code server về biên dịch."
  ],
  "c-575": [
    "✅ Hiểu nhanh: Code async Python hiện đại dùng async/await với TaskGroup để gom lỗi, thư viện async-native tránh chặn loop, còn Twisted/Tornado đều khớp với asyncio.",
    "❌ Mấy câu kia sai vì: Callback lồng nhau là kiểu cũ dễ rối (callback hell), giờ không ai khuyến khích viết mới nữa."
  ],
  "c-576": [
    "✅ Hiểu nhanh: SSLSocket mặc định không check tên miền trên chứng chỉ; phải gọi setEndpointIdentificationAlgorithm(\"HTTPS\") trước handshake để chống giả mạo MITM.",
    "❌ Mấy câu kia sai vì: Không tự check mặc định, setNeedClientAuth là bắt client nộp chứng chỉ (mTLS), còn nạp keystore không bật đối chiếu tên miền."
  ],
  "c-577": [
    "✅ Hiểu nhanh: Dùng hash(sessionId) để gom mọi tin nhắn cùng phiên vào đúng một hàng đợi/worker cố định, vừa giữ đúng thứ tự vừa chạy song song nhiều phiên khác.",
    "❌ Mấy câu kia sai vì: Hàng đợi chung hay gắn timestamp không giữ được thứ tự khi nhiều worker chạy lệch tốc độ, còn 1 consumer thì quá chậm."
  ],
  "c-578": [
    "✅ Hiểu nhanh: Lấy RTT = 150 ms nhân số lượt: TCP+TLS 1.3 mất 3 RTT (TCP + TLS + HTTP = 450 ms), QUIC mới mất 2 RTT (300 ms), QUIC 0-RTT gửi luôn nên chỉ 1 RTT (150 ms).",
    "❌ Mấy câu kia sai vì: 0-RTT vẫn tốn 1 RTT gửi request và chờ byte đầu tiên về (không thể 0 ms), còn 4 RTT là của TCP + TLS 1.2."
  ],
  "c-579": [
    "✅ Hiểu nhanh: Gọi pause() để tạm ngừng kéo data khi kẹt, nhưng vẫn phải gọi poll() giữ nhịp tim với broker; xong việc thì resume().",
    "❌ Mấy câu kia sai vì: Ngắt kết nối gây rebalance, xóa offset mất dấu đọc, còn consumer không ra lệnh ép producer dừng được."
  ],
  "c-580": [
    "✅ Hiểu nhanh: DKIM dùng private key của server gửi ký vào header/body thư; bên nhận tra public key tại bản ghi DNS (selector._domainkey.domain) để kiểm tra.",
    "❌ Mấy câu kia sai vì: DKIM không gửi ngược thư xác nhận, không mã hóa toàn thư như TLS và cũng không phải danh sách đen IP (DNSBL)."
  ],
  "c-581": [
    "✅ Hiểu nhanh: Trình duyệt biết server hỗ trợ HTTP/3 nhờ header Alt-Svc trong phản hồi HTTP/1.1 hoặc HTTP/2, hay đọc trước từ bản ghi DNS HTTPS (SVCB).",
    "❌ Mấy câu kia sai vì: HTTP/3 chạy trên UDP 443 chứ không thử TCP port 3, chứng chỉ TLS không báo HTTP/3 và không dùng ICMP Echo."
  ],
  "c-582": [
    "✅ Hiểu nhanh: Virtual thread per task nhẹ tênh nên cân ngon 10.000 kết nối chờ I/O 50 ms mà code vẫn tuần tự dễ đọc; khi chờ I/O, JVM nhường OS thread cho task khác.",
    "❌ Mấy câu kia sai vì: Pool 200 thread bị nghẽn trần 4.000 req/s, còn 10.000 platform thread thì ngốn RAM và context-switch nặng."
  ],
  "c-583": [
    "✅ Hiểu nhanh: ALPN giúp client và server chốt luôn giao thức ứng dụng (như h2 hay http/1.1) ngay lúc bắt tay TLS trên cổng 443, đỡ tốn thêm 1 lượt hỏi nhau.",
    "❌ Mấy câu kia sai vì: Chọn đường cong là supported_groups, check thu hồi chứng chỉ là OCSP/CRL, còn ALPN không xác thực mật khẩu."
  ],
  "c-584": [
    "✅ Hiểu nhanh: AUTH PLAIN ghép dạng \\0username\\0password rồi mã hóa Base64 gửi đi; vì Base64 dịch ngược được ngay nên bắt buộc phải chạy bên trong TLS.",
    "❌ Mấy câu kia sai vì: Dùng hash là CRAM-MD5/SCRAM, gửi chứng chỉ là EXTERNAL, và AUTH PLAIN không mã hóa bằng public key."
  ],
  "c-585": [
    "✅ Hiểu nhanh: Slab chia slot đều theo size class nên xài lại gọn, giảm phân mảnh ngoài; nhưng xin ít vẫn cấp cả slot nên còn phân mảnh trong.",
    "❌ Mấy câu kia sai vì: Slab có nhiều size class chứ không phải một cỡ, và do làm tròn lên cỡ slot nên không hết phân mảnh trong được."
  ],
  "c-586": [
    "✅ Hiểu nhanh: Trong WSDL, thẻ types là nơi khai báo các kiểu dữ liệu (thường viết bằng XML Schema/XSD) dùng chung cho thông điệp.",
    "❌ Mấy câu kia sai vì: message ghép khung thông điệp, portType liệt kê tên hàm, còn binding chốt giao thức truyền tải (như SOAP/HTTP)."
  ],
  "c-587": [
    "✅ Hiểu nhanh: Trong Java NIO, dùng FileChannel.map(mode, position, size) để ánh xạ thẳng một vùng file vào RAM thành MappedByteBuffer giúp đọc ghi siêu nhanh.",
    "❌ Mấy câu kia sai vì: Ba cách viết còn lại (ByteBuffer.map, asMapped, MappedFile) đều là hàm/lớp bịa, không có trong Java chuẩn."
  ],
  "c-588": [
    "✅ Hiểu nhanh: Tạo SOCK_RAW cho phép tự nặn gói IP/ICMP từ đầu, dễ bị lạm dụng giả mạo gói tin nên Linux bắt tiến trình phải có quyền CAP_NET_RAW.",
    "❌ Mấy câu kia sai vì: CAP_NET_ADMIN để chỉnh mạng/firewall, CAP_NET_BIND_SERVICE chỉ để mở port < 1024, còn CAP_SYS_RAWIO cho phần cứng."
  ],
  "c-589": [
    "✅ Hiểu nhanh: Ngưỡng fall/rise bắt lỗi hoặc sống đủ số lần liên tiếp mới đổi trạng thái, tránh tình trạng backend chập chờn nhấp nháy (flapping) chỉ vì rớt 1 gói.",
    "❌ Mấy câu kia sai vì: Chờ nhiều lần thực ra làm chậm chuyển trạng thái nhẹ, không chỉnh trọng số và không giảm số lần mở kết nối check."
  ],
  "c-590": [
    "✅ Hiểu nhanh: Load balancer L7 hiểu giao thức ứng dụng (HTTP/gRPC) nên soi được URL path, header hay cookie để chia tải thông minh, điều L4 mù tịt.",
    "❌ Mấy câu kia sai vì: L7 vẫn cần IP backend, tốn công đọc gói nên trễ hơn L4 một chút và không cắt bớt được RTT bắt tay TCP."
  ],
  "c-591": [
    "✅ Hiểu nhanh: Chỉ bên nhận cần join nhóm multicast để báo card mạng và router mở luồng nhận; bên gửi cứ gọi sendto() thẳng tới IP nhóm là xong.",
    "❌ Mấy câu kia sai vì: Kernel không chặn sendto(), không tự join giùm và router vẫn chuyển gói từ sender bình thường."
  ],
  "c-592": [
    "✅ Hiểu nhanh: Driver JDBC4 đã có sẵn Connection.isValid() tối ưu riêng cho từng DB nên HikariCP khuyên bỏ trống connectionTestQuery cho nhanh và nhẹ.",
    "❌ Mấy câu kia sai vì: Câu SELECT 1 chỉ dùng cho driver đời cũ chưa có JDBC4, còn chạy query nghiệp vụ hay query nặng thì quá phí."
  ],
  "c-593": [
    "✅ Hiểu nhanh: Client cho nhân vật chạy ngay khi bấm (prediction) để đỡ delay; khi nhận state chuẩn từ server mới chỉnh lại nếu lệch (reconciliation).",
    "❌ Mấy câu kia sai vì: Server không đoán phím, chờ server mới hiện thì lag, còn tin state từ client gửi lên thì dễ bị hack."
  ],
  "c-594": [
    "✅ Hiểu nhanh: Lệnh IMAP IDLE giữ kết nối mở để server đẩy báo ngay khi có thư mới về, đỡ phải hỏi thăm dò (polling) liên tục vừa chậm vừa tốn băng thông.",
    "❌ Mấy câu kia sai vì: Gửi thư là việc của SMTP, còn IDLE không nén thư và không tự xóa thư đã đọc."
  ],
  "c-595": [
    "✅ Hiểu nhanh: Trong WS-Security, XML Signature ký số nội dung XML để bên nhận phát hiện ngay nếu thông điệp bị sửa trộm giữa đường (toàn vẹn).",
    "❌ Mấy câu kia sai vì: XML Encryption để giấu kín (bảo mật), Basic Auth là xác thực HTTP, còn Header rỗng chẳng bảo vệ gì."
  ],
  "c-596": [
    "✅ Hiểu nhanh: keepaliveTime định kỳ ping nhẹ các kết nối đang rảnh để NAT/firewall không cắt lén và sớm dọn kết nối chết.",
    "❌ Mấy câu kia sai vì: Nó chỉ check kết nối rảnh (không kéo dài transaction hay maxLifetime), và do pool hỏi chứ không phải DB tự báo."
  ],
  "c-597": [
    "✅ Hiểu nhanh: Pipe chỉ trả EOF (read() = 0) khi mọi đầu ghi đều đóng; sau fork() cả cha lẫn con đều giữ đầu ghi nên cả hai phải close() đầu không dùng thì con mới thoát.",
    "❌ Mấy câu kia sai vì: Tăng cỡ buffer bằng F_SETPIPE_SZ chỉ chứa thêm chữ chứ không đóng đầu ghi để tạo EOF được."
  ],
  "c-598": [
    "✅ Hiểu nhanh: Client đoán nhầm key_share (gửi X25519 nhưng server chỉ có P-256), nếu client cũng hỗ trợ P-256 thì server gửi HelloRetryRequest bảo gửi lại cho khớp.",
    "❌ Mấy câu kia sai vì: Server không dùng được X25519, không tự tụt xuống TLS 1.2 và TLS 1.3 đã bỏ hẳn trao đổi khóa RSA tĩnh."
  ],
  "c-599": [
    "✅ Hiểu nhanh: Vì gói FIN và ACK đều có thể rớt, sender phải gửi lại FIN khi timeout, còn receiver giữ trạng thái chờ thêm một lúc để sẵn sàng ACK lại nếu nhận FIN trùng.",
    "❌ Mấy câu kia sai vì: Đóng vội hay tự hẹn giờ ngắt dễ làm hai bên lệch pha, bên kia tưởng vẫn còn phiên."
  ],
  "c-600": [
    "✅ Hiểu nhanh: Từ 1→16 nhân đôi là slow start (ssthresh = 16), từ 17→20 tăng +1 là tránh nghẽn; tại 20 tụt một nửa xuống 10 rồi tăng tiếp chứng tỏ dính 3 duplicate ACK.",
    "❌ Mấy câu kia sai vì: ssthresh là 16 chứ không phải 8, mốc 16 không mất gói, và nếu timeout thì cwnd tụt về 1 chứ không phải 10."
  ],
  "c-601": [
    "✅ Hiểu nhanh: Khi client gọi lookup() một cái tên chưa được đăng ký (bind) trên RMI Registry, hệ thống sẽ ném ra ngoại lệ NotBoundException.",
    "❌ Mấy câu kia sai vì: ClassNotFound do thiếu file class, AccessException là lỗi phân quyền, còn UnmarshalException là lỗi giải mã dữ liệu."
  ],
  "c-602": [
    "✅ Hiểu nhanh: Stub nằm ngay phía client làm \"người đại diện\" cho object từ xa: nhận lời gọi hàm, đóng gói gửi qua mạng và trả kết quả về như gọi hàm cục bộ.",
    "❌ Mấy câu kia sai vì: Skeleton nằm ở phía server để hứng lời gọi, còn Proxy Registry và Remote Loader không phải tên chuẩn trong RMI."
  ],
  "c-603": [
    "✅ Hiểu nhanh: Đặt RTO nhỏ hơn RTT làm hết giờ khi ACK còn đang bay về, khiến sender gửi lại oan (retransmit giả) gây tốn băng thông và receiver nhận đầy gói trùng.",
    "❌ Mấy câu kia sai vì: Nó gây hại chứ không giảm trễ vô hại, còn phục hồi chậm khi mất gói thật là bệnh của RTO đặt quá lớn."
  ],
  "c-604": [
    "✅ Hiểu nhanh: Thay vì vứt bỏ gói khi hàng đợi sắp đầy, router bật cờ CE vào IP header (ECN) để báo khéo cho bên nhận nháy ECE về bên gửi tự giảm tốc sớm.",
    "❌ Mấy câu kia sai vì: Router không tăng TTL, ICMP Source Quench đã bị khai tử, còn rwnd là giới hạn bộ đệm bên nhận chứ không phải ECN."
  ],
  "c-605": [
    "✅ Hiểu nhanh: Vì DHT chạy UDP rất dễ giả mạo IP nguồn, node phải gọi get_peers lấy token ngắn hạn trước rồi mới dùng token đó gọi announce_peer để chứng minh đúng IP thật.",
    "❌ Mấy câu kia sai vì: Token không dùng để tự đăng lại định kỳ, không mã hóa danh sách peer và không tham gia tính khoảng cách XOR."
  ],
  "c-606": [
    "✅ Hiểu nhanh: Trong pipeline nhiều chặng, ai đẩy dữ liệu vào hàng đợi đều là producer của chặng đó: cả thread đọc socket và worker parse sau khi xử lý xong.",
    "❌ Mấy câu kia sai vì: Hàng đợi chỉ chứa chứ không tự đẻ dữ liệu, còn thread ghi DB nằm cuối chuỗi nên là consumer cuối cùng."
  ],
  "c-607": [
    "✅ Hiểu nhanh: Traceroute cũ hay đổi port/checksum mỗi gói nên bị load balancer chia qua nhiều nhánh tạo ra đường nối ảo; Paris traceroute giữ cố định flow để đi đúng 1 đường.",
    "❌ Mấy câu kia sai vì: Traceroute cũ vẫn chạy IPv6, vẫn đo được RTT bình thường và Paris traceroute cũng không dùng Record Route."
  ],
  "c-608": [
    "✅ Hiểu nhanh: RMI Activation Framework chỉ khởi tạo remote object khi thực sự có khách gọi tới (lazy activation), đỡ tốn RAM nuôi sẵn hàng loạt object ít dùng.",
    "❌ Mấy câu kia sai vì: Nó không hỗ trợ đa ngôn ngữ ngoài Java, vẫn cần Remote interface và không làm mạng chạy nhanh gấp đôi."
  ]
};

window.DECKS = [
  {
    "id": "chuan",
    "title": "Bộ Chuẩn",
    "subtitle": "204 câu · Chia theo chủ đề",
    "description": "Toàn bộ câu hỏi Ngày 1–18, 10 câu giữa Ngày 1–2 và 14 câu cập nhật mới (giữ nguyên câu trùng, chia theo chuyên đề).",
    "icon": "▤",
    "tone": "green",
    "hasTopics": true,
    "questionIds": [
      "chuan-001",
      "chuan-002",
      "chuan-003",
      "chuan-004",
      "chuan-005",
      "chuan-006",
      "chuan-007",
      "chuan-008",
      "chuan-009",
      "chuan-010",
      "chuan-011",
      "chuan-012",
      "chuan-013",
      "chuan-014",
      "chuan-015",
      "chuan-016",
      "chuan-017",
      "chuan-018",
      "chuan-019",
      "chuan-020",
      "chuan-021",
      "chuan-022",
      "chuan-023",
      "chuan-024",
      "chuan-025",
      "chuan-026",
      "chuan-027",
      "chuan-028",
      "chuan-029",
      "chuan-030",
      "chuan-031",
      "chuan-032",
      "chuan-033",
      "chuan-034",
      "chuan-035",
      "chuan-036",
      "chuan-037",
      "chuan-038",
      "chuan-039",
      "chuan-040",
      "chuan-041",
      "chuan-042",
      "chuan-043",
      "chuan-044",
      "chuan-045",
      "chuan-046",
      "chuan-047",
      "chuan-048",
      "chuan-049",
      "chuan-050",
      "chuan-051",
      "chuan-052",
      "chuan-053",
      "chuan-054",
      "chuan-055",
      "chuan-056",
      "chuan-057",
      "chuan-058",
      "chuan-059",
      "chuan-060",
      "chuan-061",
      "chuan-062",
      "chuan-063",
      "chuan-064",
      "chuan-065",
      "chuan-066",
      "chuan-067",
      "chuan-068",
      "chuan-069",
      "chuan-070",
      "chuan-071",
      "chuan-072",
      "chuan-073",
      "chuan-074",
      "chuan-075",
      "chuan-076",
      "chuan-077",
      "chuan-078",
      "chuan-079",
      "chuan-080",
      "chuan-081",
      "chuan-082",
      "chuan-083",
      "chuan-084",
      "chuan-085",
      "chuan-086",
      "chuan-087",
      "chuan-088",
      "chuan-089",
      "chuan-090",
      "chuan-091",
      "chuan-092",
      "chuan-093",
      "chuan-094",
      "chuan-095",
      "chuan-096",
      "chuan-097",
      "chuan-098",
      "chuan-099",
      "chuan-100",
      "chuan-101",
      "chuan-102",
      "chuan-103",
      "chuan-104",
      "chuan-105",
      "chuan-106",
      "chuan-107",
      "chuan-108",
      "chuan-109",
      "chuan-110",
      "chuan-111",
      "chuan-112",
      "chuan-113",
      "chuan-114",
      "chuan-115",
      "chuan-116",
      "chuan-117",
      "chuan-118",
      "chuan-119",
      "chuan-120",
      "chuan-121",
      "chuan-122",
      "chuan-123",
      "chuan-124",
      "chuan-125",
      "chuan-126",
      "chuan-127",
      "chuan-128",
      "chuan-129",
      "chuan-130",
      "chuan-131",
      "chuan-132",
      "chuan-133",
      "chuan-134",
      "chuan-135",
      "chuan-136",
      "chuan-137",
      "chuan-138",
      "chuan-139",
      "chuan-140",
      "chuan-141",
      "chuan-142",
      "chuan-143",
      "chuan-144",
      "chuan-145",
      "chuan-146",
      "chuan-147",
      "chuan-148",
      "chuan-149",
      "chuan-150",
      "chuan-151",
      "chuan-152",
      "chuan-153",
      "chuan-154",
      "chuan-155",
      "chuan-156",
      "chuan-157",
      "chuan-158",
      "chuan-159",
      "chuan-160",
      "chuan-161",
      "chuan-162",
      "chuan-163",
      "chuan-164",
      "chuan-165",
      "chuan-166",
      "chuan-167",
      "chuan-168",
      "chuan-169",
      "chuan-170",
      "chuan-171",
      "chuan-172",
      "chuan-173",
      "chuan-174",
      "chuan-175",
      "chuan-176",
      "chuan-177",
      "chuan-178",
      "chuan-179",
      "chuan-180",
      "chuan-181",
      "chuan-182",
      "chuan-183",
      "chuan-184",
      "chuan-185",
      "chuan-186",
      "chuan-187",
      "chuan-188",
      "chuan-189",
      "chuan-190",
      "chuan-191",
      "chuan-192",
      "chuan-193",
      "chuan-194",
      "chuan-195",
      "chuan-196",
      "chuan-197",
      "chuan-198",
      "chuan-199",
      "chuan-200",
      "chuan-201",
      "chuan-202",
      "chuan-203",
      "chuan-204"
    ]
  },
  {
    "id": "bo-sung",
    "title": "Bộ Bổ sung",
    "subtitle": "538 câu · Chia theo chủ đề",
    "description": "486 câu Bổ sung, 40 câu mở rộng và 12 câu bổ sung từ Ngân hàng LTM đầy đủ (giữ nguyên câu trùng, chia theo chuyên đề).",
    "icon": "✦",
    "tone": "sand",
    "hasTopics": true,
    "questionIds": [
      "bs-001",
      "bs-002",
      "bs-003",
      "bs-004",
      "bs-005",
      "bs-006",
      "bs-007",
      "bs-008",
      "bs-009",
      "bs-010",
      "bs-011",
      "bs-012",
      "bs-013",
      "bs-014",
      "bs-015",
      "bs-016",
      "bs-017",
      "bs-018",
      "bs-019",
      "bs-020",
      "bs-021",
      "bs-022",
      "bs-023",
      "bs-024",
      "bs-025",
      "bs-026",
      "bs-027",
      "bs-028",
      "bs-029",
      "bs-030",
      "bs-031",
      "bs-032",
      "bs-033",
      "bs-034",
      "bs-035",
      "bs-036",
      "bs-037",
      "bs-038",
      "bs-039",
      "bs-040",
      "bs-041",
      "bs-042",
      "bs-043",
      "bs-044",
      "bs-045",
      "bs-046",
      "bs-047",
      "bs-048",
      "bs-049",
      "bs-050",
      "bs-051",
      "bs-052",
      "bs-053",
      "bs-054",
      "bs-055",
      "bs-056",
      "bs-057",
      "bs-058",
      "bs-059",
      "bs-060",
      "bs-061",
      "bs-062",
      "bs-063",
      "bs-064",
      "bs-065",
      "bs-066",
      "bs-067",
      "bs-068",
      "bs-069",
      "bs-070",
      "bs-071",
      "bs-072",
      "bs-073",
      "bs-074",
      "bs-075",
      "bs-076",
      "bs-077",
      "bs-078",
      "bs-079",
      "bs-080",
      "bs-081",
      "bs-082",
      "bs-083",
      "bs-084",
      "bs-085",
      "bs-086",
      "bs-087",
      "bs-088",
      "bs-089",
      "bs-090",
      "bs-091",
      "bs-092",
      "bs-093",
      "bs-094",
      "bs-095",
      "bs-096",
      "bs-097",
      "bs-098",
      "bs-099",
      "bs-100",
      "bs-101",
      "bs-102",
      "bs-103",
      "bs-104",
      "bs-105",
      "bs-106",
      "bs-107",
      "bs-108",
      "bs-109",
      "bs-110",
      "bs-111",
      "bs-112",
      "bs-113",
      "bs-114",
      "bs-115",
      "bs-116",
      "bs-117",
      "bs-118",
      "bs-119",
      "bs-120",
      "bs-121",
      "bs-122",
      "bs-123",
      "bs-124",
      "bs-125",
      "bs-126",
      "bs-127",
      "bs-128",
      "bs-129",
      "bs-130",
      "bs-131",
      "bs-132",
      "bs-133",
      "bs-134",
      "bs-135",
      "bs-136",
      "bs-137",
      "bs-138",
      "bs-139",
      "bs-140",
      "bs-141",
      "bs-142",
      "bs-143",
      "bs-144",
      "bs-145",
      "bs-146",
      "bs-147",
      "bs-148",
      "bs-149",
      "bs-150",
      "bs-151",
      "bs-152",
      "bs-153",
      "bs-154",
      "bs-155",
      "bs-156",
      "bs-157",
      "bs-158",
      "bs-159",
      "bs-160",
      "bs-161",
      "bs-162",
      "bs-163",
      "bs-164",
      "bs-165",
      "bs-166",
      "bs-167",
      "bs-168",
      "bs-169",
      "bs-170",
      "bs-171",
      "bs-172",
      "bs-173",
      "bs-174",
      "bs-175",
      "bs-176",
      "bs-177",
      "bs-178",
      "bs-179",
      "bs-180",
      "bs-181",
      "bs-182",
      "bs-183",
      "bs-184",
      "bs-185",
      "bs-186",
      "bs-187",
      "bs-188",
      "bs-189",
      "bs-190",
      "bs-191",
      "bs-192",
      "bs-193",
      "bs-194",
      "bs-195",
      "bs-196",
      "bs-197",
      "bs-198",
      "bs-199",
      "bs-200",
      "bs-201",
      "bs-202",
      "bs-203",
      "bs-204",
      "bs-205",
      "bs-206",
      "bs-207",
      "bs-208",
      "bs-209",
      "bs-210",
      "bs-211",
      "bs-212",
      "bs-213",
      "bs-214",
      "bs-215",
      "bs-216",
      "bs-217",
      "bs-218",
      "bs-219",
      "bs-220",
      "bs-221",
      "bs-222",
      "bs-223",
      "bs-224",
      "bs-225",
      "bs-226",
      "bs-227",
      "bs-228",
      "bs-229",
      "bs-230",
      "bs-231",
      "bs-232",
      "bs-233",
      "bs-234",
      "bs-235",
      "bs-236",
      "bs-237",
      "bs-238",
      "bs-239",
      "bs-240",
      "bs-241",
      "bs-242",
      "bs-243",
      "bs-244",
      "bs-245",
      "bs-246",
      "bs-247",
      "bs-248",
      "bs-249",
      "bs-250",
      "bs-251",
      "bs-252",
      "bs-253",
      "bs-254",
      "bs-255",
      "bs-256",
      "bs-257",
      "bs-258",
      "bs-259",
      "bs-260",
      "bs-261",
      "bs-262",
      "bs-263",
      "bs-264",
      "bs-265",
      "bs-266",
      "bs-267",
      "bs-268",
      "bs-269",
      "bs-270",
      "bs-271",
      "bs-272",
      "bs-273",
      "bs-274",
      "bs-275",
      "bs-276",
      "bs-277",
      "bs-278",
      "bs-279",
      "bs-280",
      "bs-281",
      "bs-282",
      "bs-283",
      "bs-284",
      "bs-285",
      "bs-286",
      "bs-287",
      "bs-288",
      "bs-289",
      "bs-290",
      "bs-291",
      "bs-292",
      "bs-293",
      "bs-294",
      "bs-295",
      "bs-296",
      "bs-297",
      "bs-298",
      "bs-299",
      "bs-300",
      "bs-301",
      "bs-302",
      "bs-303",
      "bs-304",
      "bs-305",
      "bs-306",
      "bs-307",
      "bs-308",
      "bs-309",
      "bs-310",
      "bs-311",
      "bs-312",
      "bs-313",
      "bs-314",
      "bs-315",
      "bs-316",
      "bs-317",
      "bs-318",
      "bs-319",
      "bs-320",
      "bs-321",
      "bs-322",
      "bs-323",
      "bs-324",
      "bs-325",
      "bs-326",
      "bs-327",
      "bs-328",
      "bs-329",
      "bs-330",
      "bs-331",
      "bs-332",
      "bs-333",
      "bs-334",
      "bs-335",
      "bs-336",
      "bs-337",
      "bs-338",
      "bs-339",
      "bs-340",
      "bs-341",
      "bs-342",
      "bs-343",
      "bs-344",
      "bs-345",
      "bs-346",
      "bs-347",
      "bs-348",
      "bs-349",
      "bs-350",
      "bs-351",
      "bs-352",
      "bs-353",
      "bs-354",
      "bs-355",
      "bs-356",
      "bs-357",
      "bs-358",
      "bs-359",
      "bs-360",
      "bs-361",
      "bs-362",
      "bs-363",
      "bs-364",
      "bs-365",
      "bs-366",
      "bs-367",
      "bs-368",
      "bs-369",
      "bs-370",
      "bs-371",
      "bs-372",
      "bs-373",
      "bs-374",
      "bs-375",
      "bs-376",
      "bs-377",
      "bs-378",
      "bs-379",
      "bs-380",
      "bs-381",
      "bs-382",
      "bs-383",
      "bs-384",
      "bs-385",
      "bs-386",
      "bs-387",
      "bs-388",
      "bs-389",
      "bs-390",
      "bs-391",
      "bs-392",
      "bs-393",
      "bs-394",
      "bs-395",
      "bs-396",
      "bs-397",
      "bs-398",
      "bs-399",
      "bs-400",
      "bs-401",
      "bs-402",
      "bs-403",
      "bs-404",
      "bs-405",
      "bs-406",
      "bs-407",
      "bs-408",
      "bs-409",
      "bs-410",
      "bs-411",
      "bs-412",
      "bs-413",
      "bs-414",
      "bs-415",
      "bs-416",
      "bs-417",
      "bs-418",
      "bs-419",
      "bs-420",
      "bs-421",
      "bs-422",
      "bs-423",
      "bs-424",
      "bs-425",
      "bs-426",
      "bs-427",
      "bs-428",
      "bs-429",
      "bs-430",
      "bs-431",
      "bs-432",
      "bs-433",
      "bs-434",
      "bs-435",
      "bs-436",
      "bs-437",
      "bs-438",
      "bs-439",
      "bs-440",
      "bs-441",
      "bs-442",
      "bs-443",
      "bs-444",
      "bs-445",
      "bs-446",
      "bs-447",
      "bs-448",
      "bs-449",
      "bs-450",
      "bs-451",
      "bs-452",
      "bs-453",
      "bs-454",
      "bs-455",
      "bs-456",
      "bs-457",
      "bs-458",
      "bs-459",
      "bs-460",
      "bs-461",
      "bs-462",
      "bs-463",
      "bs-464",
      "bs-465",
      "bs-466",
      "bs-467",
      "bs-468",
      "bs-469",
      "bs-470",
      "bs-471",
      "bs-472",
      "bs-473",
      "bs-474",
      "bs-475",
      "bs-476",
      "bs-477",
      "bs-478",
      "bs-479",
      "bs-480",
      "bs-481",
      "bs-482",
      "bs-483",
      "bs-484",
      "bs-485",
      "bs-486",
      "bs-487",
      "bs-488",
      "bs-489",
      "bs-490",
      "bs-491",
      "bs-492",
      "bs-493",
      "bs-494",
      "bs-495",
      "bs-496",
      "bs-497",
      "bs-498",
      "bs-499",
      "bs-500",
      "bs-501",
      "bs-502",
      "bs-503",
      "bs-504",
      "bs-505",
      "bs-506",
      "bs-507",
      "bs-508",
      "bs-509",
      "bs-510",
      "bs-511",
      "bs-512",
      "bs-513",
      "bs-514",
      "bs-515",
      "bs-516",
      "bs-517",
      "bs-518",
      "bs-519",
      "bs-520",
      "bs-521",
      "bs-522",
      "bs-523",
      "bs-524",
      "bs-525",
      "bs-526",
      "bs-527",
      "bs-528",
      "bs-529",
      "bs-530",
      "bs-531",
      "bs-532",
      "bs-533",
      "bs-534",
      "bs-535",
      "bs-536",
      "bs-537",
      "bs-538"
    ]
  },
  {
    "id": "tong-hop",
    "title": "Bộ Tổng hợp",
    "subtitle": "608 câu · Đã lọc trùng",
    "description": "Gộp toàn bộ 742 câu và lọc sạch câu trùng, ưu tiên bản có đáp án đầy đủ nhất để luyện liền mạch.",
    "icon": "◈",
    "tone": "blue",
    "hasTopics": false,
    "questionIds": [
      "bs-001",
      "bs-002",
      "bs-003",
      "bs-004",
      "bs-005",
      "bs-006",
      "bs-007",
      "bs-008",
      "bs-009",
      "bs-010",
      "bs-011",
      "bs-012",
      "bs-013",
      "bs-014",
      "bs-015",
      "bs-016",
      "bs-017",
      "bs-018",
      "bs-019",
      "bs-020",
      "bs-021",
      "bs-022",
      "bs-023",
      "bs-024",
      "bs-025",
      "bs-026",
      "bs-027",
      "bs-028",
      "bs-029",
      "bs-030",
      "bs-031",
      "bs-032",
      "bs-033",
      "bs-034",
      "bs-035",
      "bs-036",
      "bs-037",
      "bs-038",
      "bs-039",
      "bs-040",
      "bs-041",
      "bs-042",
      "bs-043",
      "bs-044",
      "bs-045",
      "bs-046",
      "bs-047",
      "bs-048",
      "bs-049",
      "bs-050",
      "bs-051",
      "bs-052",
      "bs-053",
      "bs-054",
      "bs-055",
      "bs-056",
      "bs-057",
      "bs-058",
      "bs-059",
      "bs-060",
      "bs-061",
      "bs-062",
      "bs-063",
      "bs-064",
      "bs-065",
      "bs-066",
      "bs-067",
      "bs-068",
      "bs-069",
      "bs-070",
      "bs-071",
      "bs-072",
      "bs-073",
      "bs-074",
      "bs-075",
      "bs-076",
      "bs-077",
      "bs-078",
      "bs-079",
      "bs-080",
      "bs-081",
      "bs-082",
      "bs-083",
      "bs-084",
      "bs-085",
      "bs-086",
      "bs-087",
      "bs-088",
      "bs-089",
      "bs-090",
      "bs-091",
      "bs-092",
      "bs-093",
      "bs-094",
      "bs-095",
      "bs-096",
      "bs-097",
      "bs-098",
      "bs-099",
      "bs-100",
      "bs-101",
      "bs-102",
      "bs-103",
      "bs-104",
      "bs-105",
      "bs-106",
      "bs-107",
      "bs-108",
      "bs-109",
      "bs-110",
      "bs-111",
      "bs-112",
      "bs-113",
      "bs-114",
      "bs-115",
      "bs-116",
      "bs-117",
      "bs-118",
      "bs-119",
      "bs-120",
      "bs-121",
      "bs-122",
      "bs-123",
      "bs-124",
      "bs-125",
      "bs-126",
      "bs-127",
      "bs-128",
      "bs-129",
      "bs-130",
      "bs-131",
      "bs-132",
      "bs-133",
      "bs-134",
      "bs-135",
      "bs-136",
      "bs-137",
      "bs-138",
      "bs-139",
      "bs-140",
      "bs-141",
      "bs-142",
      "bs-143",
      "bs-144",
      "bs-145",
      "bs-146",
      "bs-147",
      "bs-148",
      "bs-149",
      "bs-150",
      "bs-151",
      "bs-152",
      "bs-153",
      "bs-154",
      "bs-155",
      "bs-156",
      "bs-157",
      "bs-158",
      "bs-159",
      "bs-160",
      "bs-161",
      "bs-162",
      "bs-163",
      "bs-164",
      "bs-165",
      "bs-166",
      "bs-167",
      "bs-168",
      "bs-169",
      "bs-170",
      "bs-171",
      "bs-172",
      "bs-173",
      "bs-174",
      "bs-175",
      "bs-176",
      "bs-177",
      "bs-178",
      "bs-179",
      "bs-180",
      "bs-181",
      "bs-182",
      "bs-183",
      "bs-184",
      "bs-185",
      "bs-186",
      "bs-187",
      "bs-188",
      "bs-189",
      "bs-190",
      "bs-191",
      "bs-192",
      "bs-193",
      "bs-194",
      "bs-195",
      "bs-196",
      "bs-197",
      "bs-198",
      "bs-199",
      "bs-200",
      "bs-201",
      "bs-202",
      "bs-203",
      "bs-204",
      "bs-205",
      "bs-206",
      "bs-207",
      "bs-208",
      "bs-209",
      "bs-210",
      "bs-211",
      "bs-212",
      "bs-213",
      "bs-214",
      "bs-215",
      "bs-216",
      "bs-217",
      "bs-218",
      "bs-219",
      "bs-220",
      "bs-221",
      "bs-222",
      "bs-223",
      "bs-224",
      "bs-225",
      "bs-226",
      "bs-227",
      "bs-228",
      "bs-229",
      "bs-230",
      "bs-231",
      "bs-232",
      "bs-233",
      "bs-234",
      "bs-235",
      "bs-236",
      "bs-237",
      "bs-238",
      "bs-239",
      "bs-240",
      "bs-241",
      "bs-242",
      "bs-243",
      "bs-244",
      "bs-245",
      "bs-246",
      "bs-247",
      "bs-248",
      "bs-249",
      "bs-250",
      "bs-251",
      "bs-252",
      "bs-253",
      "bs-254",
      "bs-255",
      "bs-256",
      "bs-257",
      "bs-258",
      "bs-259",
      "bs-260",
      "bs-261",
      "bs-262",
      "bs-263",
      "bs-264",
      "bs-265",
      "bs-266",
      "bs-267",
      "bs-268",
      "bs-269",
      "bs-270",
      "bs-271",
      "bs-272",
      "bs-273",
      "bs-274",
      "bs-275",
      "bs-276",
      "bs-277",
      "bs-278",
      "bs-279",
      "bs-280",
      "bs-281",
      "bs-282",
      "bs-283",
      "bs-284",
      "bs-285",
      "bs-286",
      "bs-287",
      "bs-288",
      "bs-289",
      "bs-290",
      "bs-291",
      "bs-292",
      "bs-293",
      "bs-294",
      "bs-295",
      "bs-296",
      "bs-297",
      "bs-298",
      "bs-299",
      "bs-300",
      "bs-301",
      "bs-302",
      "bs-303",
      "bs-304",
      "bs-305",
      "bs-306",
      "bs-307",
      "bs-308",
      "bs-309",
      "bs-310",
      "bs-311",
      "bs-312",
      "bs-313",
      "bs-314",
      "bs-315",
      "bs-316",
      "bs-317",
      "bs-318",
      "bs-319",
      "bs-320",
      "bs-321",
      "bs-322",
      "bs-323",
      "bs-324",
      "bs-325",
      "bs-326",
      "bs-327",
      "bs-328",
      "bs-329",
      "bs-330",
      "bs-331",
      "bs-332",
      "bs-333",
      "bs-334",
      "bs-335",
      "bs-336",
      "bs-337",
      "bs-338",
      "bs-339",
      "bs-340",
      "bs-341",
      "bs-342",
      "bs-343",
      "bs-344",
      "bs-345",
      "bs-346",
      "bs-347",
      "bs-348",
      "bs-349",
      "bs-350",
      "bs-351",
      "bs-352",
      "bs-353",
      "bs-354",
      "bs-355",
      "bs-356",
      "bs-357",
      "bs-358",
      "bs-359",
      "bs-360",
      "bs-361",
      "bs-362",
      "bs-363",
      "bs-364",
      "bs-365",
      "bs-366",
      "bs-367",
      "bs-368",
      "bs-369",
      "bs-370",
      "bs-371",
      "bs-372",
      "bs-373",
      "bs-374",
      "bs-375",
      "bs-376",
      "bs-377",
      "bs-378",
      "bs-379",
      "bs-380",
      "bs-381",
      "bs-382",
      "bs-383",
      "bs-384",
      "bs-385",
      "bs-386",
      "bs-387",
      "bs-388",
      "bs-389",
      "bs-390",
      "bs-391",
      "bs-392",
      "bs-393",
      "bs-394",
      "bs-395",
      "bs-396",
      "bs-397",
      "bs-398",
      "bs-399",
      "bs-400",
      "bs-401",
      "bs-402",
      "bs-403",
      "bs-404",
      "bs-405",
      "bs-406",
      "bs-407",
      "bs-408",
      "bs-409",
      "bs-410",
      "bs-411",
      "bs-412",
      "bs-413",
      "bs-414",
      "bs-415",
      "bs-416",
      "bs-417",
      "bs-418",
      "bs-419",
      "bs-420",
      "bs-421",
      "bs-422",
      "bs-423",
      "bs-424",
      "bs-425",
      "bs-426",
      "bs-427",
      "bs-428",
      "bs-429",
      "bs-430",
      "bs-431",
      "bs-432",
      "bs-433",
      "bs-434",
      "bs-435",
      "bs-436",
      "bs-437",
      "bs-438",
      "bs-439",
      "bs-440",
      "bs-441",
      "bs-442",
      "bs-443",
      "bs-444",
      "bs-445",
      "bs-446",
      "bs-447",
      "bs-448",
      "bs-449",
      "bs-450",
      "bs-451",
      "bs-452",
      "bs-453",
      "bs-454",
      "bs-455",
      "bs-456",
      "bs-457",
      "bs-458",
      "bs-459",
      "bs-460",
      "bs-461",
      "bs-462",
      "bs-463",
      "bs-464",
      "bs-465",
      "bs-466",
      "bs-467",
      "bs-468",
      "bs-469",
      "bs-470",
      "bs-471",
      "bs-472",
      "bs-473",
      "bs-474",
      "bs-475",
      "bs-476",
      "bs-477",
      "bs-478",
      "bs-479",
      "bs-480",
      "bs-481",
      "bs-482",
      "bs-483",
      "bs-484",
      "bs-485",
      "bs-486",
      "bs-487",
      "bs-488",
      "bs-489",
      "bs-490",
      "bs-493",
      "bs-494",
      "bs-495",
      "bs-496",
      "bs-497",
      "bs-499",
      "bs-500",
      "bs-501",
      "bs-505",
      "bs-506",
      "bs-507",
      "bs-508",
      "bs-511",
      "bs-512",
      "bs-514",
      "bs-516",
      "bs-517",
      "bs-518",
      "bs-520",
      "bs-522",
      "bs-523",
      "bs-524",
      "bs-526",
      "chuan-001",
      "chuan-005",
      "chuan-008",
      "chuan-023",
      "chuan-026",
      "chuan-037",
      "chuan-039",
      "chuan-040",
      "chuan-041",
      "chuan-042",
      "chuan-044",
      "chuan-045",
      "chuan-046",
      "chuan-048",
      "chuan-049",
      "chuan-050",
      "chuan-053",
      "chuan-054",
      "chuan-055",
      "chuan-056",
      "chuan-060",
      "chuan-061",
      "chuan-064",
      "chuan-068",
      "chuan-070",
      "chuan-071",
      "chuan-072",
      "chuan-073",
      "chuan-075",
      "chuan-077",
      "chuan-079",
      "chuan-080",
      "chuan-081",
      "chuan-082",
      "chuan-083",
      "chuan-085",
      "chuan-086",
      "chuan-087",
      "chuan-089",
      "chuan-090",
      "chuan-091",
      "chuan-094",
      "chuan-100",
      "chuan-108",
      "chuan-110",
      "chuan-111",
      "chuan-112",
      "chuan-113",
      "chuan-114",
      "chuan-115",
      "chuan-119",
      "chuan-123",
      "chuan-124",
      "chuan-125",
      "chuan-130",
      "chuan-131",
      "chuan-134",
      "chuan-135",
      "chuan-137",
      "chuan-144",
      "chuan-147",
      "chuan-150",
      "chuan-153",
      "chuan-154",
      "chuan-156",
      "chuan-158",
      "chuan-159",
      "chuan-162",
      "chuan-164",
      "chuan-173",
      "chuan-188",
      "bs-527",
      "bs-528",
      "bs-529",
      "bs-530",
      "bs-531",
      "bs-532",
      "bs-535",
      "bs-536",
      "bs-537",
      "bs-538",
      "chuan-191",
      "chuan-192",
      "chuan-193",
      "chuan-194",
      "chuan-195",
      "chuan-196",
      "chuan-197",
      "chuan-198",
      "chuan-199",
      "chuan-200",
      "chuan-201",
      "chuan-202",
      "chuan-203",
      "chuan-204"
    ]
  }
];

window.QUESTIONS = [
  {
    "id": "bs-001",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 1",
    "topic": "ipc-zerocopy",
    "canonId": "c-001",
    "prompt": "So sánh UDS và anonymous pipe. Chọn các phát biểu đúng.",
    "choices": [
      "Một kết nối UDS là hai chiều, còn anonymous pipe là một chiều",
      "Pipe có thể truyền file descriptor bằng SCM_RIGHTS",
      "UDS chỉ dùng được giữa tiến trình cha và con",
      "UDS hỗ trợ nhiều client kết nối tới một server qua listen()/accept()"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-002",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 2",
    "topic": "iouring-buffers",
    "canonId": "c-002",
    "prompt": "Vì sao không nên ByteBuffer.allocateDirect() mới cho mỗi message?",
    "choices": [
      "Direct buffer không ghi được ra socket",
      "Direct buffer luôn nhỏ hơn heap buffer",
      "Cấp/giải phóng bộ nhớ native tốn kém (zeroing, giải phóng qua Cleaner/GC), nên cần tái sử dụng hoặc pooling",
      "Direct buffer chỉ được cấp một lần trong vòng đời JVM"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-003",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 3",
    "topic": "db-pool",
    "canonId": "c-003",
    "prompt": "Sáng thứ Hai, request đầu tiên báo lỗi Communications link failure, log cho biết gói cuối từ server nhận cách đây 28.800.000 ms. Nguyên nhân và cách khắc phục là gì?",
    "choices": [
      "DB hết dung lượng đĩa; cần dọn log",
      "MySQL wait_timeout (8 giờ) đã đóng kết nối idle; đặt maxLifetime nhỏ hơn, bật keepalive/validation",
      "Driver JDBC bị rò bộ nhớ; cần khởi động lại JVM hằng ngày",
      "DNS của DB thay đổi; cần đổi sang IP tĩnh"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-004",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 4",
    "topic": "load-balancing",
    "canonId": "c-004",
    "prompt": "Nhược điểm thường gặp của IP hash trong thực tế là gì?",
    "choices": [
      "Không giữ được session của client",
      "Tốn nhiều CPU hơn least connections",
      "Không hoạt động với HTTPS",
      "Nhiều client sau NAT/proxy dùng chung IP dồn vào một backend gây mất cân bằng"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-005",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 5",
    "topic": "quic-http3",
    "canonId": "c-005",
    "prompt": "Chọn các cơ chế đúng để kết thúc một kết nối QUIC.",
    "choices": [
      "Một bên gửi CONNECTION_CLOSE frame để đóng tường minh",
      "Idle timeout: kết nối tự hủy khi không hoạt động quá thời gian thỏa thuận",
      "Stateless reset cho phép endpoint đã mất trạng thái báo cho bên kia rằng kết nối đã kết thúc",
      "Bắt buộc trao đổi FIN/ACK bốn bước như TCP"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-006",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 6",
    "topic": "quic-http3",
    "canonId": "c-006",
    "prompt": "ACK frame của QUIC có ưu điểm gì so với ACK/SACK của TCP?",
    "choices": [
      "Mang nhiều ACK range (không giới hạn 3–4 block như SACK) và trường ACK Delay giúp tính RTT chính xác",
      "ACK frame không cần mã hóa",
      "Mỗi gói chỉ được ACK đúng một lần theo số byte",
      "ACK frame thay thế cho congestion control"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-007",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 7",
    "topic": "streaming-backpressure",
    "canonId": "c-007",
    "prompt": "Pipeline yêu cầu at-least-once: consumer lấy message khỏi hàng đợi trong bộ nhớ rồi crash giữa chừng, message bị mất. Giải pháp đúng là gì?",
    "choices": [
      "Tăng số consumer để giảm xác suất crash",
      "Gọi queue.peek() thay cho take()",
      "Dùng hàng đợi bền vững và chỉ ack/commit offset sau khi xử lý xong; consumer phải idempotent vì có thể xử lý lặp",
      "Lưu message vào biến static trước khi xử lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-008",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 8",
    "topic": "tcp-congestion",
    "canonId": "c-008",
    "prompt": "Link 100 Mbps, RTT 80 ms, mỗi gói 1250 byte. Window tối thiểu (tính theo số gói) để tận dụng hết băng thông là bao nhiêu?",
    "choices": [
      "80 gói",
      "800 gói",
      "400 gói",
      "8000 gói"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-009",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 9",
    "topic": "streaming-backpressure",
    "canonId": "c-009",
    "prompt": "limitRate(100) trong Reactor mang lại lợi ích gì?",
    "choices": [
      "Giới hạn tốc độ tối đa 100 phần tử mỗi giây",
      "Request ban đầu 100 phần tử và bổ sung theo lô khi đã tiêu thụ phần lớn, giới hạn số phần tử in-flight",
      "Chỉ cho phép 100 subscriber đồng thời",
      "Tự động drop mọi phần tử sau phần tử thứ 100"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-010",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 10",
    "topic": "db-pool",
    "canonId": "c-010",
    "prompt": "Vì sao tăng pool từ 50 lên 500 kết nối thường không làm database xử lý nhanh hơn?",
    "choices": [
      "JDBC driver giới hạn tối đa 50 kết nối mỗi JVM",
      "DB bị tranh chấp CPU, disk, lock và context switching nên throughput không tăng, latency tăng",
      "Nhiều kết nối khiến câu SQL bị phân tích sai",
      "Pool lớn tự động tắt chế độ autoCommit"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-011",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 11",
    "topic": "tcp-congestion",
    "canonId": "c-011",
    "prompt": "Socket option SO_RCVBUF điều khiển gì?",
    "choices": [
      "Kích thước buffer đọc trong ứng dụng Java",
      "Số kết nối tối đa trong hàng đợi accept",
      "Kích thước bộ đệm nhận của socket trong kernel",
      "Thời gian chờ tối đa của lời gọi recv()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-012",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 12",
    "topic": "quic-http3",
    "canonId": "c-012",
    "prompt": "Game online cần gửi cập nhật vị trí (không cần tin cậy) và tin nhắn chat (cần tin cậy) trên một kết nối QUIC. Chọn các thiết kế đúng.",
    "choices": [
      "Dùng QUIC DATAGRAM extension (RFC 9221) cho cập nhật vị trí, không retransmit",
      "Dùng stream riêng cho chat để mất gói không chặn dữ liệu khác",
      "Mở một kết nối QUIC mới cho mỗi tin nhắn chat",
      "Gửi mọi dữ liệu trên một stream để đảm bảo thứ tự toàn cục"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "bs-013",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 13",
    "topic": "dht-p2p",
    "canonId": "c-013",
    "prompt": "Peer tải file 1 GB từ nhiều peer tìm được qua DHT. Chọn các chiến lược đúng.",
    "choices": [
      "Tải tuần tự toàn bộ file từ peer đầu tiên tìm được",
      "Tải song song các chunk từ nhiều peer, ưu tiên chunk hiếm (rarest-first)",
      "Kiểm tra hash từng chunk ngay khi nhận, loại và đánh dấu peer gửi dữ liệu sai",
      "Announce bản thân sau khi có chunk để trở thành nguồn cho peer khác"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-014",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 14",
    "topic": "iouring-buffers",
    "canonId": "c-014",
    "prompt": "Ring buffer chỉ dùng head và tail đã quay vòng (không có biến count). Khi head == tail, làm sao phân biệt buffer đầy với rỗng?",
    "choices": [
      "Bỏ trống một slot, hoặc dùng chỉ số tăng không quay vòng và so sánh tail − head với N",
      "Kiểm tra slot tại head có bằng null hay không",
      "Luôn coi head == tail là buffer đầy",
      "Đặt một khóa riêng cho trạng thái rỗng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-015",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 15",
    "topic": "reliable-udp",
    "canonId": "c-015",
    "prompt": "NACK (Negative Acknowledgment) trong reliable UDP được dùng để làm gì?",
    "choices": [
      "Báo sender giảm tốc độ vì bộ đệm receiver đã đầy",
      "Xác nhận đóng phiên truyền sau gói cuối cùng",
      "Receiver chủ động báo các seq bị thiếu để sender gửi lại ngay",
      "Sender thông báo hủy một gói đã gửi trước đó"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-016",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 16",
    "topic": "streaming-backpressure",
    "canonId": "c-016",
    "prompt": "Khi hệ thống chậm, client timeout và retry ngay khiến tải tăng gấp đôi; hệ thống không thể tự phục hồi dù nguyên nhân ban đầu đã hết. Biện pháp đúng là gì?",
    "choices": [
      "Giới hạn retry (retry budget), backoff + jitter, load shedding sớm và circuit breaker",
      "Giảm timeout của client xuống 10 ms",
      "Tăng số lần retry để request chắc chắn thành công",
      "Tắt hoàn toàn timeout phía client"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-017",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 17",
    "topic": "email-protocols",
    "canonId": "c-017",
    "prompt": "Khác biệt cơ bản giữa IMAP và POP3 là gì?",
    "choices": [
      "POP3 hỗ trợ thư mục, IMAP thì không",
      "IMAP chỉ dùng để gửi thư",
      "IMAP quản lý mailbox trên server và đồng bộ nhiều thiết bị; POP3 chủ yếu tải thư về máy",
      "POP3 mã hóa mặc định, IMAP thì không"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-018",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 18",
    "topic": "tls-security",
    "canonId": "c-018",
    "prompt": "Kẻ tấn công MITM sửa ClientHello để loại bỏ hỗ trợ TLS 1.3, ép hai bên dùng TLS 1.2. Cơ chế nào giúp phát hiện?",
    "choices": [
      "TCP checksum phát hiện gói bị sửa",
      "Certificate của server tự động bị thu hồi",
      "Finished xác thực toàn bộ transcript và server TLS 1.3 đặt giá trị sentinel downgrade trong ServerHello.random",
      "Client so sánh thời gian handshake với lần kết nối trước"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-019",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 19",
    "topic": "concurrency-async",
    "canonId": "c-019",
    "prompt": "Worker lặp while (running) {...}; thread quản trị đặt running = false nhưng worker không dừng. Chọn các nhận định đúng.",
    "choices": [
      "JVM đã loại bỏ vòng lặp, cần gọi System.gc() để kích hoạt lại",
      "Không có quan hệ happens-before nên worker có thể không thấy cập nhật; khai báo running là volatile",
      "Dùng AtomicBoolean cũng đảm bảo visibility cho cờ dừng",
      "Nếu worker đang chặn ở accept() hoặc read(), cần đóng socket để nó thoát lời gọi chặn"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-020",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 20",
    "topic": "soap-ws",
    "canonId": "c-020",
    "prompt": "Những rủi ro nào có thể phát sinh nếu WSDL không được đồng bộ với logic thực tế của server sau khi thay đổi?",
    "choices": [
      "UDDI sẽ tự động phát hiện và sửa lỗi sai lệch giữa WSDL và server mà không cần can thiệp",
      "Client sinh mã từ WSDL cũ có thể gửi sai định dạng dữ liệu dẫn đến lỗi runtime",
      "SOAP Fault có thể phát sinh khi dữ liệu không khớp schema đã khai báo trong WSDL",
      "Bên tiêu thụ dịch vụ có thể gặp lỗi tích hợp nếu tiếp tục dựa vào hợp đồng WSDL đã lỗi thời"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-021",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 21",
    "topic": "tls-security",
    "canonId": "c-021",
    "prompt": "Chọn các điểm khác biệt đúng của handshake TLS 1.3 so với TLS 1.2.",
    "choices": [
      "Phần lớn handshake sau ServerHello (kể cả Certificate) được mã hóa",
      "Vẫn hỗ trợ trao đổi khóa RSA tĩnh",
      "Phiên bản được thỏa thuận qua extension supported_versions",
      "Bắt buộc ChangeCipherSpec để chuyển sang trạng thái mã hóa"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-022",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 22",
    "topic": "concurrency-async",
    "canonId": "c-022",
    "prompt": "Cấu trúc nào phù hợp thay cho HashMap khi nhiều worker cùng đọc/ghi bảng session?",
    "choices": [
      "TreeMap",
      "LinkedHashMap",
      "HashMap với khóa String bất biến",
      "ConcurrentHashMap"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-023",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 23",
    "topic": "icmp-multicast",
    "canonId": "c-023",
    "prompt": "ICMPv4 được đóng gói như thế nào khi truyền trên mạng?",
    "choices": [
      "Trực tiếp trong IP datagram với Protocol = 1",
      "Trong UDP datagram với port đích 7",
      "Trực tiếp trong IP datagram với Protocol = 6",
      "Trong TCP segment với port đích 1"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-024",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 24",
    "topic": "ipc-zerocopy",
    "canonId": "c-024",
    "prompt": "Tùy chọn SO_PEERCRED trên UDS (Linux) cung cấp thông tin gì?",
    "choices": [
      "Chứng chỉ TLS của tiến trình đầu kia",
      "Đường dẫn file socket của client",
      "Số byte đã gửi/nhận trên kết nối",
      "PID, UID và GID của tiến trình đầu kia"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-025",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 25",
    "topic": "concurrency-async",
    "canonId": "c-025",
    "prompt": "Ứng dụng Java 21 dùng virtual threads, 10.000 virtual thread đồng thời truy vấn DB qua pool 20 kết nối; nhiều request thất bại do connectionTimeout. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng pool lên 10.000 để khớp số virtual thread",
      "Chuyển về platform thread vì virtual thread không dùng được JDBC",
      "Tắt connectionTimeout để thread chờ vô hạn",
      "Pool vẫn là giới hạn concurrency thực sự; giới hạn số truy vấn đồng thời (Semaphore/backpressure) và đặt timeout phù hợp"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-026",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 26",
    "topic": "quic-http3",
    "canonId": "c-026",
    "prompt": "Số RTT để thiết lập kết nối mới trước khi gửi request của QUIC so với TCP + TLS 1.3 là bao nhiêu?",
    "choices": [
      "QUIC 1 RTT, TCP + TLS 1.3 là 2 RTT",
      "QUIC 2 RTT, TCP + TLS 1.3 là 1 RTT",
      "Cả hai đều 1 RTT",
      "QUIC 0 RTT, TCP + TLS 1.3 là 3 RTT"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-027",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 27",
    "topic": "icmp-multicast",
    "canonId": "c-027",
    "prompt": "Phát biểu nào đúng về unprivileged ICMP socket socket(AF_INET, SOCK_DGRAM, IPPROTO_ICMP) trên Linux?",
    "choices": [
      "Cho phép gửi mọi loại ICMP, kể cả Time Exceeded tự tạo",
      "Buffer nhận luôn chứa IPv4 header giống raw socket",
      "Chỉ dùng được khi GID nằm trong net.ipv4.ping_group_range; kernel quản lý Identifier",
      "Kernel không tính checksum nên ứng dụng phải tự điền"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-028",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 28",
    "topic": "streaming-backpressure",
    "canonId": "c-028",
    "prompt": "Thiết kế pipeline thu log từ 10.000 thiết bị IoT, có burst gấp 5 lần bình thường trong vài phút. Chọn các quyết định đúng.",
    "choices": [
      "Dùng hàng đợi bền vững (vd Kafka) để hấp thụ burst mà không mất dữ liệu",
      "Giới hạn kích thước buffer trong bộ nhớ ở từng service",
      "Thiết bị retry với exponential backoff và jitter khi server báo quá tải",
      "Tăng buffer bộ nhớ của gateway lên không giới hạn"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-029",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 29",
    "topic": "iouring-buffers",
    "canonId": "c-029",
    "prompt": "io_uring được đưa vào Linux kernel từ phiên bản nào?",
    "choices": [
      "2.6",
      "4.4",
      "5.1",
      "6.8"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-030",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 30",
    "topic": "db-pool",
    "canonId": "c-030",
    "prompt": "Sau khi database failover sang node mới, ứng dụng liên tục lỗi trong vài phút. Chọn các biện pháp đúng.",
    "choices": [
      "Để pool loại kết nối khi validation thất bại và tạo kết nối mới",
      "Đặt maxLifetime hợp lý để kết nối cũ được thay mới định kỳ",
      "Giảm DNS cache của JVM (networkaddress.cache.ttl) để phân giải được địa chỉ mới",
      "Tăng connectionTimeout lên 10 phút để chờ kết nối cũ phục hồi"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-031",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 31",
    "topic": "game-server",
    "canonId": "c-031",
    "prompt": "Server tick 20 Hz nhưng một số tick mất 80 ms do xử lý chiến đấu lớn. Hệ quả và cách xử lý đúng là gì?",
    "choices": [
      "Không ảnh hưởng gì vì client tự nội suy",
      "Tick bị trễ và dồn lại làm game chậm/giật; cần đo phân phối thời gian tick, tối ưu phần nặng hoặc chia nhỏ công việc qua nhiều tick",
      "Server tự động giảm số người chơi",
      "Nên tăng tick rate lên 60 Hz để bù"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-032",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 32",
    "topic": "streaming-backpressure",
    "canonId": "c-032",
    "prompt": "Event loop Netty đọc socket là producer đưa message vào hàng đợi worker; hàng đợi đã đầy. Cách xử lý đúng là gì?",
    "choices": [
      "Dùng offer(); nếu đầy thì tạm dừng đọc channel (setAutoRead(false)) để TCP window đẩy backpressure về client",
      "Gọi put() để event loop chờ đến khi có chỗ trống",
      "Tăng hàng đợi lên không giới hạn",
      "Bỏ qua message và tiếp tục đọc tối đa tốc độ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-033",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 33",
    "topic": "soap-ws",
    "canonId": "c-033",
    "prompt": "Một lập trình viên nhận thấy SOAP message của hệ thống mình có kích thước lớn hơn đáng kể so với JSON tương đương trong REST API. Nguyên nhân chính là gì?",
    "choices": [
      "SOAP luôn mã hóa toàn bộ nội dung bằng AES-256 khiến kích thước tăng gấp đôi",
      "SOAP bắt buộc phải nhúng toàn bộ WSDL vào mỗi thông điệp gửi đi",
      "SOAP sử dụng XML với các tag mở/đóng lồng nhau (Envelope, Header, Body) tạo overhead dữ liệu lớn hơn so với cấu trúc JSON gọn nhẹ",
      "REST API không hỗ trợ truyền bất kỳ dữ liệu dạng cấu trúc nào nên luôn nhỏ hơn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-034",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 34",
    "topic": "rmi",
    "canonId": "c-034",
    "prompt": "Khi nhiều client đồng thời gọi phương thức trên cùng một remote object không đồng bộ hóa (synchronized) trên server, vấn đề nào có khả năng xảy ra?",
    "choices": [
      "RMI Registry sẽ tự động khóa toàn bộ đối tượng cho tới khi một client hoàn tất",
      "Race condition dẫn tới dữ liệu trạng thái nội bộ của đối tượng bị sai lệch",
      "Không có vấn đề gì vì mỗi client luôn có một bản sao độc lập của remote object",
      "Server sẽ tự động tạo activation group mới cho mỗi client"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-035",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 35",
    "topic": "streaming-backpressure",
    "canonId": "c-035",
    "prompt": "Stage B lấy từ Q1 và put() vào Q2; stage C lấy từ Q2 và có lúc put() phản hồi ngược vào Q1. Cả Q1, Q2 đều có giới hạn; khi tải cao hệ thống treo hoàn toàn. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "Q1 và Q2 cần dùng cùng một lock",
      "Cần tăng số thread của B và C",
      "Cần đổi sang PriorityBlockingQueue",
      "Vòng phản hồi giữa hai hàng đợi giới hạn gây deadlock khi cả hai đầy; tránh put() chặn trong vòng, dùng offer có timeout hoặc kênh phản hồi riêng không chặn"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-036",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 36",
    "topic": "streaming-backpressure",
    "canonId": "c-036",
    "prompt": "Trong gRPC Java server streaming, cách tôn trọng backpressure của client là gì?",
    "choices": [
      "Kiểm tra ServerCallStreamObserver.isReady() và dùng setOnReadyHandler để chỉ gửi khi transport sẵn sàng",
      "Gọi onNext() liên tục, gRPC sẽ tự drop phần thừa",
      "Tăng deadline của call lên vô hạn",
      "Chuyển sang unary call cho mọi message"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-037",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 37",
    "topic": "dht-p2p",
    "canonId": "c-037",
    "prompt": "Demo Kademlia viết bằng Java: lookup luôn hội tụ về cùng vài node bất kể key. Code so sánh khoảng cách bằng cách so từng byte của mảng XOR (byte có dấu). Nguyên nhân và cách sửa là gì?",
    "choices": [
      "Byte Java có dấu khiến so sánh sai thứ tự; cần so sánh unsigned (& 0xFF hoặc new BigInteger(1, bytes))",
      "SHA-1 không phù hợp cho Kademlia; cần đổi sang MD5",
      "Bucket quá nhỏ; cần tăng k lên 100",
      "UDP mất gói; cần chuyển sang TCP"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-038",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 38",
    "topic": "ipc-zerocopy",
    "canonId": "c-038",
    "prompt": "Ứng dụng ghi giao dịch qua vùng mmap MAP_SHARED; sau khi mất điện, các giao dịch vừa ghi bị mất dù chương trình báo thành công. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "MAP_SHARED không ghi về file; cần đổi sang MAP_PRIVATE",
      "Do page fault; cần tăng RAM",
      "Trang bẩn được ghi xuống đĩa lười; cần msync(MS_SYNC) (hoặc force() trong Java) tại điểm commit",
      "Do thiếu munmap(); cần unmap sau mỗi giao dịch"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-039",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 39",
    "topic": "email-protocols",
    "canonId": "c-039",
    "prompt": "Hiện thực parser MIME cho email client. Chọn các yêu cầu đúng.",
    "choices": [
      "Content-Type luôn nằm ở dòng header đầu tiên của thư",
      "Tên header không phân biệt hoa thường và phải unfold trước khi phân tích",
      "Multipart có thể lồng nhau (vd alternative trong mixed) nên cần phân tích đệ quy",
      "Phần text có thể dùng charset khác UTF-8, phải giải mã theo tham số charset"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-040",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 40",
    "topic": "tcp-congestion",
    "canonId": "c-040",
    "prompt": "Khác biệt chính giữa TCP Tahoe và TCP Reno khi nhận 3 duplicate ACK là gì?",
    "choices": [
      "Tahoe dùng fast recovery, Reno quay về slow start",
      "Reno giảm cwnd còn khoảng một nửa và vào fast recovery, Tahoe đưa cwnd về 1 MSS",
      "Tahoe không có fast retransmit nên phải chờ timeout",
      "Reno giữ nguyên cwnd, Tahoe giảm cwnd còn một nửa"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-041",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 41",
    "topic": "load-balancing",
    "canonId": "c-041",
    "prompt": "Hệ thống dùng sticky session và autoscale; mỗi lần scale-in, người dùng trên backend bị gỡ mất phiên đăng nhập. Hướng thiết kế đúng là gì?",
    "choices": [
      "Đưa session ra kho dùng chung (vd Redis) để backend bất kỳ đều phục vụ được; stickiness chỉ là tối ưu",
      "Tắt autoscale để giữ nguyên số backend",
      "Tăng thời gian sống của cookie sticky lên 30 ngày",
      "Chuyển sang IP hash để session ổn định hơn"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-042",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 42",
    "topic": "email-protocols",
    "canonId": "c-042",
    "prompt": "Khác biệt giữa envelope sender (MAIL FROM) và header From là gì?",
    "choices": [
      "Hai giá trị luôn phải giống hệt nhau, nếu khác server từ chối",
      "Header From dùng cho bounce, MAIL FROM hiển thị cho người dùng",
      "MAIL FROM chỉ dùng trong IMAP",
      "MAIL FROM thuộc giao dịch SMTP, dùng cho bounce và kiểm tra SPF; header From nằm trong nội dung thư và được hiển thị cho người đọc"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-043",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 43",
    "topic": "db-pool",
    "canonId": "c-043",
    "prompt": "Thiết kế logic borrow cho pool tự viết. Chọn các quyết định đúng.",
    "choices": [
      "Luôn chạy SELECT 1 trước mọi lần borrow, kể cả kết nối vừa được dùng vài ms trước",
      "Khi pool cạn, tạo thêm kết nối không giới hạn để không ai phải chờ",
      "Bỏ qua validation nếu kết nối vừa được dùng gần đây, chỉ validate khi đã idle đủ lâu",
      "Chờ có thời hạn và trả lỗi rõ ràng khi hết thời gian thay vì chờ vô hạn"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-044",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 44",
    "topic": "ipc-zerocopy",
    "canonId": "c-044",
    "prompt": "Consumer liên tục spin kiểm tra tail trong shared memory thay vì chờ thông báo. Trade-off của cách này là gì?",
    "choices": [
      "Tiết kiệm CPU nhưng latency cao hơn",
      "Latency thấp nhất nhưng chiếm trọn một CPU core kể cả khi không có dữ liệu",
      "Latency và CPU đều không đổi so với chờ futex",
      "Đảm bảo không bao giờ mất message"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-045",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 45",
    "topic": "streaming-backpressure",
    "canonId": "c-045",
    "prompt": "Thiết kế flow control cho pipeline socket → decode → enrich (gọi API ngoài) → sink. Chọn các quyết định đúng.",
    "choices": [
      "Dùng hàng đợi có giới hạn giữa các stage",
      "Dùng hàng đợi không giới hạn tại stage decode để không bao giờ chặn",
      "Khi hàng đợi đầu vào đầy, ngừng đọc socket để TCP đẩy backpressure tới client",
      "Giới hạn số lời gọi API đồng thời ở stage enrich (vd Semaphore)"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-046",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 46",
    "topic": "load-balancing",
    "canonId": "c-046",
    "prompt": "Chọn các phát biểu đúng về cân bằng tải toàn cầu giữa nhiều region.",
    "choices": [
      "Chỉ thực hiện được bằng một L7 proxy trung tâm duy nhất",
      "DNS-based GSLB trả về IP khác nhau theo vị trí và sức khỏe của region",
      "Anycast quảng bá cùng một IP từ nhiều nơi, BGP đưa client tới điểm gần",
      "DNS TTL càng dài thì failover càng nhanh"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-047",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 47",
    "topic": "iouring-buffers",
    "canonId": "c-047",
    "prompt": "Lời gọi slice() trên ByteBuf/ByteBuffer tạo ra gì?",
    "choices": [
      "Một bản sao độc lập của vùng dữ liệu được chọn",
      "Một buffer rỗng cùng dung lượng",
      "Một buffer đã được giải phóng khỏi pool",
      "Một view chia sẻ cùng vùng nhớ với buffer gốc, không sao chép byte"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-048",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 48",
    "topic": "db-pool",
    "canonId": "c-048",
    "prompt": "Gọi connection.close() trên kết nối lấy từ pool (HikariCP) sẽ làm gì?",
    "choices": [
      "Đóng kết nối TCP tới database ngay lập tức",
      "Trả kết nối về pool để tái sử dụng, không đóng kết nối vật lý",
      "Hủy toàn bộ pool và tạo lại từ đầu",
      "Đánh dấu kết nối là lỗi và loại khỏi pool"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-049",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 49",
    "topic": "tcp-congestion",
    "canonId": "c-049",
    "prompt": "Thay vì phát cả window thành một burst, sender giãn đều gói theo tốc độ cwnd/RTT (pacing). Lợi ích chính là gì?",
    "choices": [
      "Giảm số byte header trên mỗi gói",
      "Giảm burst làm tràn buffer router/receiver, từ đó giảm mất gói",
      "Loại bỏ nhu cầu gửi ACK từ receiver",
      "Cho phép dùng sequence number ngắn hơn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-050",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 50",
    "topic": "rmi",
    "canonId": "c-050",
    "prompt": "Trong một hệ thống RMI triển khai qua Internet công cộng, biện pháp nào sau đây giúp giảm thiểu rủi ro bảo mật khi truyền dữ liệu nhạy cảm?",
    "choices": [
      "Sử dụng custom RMISocketFactory tích hợp SSL/TLS để mã hóa kênh truyền giữa client và server",
      "Tắt hoàn toàn SecurityManager để tăng tốc độ xử lý",
      "Cho phép codebase trỏ tới bất kỳ URL nào để linh hoạt tải class",
      "Luôn dùng cổng 1099 cố định và mở công khai không giới hạn IP"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-051",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 51",
    "topic": "load-balancing",
    "canonId": "c-051",
    "prompt": "Làm thế nào để chính load balancer không trở thành điểm lỗi đơn (SPOF)?",
    "choices": [
      "Tăng CPU và RAM cho LB",
      "Chạy cặp LB active-passive với VIP trôi (VRRP/keepalived) hoặc nhiều LB phía sau DNS/anycast/ECMP",
      "Bật sticky session trên LB",
      "Giảm số backend để LB xử lý ít hơn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-052",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 52",
    "topic": "tls-security",
    "canonId": "c-052",
    "prompt": "Java client báo PKIX path building failed: unable to find valid certification path to requested target. Nguyên nhân phổ biến nhất là gì?",
    "choices": [
      "Truststore thiếu CA phát hành (hoặc server không gửi certificate trung gian) nên không dựng được chuỗi tới trust anchor",
      "Server dùng cipher suite quá mạnh",
      "Client chưa bật TLS 1.3",
      "Port 443 bị firewall chặn"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-053",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 53",
    "topic": "tls-security",
    "canonId": "c-053",
    "prompt": "Vì sao ChaCha20-Poly1305 thường được ưu tiên trên thiết bị di động?",
    "choices": [
      "Có khóa dài hơn AES-256",
      "Không cần trao đổi khóa",
      "Chạy nhanh bằng phần mềm trên CPU không có tăng tốc AES (AES-NI)",
      "Không cần nonce cho mỗi record"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-054",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 54",
    "topic": "soap-ws",
    "canonId": "c-054",
    "prompt": "Những phát biểu nào sau đây đúng về cấu trúc thông điệp SOAP?",
    "choices": [
      "Envelope là phần tử gốc bao bọc toàn bộ thông điệp",
      "Body chứa dữ liệu nghiệp vụ chính của thông điệp",
      "Fault được dùng để truyền tải thông tin lỗi khi xảy ra sự cố",
      "Header là thành phần bắt buộc phải luôn xuất hiện trong mọi thông điệp SOAP"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-055",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 55",
    "topic": "soap-ws",
    "canonId": "c-055",
    "prompt": "Giao thức tầng vận chuyển phổ biến nhất được dùng để truyền tải thông điệp SOAP là gì?",
    "choices": [
      "FTP",
      "Telnet",
      "HTTP",
      "SNMP"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-056",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 56",
    "topic": "db-pool",
    "canonId": "c-056",
    "prompt": "Chọn các yếu tố cần cân nhắc khi chọn maximumPoolSize.",
    "choices": [
      "Số core và năng lực I/O của database server",
      "Số instance ứng dụng cùng kết nối tới database",
      "Tổng số tài khoản người dùng đăng ký trong hệ thống",
      "Thời gian trung bình mỗi request giữ kết nối"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-057",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 57",
    "topic": "load-balancing",
    "canonId": "c-057",
    "prompt": "Chọn các ưu điểm của consistent hashing.",
    "choices": [
      "Thêm/bớt node chỉ ảnh hưởng tới key trong vùng lân cận của node đó",
      "Không cần bảng ánh xạ trung tâm, mọi client tự tính được node phụ trách key",
      "Đảm bảo phân bố hoàn toàn đều mà không cần vnode",
      "Loại bỏ nhu cầu replication dữ liệu"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "bs-058",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 58",
    "topic": "tls-security",
    "canonId": "c-058",
    "prompt": "Session resumption trong TLS 1.3 hoạt động dựa trên cơ chế nào?",
    "choices": [
      "PSK nhận qua NewSessionTicket từ phiên trước, giúp rút ngắn handshake",
      "Lưu private key của server trên client",
      "Gửi lại toàn bộ certificate chain cho mỗi kết nối",
      "Dùng chung một khóa đối xứng cho mọi client"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-059",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 59",
    "topic": "rmi",
    "canonId": "c-059",
    "prompt": "Lớp nào trong RMI chịu trách nhiệm tải động (dynamically load) các lớp bytecode từ codebase khi cần thiết?",
    "choices": [
      "SecurityManager",
      "RMIClassLoader",
      "UnicastRemoteObject",
      "Naming"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-060",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 60",
    "topic": "iouring-buffers",
    "canonId": "c-060",
    "prompt": "Cần ghi dữ liệu rồi fsync bằng io_uring, đảm bảo fsync chạy sau write. Chọn các cách đúng.",
    "choices": [
      "Submit write và fsync cùng lúc không link, fsync luôn chạy sau write",
      "Kernel luôn hoàn thành SQE theo đúng thứ tự submit",
      "Dùng IOSQE_IO_LINK để fsync chỉ chạy sau khi write thành công",
      "Chờ CQE của write rồi mới submit fsync"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-061",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 61",
    "topic": "tls-security",
    "canonId": "c-061",
    "prompt": "Khi tự cài đặt kiểm tra certificate server, client phải kiểm tra những gì?",
    "choices": [
      "Chuỗi chứng chỉ dẫn tới trust anchor hợp lệ, chữ ký từng cấp đúng",
      "Certificate có kích thước khóa lớn nhất trong các certificate có thể có",
      "Thời hạn hiệu lực và trạng thái thu hồi",
      "Hostname khớp SAN và EKU cho phép serverAuth"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-062",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 62",
    "topic": "load-balancing",
    "canonId": "c-062",
    "prompt": "Thiết kế endpoint /health cho backend. Chọn các nguyên tắc đúng.",
    "choices": [
      "Chạy truy vấn nặng trên toàn bộ database để chắc chắn mọi thứ ổn",
      "Phản hồi nhanh, nhẹ và có timeout ngắn",
      "Phản ánh trạng thái sẵn sàng thực, vd đang khởi động hoặc đang drain thì báo not ready",
      "Hạn chế truy cập từ ngoài và không để lộ thông tin nhạy cảm"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-063",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 63",
    "topic": "dht-p2p",
    "canonId": "c-063",
    "prompt": "Sau đợt nhiều node join, finger table của nhiều node chưa được cập nhật nhưng successor pointer đều đúng. Lookup trong Chord sẽ thế nào?",
    "choices": [
      "Lookup thất bại vì finger table sai",
      "Lookup trả về sai node cho một phần key",
      "Lookup bị lặp vô hạn",
      "Lookup vẫn đúng nhưng có thể tốn nhiều hop hơn cho tới khi fix_fingers cập nhật"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-064",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 64",
    "topic": "soap-ws",
    "canonId": "c-064",
    "prompt": "Một hệ thống thanh toán liên ngân hàng yêu cầu: (1) mọi giao dịch phải đến đúng thứ tự và không được mất, (2) endpoint phản hồi có thể thay đổi động tùy phiên giao dịch, (3) dữ liệu phải được ký số và mã hóa. Bộ ba đặc tả WS-* nào phù hợp nhất để đáp ứng đồng thời các yêu cầu này?",
    "choices": [
      "Chỉ cần WS-Policy là đủ để tự động đáp ứng toàn bộ ba yêu cầu trên mà không cần đặc tả nào khác",
      "UDDI kết hợp WSDL là đủ để đảm bảo tính tin cậy, định tuyến và bảo mật cho hệ thống",
      "Chỉ cần sử dụng HTTPS thay thế hoàn toàn cho cả ba đặc tả WS-* nói trên",
      "WS-ReliableMessaging (đảm bảo thứ tự và không mất thông điệp) kết hợp WS-Addressing (định tuyến endpoint linh hoạt) và WS-Security (ký số, mã hóa dữ liệu)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-065",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 65",
    "topic": "iouring-buffers",
    "canonId": "c-065",
    "prompt": "Ring buffer (circular buffer) là gì?",
    "choices": [
      "Bộ đệm kích thước cố định, chỉ số đọc/ghi quay vòng về đầu khi tới cuối",
      "Danh sách liên kết cấp phát node mới cho mỗi phần tử",
      "Bộ đệm tự động tăng gấp đôi khi đầy",
      "Bảng băm lưu dữ liệu theo khóa kết nối"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-066",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 66",
    "topic": "iouring-buffers",
    "canonId": "c-066",
    "prompt": "Chọn các metric quan trọng khi giám sát buffer pool của server.",
    "choices": [
      "Phiên bản hệ điều hành của client",
      "Tổng bộ nhớ pool đã cấp so với đang sử dụng",
      "Số allocation vượt cỡ không đi qua pool (huge allocation)",
      "Số core CPU của máy client"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-067",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 67",
    "topic": "iouring-buffers",
    "canonId": "c-067",
    "prompt": "Khi nào io_uring mang lại lợi ích rõ nhất so với I/O truyền thống?",
    "choices": [
      "Rất nhiều thao tác I/O nhỏ đồng thời, chi phí syscall chiếm tỉ lệ lớn",
      "I/O file bất đồng bộ trên NVMe với queue depth cao",
      "Ứng dụng chỉ đọc một file cấu hình nhỏ lúc khởi động",
      "Server kết hợp network và file I/O trong một event loop thống nhất"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-068",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 68",
    "topic": "soap-ws",
    "canonId": "c-068",
    "prompt": "Công cụ như wsimport (Java) hay wsdl2java (Apache CXF) được dùng để làm gì trong quy trình phát triển SOAP Web Service?",
    "choices": [
      "Mã hóa toàn bộ thông điệp SOAP trước khi gửi qua mạng",
      "Sinh mã nguồn client/server (stub, skeleton) tự động từ file WSDL đã có",
      "Đăng ký dịch vụ vào UDDI registry một cách tự động",
      "Chuyển đổi WSDL thành file JSON Schema tương đương"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-069",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 69",
    "topic": "load-balancing",
    "canonId": "c-069",
    "prompt": "Quy trình graceful shutdown cho backend phía sau LB đúng là gì?",
    "choices": [
      "Thoát tiến trình ngay khi nhận SIGTERM",
      "Khi nhận SIGTERM, báo readiness thất bại, chờ LB rút khỏi pool, hoàn tất request đang xử lý rồi thoát",
      "Tắt health check endpoint trước, sau đó tiếp tục nhận request mới",
      "Khởi động lại backend để LB tự cập nhật"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-070",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 70",
    "topic": "tcp-congestion",
    "canonId": "c-070",
    "prompt": "CoDel/fq_codel quyết định drop (hoặc mark) gói dựa trên tiêu chí nào?",
    "choices": [
      "Thời gian gói nằm trong hàng đợi (sojourn time) vượt target trong suốt một interval",
      "Độ dài hàng đợi vượt một số gói cố định",
      "Tỉ lệ mất gói end-to-end do sender báo lên",
      "Kích thước gói lớn hơn MTU của interface"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-071",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 71",
    "topic": "reliable-udp",
    "canonId": "c-071",
    "prompt": "Chọn các phát biểu đúng khi so sánh Go-Back-N và Selective Repeat.",
    "choices": [
      "Receiver Go-Back-N buffer gói out-of-order rồi ACK từng gói",
      "Receiver Selective Repeat cần buffer để giữ gói out-of-order",
      "Selective Repeat luôn tốn băng thông retransmit hơn Go-Back-N khi mất gói",
      "Go-Back-N có thể chỉ cần một timer cho gói cũ nhất chưa được ACK"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-072",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 72",
    "topic": "concurrency-async",
    "canonId": "c-072",
    "prompt": "Cách chuẩn để chạy coroutine main() làm điểm vào của chương trình asyncio là gì?",
    "choices": [
      "main().run()",
      "asyncio.get_event_loop().forever(main)",
      "asyncio.run(main())",
      "threading.Thread(target=main).start()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-073",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 73",
    "topic": "ipc-zerocopy",
    "canonId": "c-073",
    "prompt": "Khác biệt giữa major page fault và minor page fault khi truy cập vùng mmap là gì?",
    "choices": [
      "Major fault phải đọc dữ liệu từ đĩa; minor fault trang đã có trong page cache, chỉ cần cập nhật page table",
      "Major fault xảy ra trên hệ 64-bit, minor fault trên hệ 32-bit",
      "Minor fault luôn gây crash tiến trình",
      "Hai loại giống nhau, chỉ khác tên gọi"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-074",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 74",
    "topic": "reliable-udp",
    "canonId": "c-074",
    "prompt": "Trong Java, DatagramSocket.receive() chặn vô thời hạn. Cách nào để sender phát hiện hết thời gian chờ ACK?",
    "choices": [
      "Gọi socket.close() sau mỗi lần gửi rồi mở lại socket",
      "Kiểm tra packet.getLength() bằng 0 để biết đã timeout",
      "Tạo DatagramPacket kích thước 0 để receive() trả về ngay",
      "Gọi setSoTimeout(ms) và xử lý SocketTimeoutException để retransmit"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-075",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 75",
    "topic": "tcp-congestion",
    "canonId": "c-075",
    "prompt": "TCP Reno đang có cwnd = 20 MSS thì nhận 3 duplicate ACK. Trạng thái ngay sau đó là gì?",
    "choices": [
      "ssthresh = 10, cwnd = 13, vào fast recovery",
      "ssthresh = 10, cwnd = 1, vào slow start",
      "ssthresh = 20, cwnd = 10, vào congestion avoidance",
      "ssthresh = 10, cwnd = 10, vào slow start"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-076",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 76",
    "topic": "db-pool",
    "canonId": "c-076",
    "prompt": "Quy tắc cảnh báo nào hợp lý nhất cho DB connection pool trên Prometheus?",
    "choices": [
      "Cảnh báo khi số kết nối idle lớn hơn 0",
      "Cảnh báo mỗi khi có kết nối mới được tạo",
      "Cảnh báo khi số kết nối active nhỏ hơn maximumPoolSize",
      "Cảnh báo khi pending > 0 kéo dài hoặc số connection timeout tăng"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-077",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 77",
    "topic": "ipc-zerocopy",
    "canonId": "c-077",
    "prompt": "Cờ MAP_PRIVATE có hành vi như thế nào khi tiến trình ghi vào vùng ánh xạ?",
    "choices": [
      "Ghi trực tiếp vào file và đồng bộ cho mọi tiến trình",
      "Copy-on-write: tạo bản sao trang riêng, thay đổi không ghi về file và tiến trình khác không thấy",
      "Ghi bị từ chối với lỗi EPERM",
      "Thay đổi được ghi về file khi gọi munmap()"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-078",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 78",
    "topic": "soap-ws",
    "canonId": "c-078",
    "prompt": "WSDL là viết tắt của thuật ngữ nào?",
    "choices": [
      "Web Service Data Layer",
      "Web Services Description Language",
      "Web Standard Definition Language",
      "Web Service Directory Listing"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-079",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 79",
    "topic": "db-pool",
    "canonId": "c-079",
    "prompt": "Chi phí tạo một kết nối database mới gồm những thành phần nào?",
    "choices": [
      "Chi phí JIT biên dịch lại driver JDBC",
      "TCP handshake và có thể thêm TLS handshake",
      "Xác thực và khởi tạo session phía DB (vd PostgreSQL fork một backend process)",
      "Tạo lại cấu trúc bảng của schema"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-080",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 80",
    "topic": "tls-security",
    "canonId": "c-080",
    "prompt": "Xây dựng demo HTTPS server bằng SSLServerSocket trong Java. Chọn các bước đúng.",
    "choices": [
      "Nạp keystore vào KeyManagerFactory và khởi tạo SSLContext với các key manager đó",
      "Giới hạn giao thức bằng setEnabledProtocols chỉ gồm TLSv1.3 và TLSv1.2",
      "Gọi setNeedClientAuth(true) vì đây là yêu cầu bắt buộc của mọi HTTPS server",
      "Xử lý mỗi kết nối trên thread/pool riêng vì handshake và I/O là blocking"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-081",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 81",
    "topic": "email-protocols",
    "canonId": "c-081",
    "prompt": "Port chuẩn của IMAP và POP3 qua TLS ngầm định (IMAPS, POP3S) lần lượt là gì?",
    "choices": [
      "143 và 110",
      "993 và 995",
      "465 và 587",
      "443 và 8443"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-082",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 82",
    "topic": "load-balancing",
    "canonId": "c-082",
    "prompt": "Triển khai phiên bản mới cho 5% người dùng (canary) và đảm bảo một người dùng không bị đổi qua lại giữa hai phiên bản. Cách làm phù hợp là gì?",
    "choices": [
      "Round-robin ngẫu nhiên 5% request sang phiên bản mới",
      "Chuyển 5% backend sang phiên bản mới và dùng least connections",
      "Dùng DNS TTL ngắn để luân phiên phiên bản",
      "Định tuyến có trọng số theo hash của user ID hoặc cookie, 5% người dùng cố định vào phiên bản mới"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-083",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 83",
    "topic": "rmi",
    "canonId": "c-083",
    "prompt": "Xét về vị trí lịch sử, RMI đóng vai trò gì trong sự phát triển của các công nghệ middleware phân tán?",
    "choices": [
      "RMI là một trong những công nghệ tiên phong đưa mô hình lập trình hướng đối tượng phân tán vào thực tiễn Java, mở đường cho các công nghệ sau này như EJB, Web Services và các framework RPC hiện đại",
      "RMI ra đời sau gRPC và REST nên không có ảnh hưởng gì tới sự phát triển middleware",
      "RMI là công nghệ duy nhất chưa từng bị thay thế bởi bất kỳ giải pháp nào khác cho tới nay",
      "RMI không liên quan gì tới khái niệm middleware vì chỉ hoạt động cục bộ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-084",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 84",
    "topic": "tcp-congestion",
    "canonId": "c-084",
    "prompt": "Đường cong cwnd của CUBIC quanh giá trị Wmax có đặc điểm gì?",
    "choices": [
      "Tăng tuyến tính đều cả trước và sau Wmax",
      "Tăng chậm dần khi tiến gần Wmax (concave), sau đó tăng nhanh dần để dò băng thông mới (convex)",
      "Tăng nhanh khi gần Wmax rồi giữ nguyên vĩnh viễn",
      "Giảm dần khi vượt Wmax để chủ động tránh mất gói"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-085",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 85",
    "topic": "email-protocols",
    "canonId": "c-085",
    "prompt": "DMARC bổ sung điều gì so với SPF và DKIM?",
    "choices": [
      "Mã hóa nội dung thư",
      "Thay thế hoàn toàn SPF và DKIM",
      "Chỉ kiểm tra kích thước thư",
      "Yêu cầu SPF hoặc DKIM pass và alignment với domain của header From, kèm chính sách none/quarantine/reject và báo cáo"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-086",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 86",
    "topic": "streaming-backpressure",
    "canonId": "c-086",
    "prompt": "Đánh giá demo pipeline nhiều producer/consumer có flow control. Chọn các phương pháp đúng.",
    "choices": [
      "Theo dõi độ dài hàng đợi và queueing delay của từng stage theo thời gian",
      "Tăng dần số producer để tìm điểm bão hòa và kiểm tra backpressure được kích hoạt đúng",
      "Chỉ đo khi tải thấp để kết quả ổn định",
      "Bỏ qua số message bị drop vì không ảnh hưởng kết quả"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "bs-087",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 87",
    "topic": "concurrency-async",
    "canonId": "c-087",
    "prompt": "Server dùng fixed pool 10 thread; mỗi handler submit 2 subtask (gọi 2 backend) vào chính pool đó rồi gọi future.get(). Khi có 10 request đồng thời, server treo hoàn toàn. Chọn các nhận định đúng.",
    "choices": [
      "Đây là thread starvation deadlock: mọi thread đang chờ subtask mà không còn thread để chạy chúng",
      "Tăng hàng đợi lên không giới hạn sẽ giải quyết triệt để",
      "Dùng pool riêng cho subtask hoặc xử lý bất đồng bộ không chặn (CompletableFuture)",
      "Thêm synchronized vào handler sẽ khắc phục tình trạng treo"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-088",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 88",
    "topic": "concurrency-async",
    "canonId": "c-088",
    "prompt": "Trong coroutine, cần tạm dừng 1 giây mà không chặn event loop. Cách viết đúng là gì?",
    "choices": [
      "time.sleep(1)",
      "asyncio.sleep(1) không kèm await",
      "threading.Event().wait(1)",
      "await asyncio.sleep(1)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-089",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 89",
    "topic": "streaming-backpressure",
    "canonId": "c-089",
    "prompt": "Consumer gom message theo batch trước khi ghi xuống DB. Chọn các phát biểu đúng.",
    "choices": [
      "Batch luôn làm giảm độ trễ của từng message",
      "Batch không cần giới hạn thời gian chờ",
      "Batch tăng throughput nhờ chia nhỏ chi phí cố định trên mỗi item",
      "Cần flush khi đạt kích thước batch hoặc khi quá thời gian chờ tối đa"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-090",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 90",
    "topic": "streaming-backpressure",
    "canonId": "c-090",
    "prompt": "Cảm biến gửi 1.000 message/s nhưng dashboard chỉ cần cập nhật 10 lần/s. Kỹ thuật phù hợp là gì?",
    "choices": [
      "Buffer toàn bộ và vẽ lại mọi message",
      "Tăng tốc độ render của trình duyệt lên 1.000 fps",
      "Chặn cảm biến cho tới khi dashboard vẽ xong",
      "Sample/throttle, lấy giá trị đại diện mỗi 100 ms"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-091",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 91",
    "topic": "tcp-congestion",
    "canonId": "c-091",
    "prompt": "Web server phục vụ chủ yếu các response ngắn (vài chục KB). Những biện pháp nào cải thiện latency tải trang rõ rệt nhất?",
    "choices": [
      "Chuyển sang BBR vì sẽ tăng mạnh throughput của mọi kết nối ngắn",
      "Tăng tcp_rmem tối đa lên 64 MB cho mọi kết nối",
      "Dùng initial window lớn (IW10) để gửi nhiều dữ liệu hơn ngay RTT đầu",
      "Tái sử dụng kết nối (keep-alive, HTTP/2) để tránh handshake và slow start lặp lại"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-092",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 92",
    "topic": "db-pool",
    "canonId": "c-092",
    "prompt": "Ứng dụng xử lý 1000 req/s, mỗi request giữ kết nối DB trung bình 20 ms. Theo Little's Law, số kết nối active trung bình là bao nhiêu?",
    "choices": [
      "Khoảng 2",
      "Khoảng 50",
      "Khoảng 20",
      "Khoảng 1000"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-093",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 93",
    "topic": "rmi",
    "canonId": "c-093",
    "prompt": "Để bảo mật kênh truyền dữ liệu giữa client và server RMI, người ta có thể thay thế cơ chế socket mặc định bằng thành phần nào?",
    "choices": [
      "RMIClassLoader",
      "ObjectOutputStream",
      "NamingContext",
      "RMISocketFactory (ví dụ SslRMIClientSocketFactory)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-094",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 94",
    "topic": "ipc-zerocopy",
    "canonId": "c-094",
    "prompt": "Thiết kế IPC tốc độ cao giữa tiến trình nhận market data và trading engine trên cùng host. Chọn các quyết định đúng.",
    "choices": [
      "Shared-memory ring buffer SPSC với sequence number cho mỗi slot",
      "Dùng TCP loopback để tận dụng congestion control giảm latency",
      "Căn chỉnh cấu trúc theo cache line, tránh false sharing giữa producer và consumer",
      "Có cơ chế phát hiện consumer chậm hoặc chết (heartbeat, phát hiện gap sequence)"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-095",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 95",
    "topic": "email-protocols",
    "canonId": "c-095",
    "prompt": "MTA xác định server nhận thư cho domain người nhận bằng cách nào?",
    "choices": [
      "Gửi tới địa chỉ IP cố định của nhà cung cấp email",
      "Tra bản ghi DNS MX của domain (theo độ ưu tiên), fallback sang A/AAAA nếu không có MX",
      "Hỏi server WHOIS của domain",
      "Gửi broadcast trong mạng nội bộ"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-096",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 96",
    "topic": "iouring-buffers",
    "canonId": "c-096",
    "prompt": "Vai trò của syscall io_uring_enter là gì?",
    "choices": [
      "Tạo ring buffer mới",
      "Đăng ký file và buffer cố định",
      "Submit các SQE đã chuẩn bị và/hoặc chờ một số completion tối thiểu trong cùng một lời gọi",
      "Đóng instance io_uring"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-097",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 97",
    "topic": "iouring-buffers",
    "canonId": "c-097",
    "prompt": "Ring buffer có dung lượng N là lũy thừa của 2. Cách tính vị trí slot hiệu quả từ chỉ số tăng dần i là gì?",
    "choices": [
      "i / N",
      "i & (N − 1)",
      "i × N",
      "i dịch phải N bit (i >> N)"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-098",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 98",
    "topic": "ipc-zerocopy",
    "canonId": "c-098",
    "prompt": "Chọn các tình huống mà sendfile thuần không áp dụng được trực tiếp hoặc mất phần lớn lợi ích.",
    "choices": [
      "Cần nén hoặc biến đổi nội dung trước khi gửi",
      "Gửi file tĩnh lớn qua HTTP không mã hóa",
      "Mã hóa TLS trong user space (không dùng kTLS)",
      "File rất nhỏ, chi phí syscall và thiết lập chiếm phần lớn thời gian"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-099",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 99",
    "topic": "streaming-backpressure",
    "canonId": "c-099",
    "prompt": "Tăng linger.ms và batch.size của Kafka producer gây trade-off nào?",
    "choices": [
      "Giảm cả throughput lẫn latency",
      "Tăng khả năng mất dữ liệu",
      "Giảm số partition cần thiết",
      "Tăng throughput nhờ batch lớn nhưng tăng độ trễ mỗi message"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-100",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 100",
    "topic": "load-balancing",
    "canonId": "c-100",
    "prompt": "Passive health check là gì?",
    "choices": [
      "Gửi ping ICMP tới backend mỗi giây",
      "Kiểm tra cấu hình backend khi khởi động LB",
      "Dựa trên kết quả của lưu lượng thật (lỗi, timeout) để đánh dấu backend không khỏe",
      "Backend tự tắt khi quá tải"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-101",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 101",
    "topic": "icmp-multicast",
    "canonId": "c-101",
    "prompt": "NORM là gì?",
    "choices": [
      "NACK-Oriented Reliable Multicast, giao thức multicast tin cậy chuẩn hóa trong RFC 5740",
      "Network Object Routing Multicast, giao thức định tuyến multicast giữa các AS",
      "Phiên bản multicast của TCP chạy trên IP protocol 6",
      "Cơ chế IGMP mở rộng dành cho IPv6"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-102",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 102",
    "topic": "icmp-multicast",
    "canonId": "c-102",
    "prompt": "SSH đăng nhập thành công, lệnh ngắn chạy bình thường, nhưng khi scp file lớn thì phiên bị treo. Nguyên nhân phổ biến nhất liên quan ICMP là gì?",
    "choices": [
      "SSH chuyển sang UDP khi truyền dữ liệu lớn nên bị chặn",
      "Gói lớn tiêu hao TTL nhanh hơn nên hết hạn giữa đường",
      "Firewall chặn ICMP Fragmentation Needed nên gói lớn DF = 1 bị drop im lặng (PMTUD black hole)",
      "Router trung gian ghép fragment sai offset làm hỏng dữ liệu"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-103",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 103",
    "topic": "ipc-zerocopy",
    "canonId": "c-103",
    "prompt": "So với UDP qua mạng, SOCK_DGRAM trên UDS (Linux) có đặc điểm gì?",
    "choices": [
      "Tin cậy, giữ thứ tự và bảo toàn ranh giới message",
      "Có thể mất gói và đến sai thứ tự như UDP",
      "Không bảo toàn ranh giới message, hoạt động như stream",
      "Bắt buộc connect() trước khi gửi bất kỳ datagram nào"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-104",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 104",
    "topic": "dht-p2p",
    "canonId": "c-104",
    "prompt": "BEP 42 ràng buộc node ID với địa chỉ IP của node nhằm mục đích gì?",
    "choices": [
      "Tăng tốc lookup bằng cách định tuyến theo IP",
      "Hạn chế kẻ tấn công tự chọn ID tùy ý để chiếm vùng key mục tiêu (Sybil/eclipse)",
      "Cho phép node sau NAT nhận kết nối",
      "Mã hóa ID để bảo vệ quyền riêng tư"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-105",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 105",
    "topic": "concurrency-async",
    "canonId": "c-105",
    "prompt": "Handler CPU-bound (nén ảnh) được chuyển từ fixed pool 8 thread sang virtual threads trên máy 8 core. Kết quả dự kiến là gì?",
    "choices": [
      "Throughput gần như không cải thiện vì virtual threads không tăng số core tính toán",
      "Throughput tăng tuyến tính theo số virtual thread tạo ra",
      "Latency giảm mạnh vì virtual thread không cần CPU scheduling",
      "Server lỗi vì virtual thread không chạy được tác vụ CPU-bound"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-106",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 106",
    "topic": "soap-ws",
    "canonId": "c-106",
    "prompt": "Một hệ thống truyền tải file X-quang y tế (dung lượng lớn) qua SOAP Web Service đang gặp vấn đề hiệu năng nghiêm trọng do Base64 encode toàn bộ file trong Body. Giải pháp phù hợp nhất là gì?",
    "choices": [
      "Chuyển toàn bộ hệ thống sang giao thức Telnet để tăng tốc độ truyền file",
      "Tăng kích thước SOAP Header để chứa thêm metadata mô tả file",
      "Nén toàn bộ SOAP Envelope bằng thuật toán ZIP trước khi gửi mà không thay đổi cách encode nội dung",
      "Áp dụng MTOM để truyền dữ liệu nhị phân ở dạng thô, tách biệt khỏi phần XML chính, giảm overhead encode/decode và kích thước truyền tải"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-107",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 107",
    "topic": "tls-security",
    "canonId": "c-107",
    "prompt": "Certificate X.509 của server dùng để làm gì?",
    "choices": [
      "Gắn public key với danh tính (vd domain) và được CA ký để client kiểm chứng",
      "Lưu private key của server để client mã hóa dữ liệu",
      "Chứa khóa phiên dùng cho mã hóa đối xứng",
      "Liệt kê các cipher suite mà server hỗ trợ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-108",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 108",
    "topic": "rmi",
    "canonId": "c-108",
    "prompt": "Một hệ thống giám sát phòng thi trực tuyến dùng RMI: mỗi client (máy sinh viên) đăng ký callback với server giám sát để nhận cảnh báo khi phát hiện gian lận. Nếu một client bị crash đột ngột mà không hủy đăng ký, hệ quả tiềm ẩn nào có thể xảy ra trên server?",
    "choices": [
      "Server có thể giữ tham chiếu stub tới client đã chết, gây lỗi khi cố gắng gọi callback hoặc rò rỉ tài nguyên nếu không có cơ chế dọn dẹp phù hợp",
      "Server sẽ tự động và ngay lập tức xóa toàn bộ dữ liệu giám sát của kỳ thi",
      "RMI Registry sẽ từ chối mọi kết nối mới từ các client còn lại",
      "Hệ thống sẽ tự động chuyển sang giao thức REST để tránh lỗi"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-109",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 109",
    "topic": "dht-p2p",
    "canonId": "c-109",
    "prompt": "Thiết kế lưu trữ dữ liệu phi tập trung trên DHT cho demo. Chọn các quyết định đúng.",
    "choices": [
      "Mã hóa phía client trước khi lưu vì node lưu trữ không đáng tin",
      "Nhân bản tới k node gần nhất và republish định kỳ để chịu churn",
      "Dùng content hash làm key để phát hiện dữ liệu bị sửa đổi",
      "Cho phép mọi node ghi đè value của key bất kỳ mà không cần chữ ký"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-110",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 110",
    "topic": "iouring-buffers",
    "canonId": "c-110",
    "prompt": "Ring buffer SPSC khai báo head (consumer cập nhật) và tail (producer cập nhật) liền nhau trong cùng struct; throughput thấp bất thường khi hai tiến trình chạy trên hai core. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "Thiếu mutex cho head và tail; cần thêm mutex",
      "Ring buffer quá nhỏ; cần tăng gấp đôi dung lượng",
      "Hai core dùng chung page; cần chuyển sang huge page",
      "False sharing do head và tail chung cache line; đệm/căn chỉnh để mỗi biến ở cache line 64 byte riêng"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-111",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 111",
    "topic": "tcp-congestion",
    "canonId": "c-111",
    "prompt": "Fast retransmit kích hoạt việc gửi lại gói khi nào?",
    "choices": [
      "Khi RTO hết hạn hai lần liên tiếp",
      "Khi receiver gửi gói FIN",
      "Khi RTT đo được vượt quá SRTT",
      "Khi nhận 3 duplicate ACK cho cùng một seq, không cần chờ timeout"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-112",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 112",
    "topic": "soap-ws",
    "canonId": "c-112",
    "prompt": "Phương pháp phát triển nào trong JAX-WS bắt đầu từ việc viết mã Java (annotate class), sau đó tự động sinh ra WSDL tương ứng?",
    "choices": [
      "Bottom-up (Java-first)",
      "Top-down (WSDL-first)",
      "Middle-out development",
      "Contract-last generation duy nhất khả thi"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-113",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 113",
    "topic": "ipc-zerocopy",
    "canonId": "c-113",
    "prompt": "Thiết kế daemon hệ thống nhận lệnh quản trị qua UDS thay cho TCP localhost. Chọn các quyết định đúng.",
    "choices": [
      "Đặt socket trong thư mục chỉ group quản trị truy cập được",
      "Kiểm tra UID của peer bằng SO_PEERCRED trước khi thực thi lệnh",
      "Dùng abstract namespace để tận dụng phân quyền bằng chmod",
      "Khi khởi động, thử connect file socket cũ; nếu ECONNREFUSED thì unlink rồi bind"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-114",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 114",
    "topic": "ipc-zerocopy",
    "canonId": "c-114",
    "prompt": "Proxy cục bộ chuyển dữ liệu từ socket A sang socket B. Dùng splice() qua một pipe trung gian mang lại lợi ích gì?",
    "choices": [
      "Mã hóa dữ liệu trong kernel trước khi chuyển",
      "Cho phép chuyển dữ liệu giữa hai máy khác nhau",
      "Tự động nén dữ liệu để giảm băng thông",
      "Chuyển dữ liệu ngay trong kernel, tránh sao chép vào buffer ở user space"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-115",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 115",
    "topic": "load-balancing",
    "canonId": "c-115",
    "prompt": "Health check TCP connect luôn thành công nhưng ứng dụng trả HTTP 500 cho mọi request. Cách khắc phục là gì?",
    "choices": [
      "Tăng interval của health check",
      "Giảm timeout kết nối TCP",
      "Dùng HTTP health check kiểm tra mã trạng thái của endpoint thực tế",
      "Chuyển sang thuật toán round-robin"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-116",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 116",
    "topic": "reliable-udp",
    "canonId": "c-116",
    "prompt": "Đường ACK (receiver → sender) mất 30% gói trong khi đường dữ liệu ổn định. Chọn các biện pháp phù hợp.",
    "choices": [
      "Chuyển sang Stop-and-Wait để mỗi ACK được xác nhận riêng",
      "Dùng cumulative ACK để ACK sau bù cho ACK bị mất trước đó",
      "Dùng SACK lặp lại các khối đã nhận để mất một ACK không làm mất thông tin",
      "Receiver gửi lại ACK trạng thái hiện tại định kỳ khi không có dữ liệu mới"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-117",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 117",
    "topic": "ipc-zerocopy",
    "canonId": "c-117",
    "prompt": "socketpair(AF_UNIX, SOCK_STREAM, 0, sv) tạo ra gì?",
    "choices": [
      "Một cặp socket đã kết nối sẵn, giao tiếp hai chiều, thường dùng trước fork()",
      "Một cặp socket lắng nghe trên hai đường dẫn khác nhau",
      "Hai đầu đọc/ghi một chiều giống pipe()",
      "Một socket server và một socket client chưa kết nối"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-118",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 118",
    "topic": "streaming-backpressure",
    "canonId": "c-118",
    "prompt": "Trong Netty, Channel.isWritable() trả về false nghĩa là gì và handler nên làm gì?",
    "choices": [
      "Kết nối đã đóng; handler nên tạo kết nối mới",
      "Socket bị lỗi checksum; handler nên gửi lại",
      "Channel đang ở chế độ chỉ đọc; handler nên đổi sang UDP",
      "Outbound buffer đã vượt high water mark; handler nên ngừng ghi và chờ sự kiện channelWritabilityChanged"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-119",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 119",
    "topic": "rmi",
    "canonId": "c-119",
    "prompt": "Giới hạn cố hữu nào của RMI khiến nó khó phù hợp cho các hệ thống cần giao tiếp giữa nhiều ngôn ngữ lập trình khác nhau?",
    "choices": [
      "RMI không hỗ trợ truyền bất kỳ kiểu dữ liệu phức tạp nào",
      "RMI không thể chạy trên hệ điều hành Linux",
      "RMI phụ thuộc chặt vào cơ chế serialization của Java, chỉ hoạt động tốt giữa các thành phần viết bằng Java",
      "RMI yêu cầu tất cả client và server phải cùng nằm trên một máy vật lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-120",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 120",
    "topic": "tcp-congestion",
    "canonId": "c-120",
    "prompt": "Thiết kế môi trường mô phỏng so sánh Reno, CUBIC và BBR. Chọn các thực hành đúng.",
    "choices": [
      "Dùng tbf/htb (hoặc netem rate) tạo bottleneck băng thông, kết hợp netem delay",
      "Dùng iperf3 -C để chọn thuật toán cho từng lần đo",
      "Chỉ cần netem loss 0% và không giới hạn băng thông là đủ tạo nghẽn",
      "Chạy ping song song để đo RTT dưới tải và quan sát bufferbloat"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-121",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 121",
    "topic": "rmi",
    "canonId": "c-121",
    "prompt": "Message queue như Kafka hoặc RabbitMQ khác biệt cơ bản với RMI ở điểm nào?",
    "choices": [
      "Message queue chỉ hoạt động trong cùng một tiến trình duy nhất",
      "Message queue hỗ trợ giao tiếp bất đồng bộ qua hàng đợi tin nhắn, trong khi RMI thường theo mô hình đồng bộ gọi-chờ trả lời",
      "RMI hỗ trợ giao tiếp bất đồng bộ tốt hơn bất kỳ message queue nào",
      "Message queue không thể dùng để giao tiếp giữa các dịch vụ khác nhau"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-122",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 122",
    "topic": "rmi",
    "canonId": "c-122",
    "prompt": "Một công ty đang vận hành hệ thống lõi bằng RMI thuần Java, nay muốn tích hợp thêm các dịch vụ viết bằng Python và Node.js. Chiến lược hợp lý nhất là gì?",
    "choices": [
      "Buộc toàn bộ dịch vụ Python và Node.js phải được viết lại hoàn toàn bằng Java để tương thích RMI",
      "Dần chuyển đổi hoặc bọc (wrap) các dịch vụ RMI hiện có bằng lớp giao tiếp trung gian như REST hoặc gRPC để các ngôn ngữ khác có thể tương tác dễ dàng",
      "Giữ nguyên RMI và yêu cầu Python, Node.js tự triển khai lại giao thức RMI từ đầu",
      "Loại bỏ hoàn toàn khả năng giao tiếp giữa các dịch vụ vì không thể tích hợp đa ngôn ngữ"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-123",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 123",
    "topic": "tcp-congestion",
    "canonId": "c-123",
    "prompt": "Thuật toán congestion control mặc định trên phần lớn Linux kernel hiện đại là gì?",
    "choices": [
      "Reno",
      "CUBIC",
      "BBR",
      "Vegas"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-124",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 124",
    "topic": "email-protocols",
    "canonId": "c-124",
    "prompt": "Thiết kế email server demo có thể vận hành an toàn. Chọn các quyết định đúng.",
    "choices": [
      "Yêu cầu TLS trước khi cho phép AUTH trên port submission",
      "Lưu mật khẩu người dùng dạng plaintext để dễ đối chiếu",
      "Giới hạn tốc độ và tạm khóa sau nhiều lần đăng nhập sai",
      "Ký DKIM thư gửi đi và công bố bản ghi SPF, DMARC cho domain"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-125",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 125",
    "topic": "reliable-udp",
    "canonId": "c-125",
    "prompt": "Receiver nhận gói DATA seq = 5, nhưng gói này đã được nhận và giao cho ứng dụng trước đó. Xử lý đúng là gì?",
    "choices": [
      "Bỏ dữ liệu trùng nhưng vẫn gửi lại ACK, vì ACK trước có thể đã bị mất",
      "Bỏ dữ liệu và không gửi ACK để tránh tạo thêm lưu lượng",
      "Giao lại dữ liệu cho ứng dụng để đảm bảo không mất thông tin",
      "Gửi NACK để sender dừng retransmit gói 5"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-126",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 126",
    "topic": "icmp-multicast",
    "canonId": "c-126",
    "prompt": "Receiver trên Linux muốn nhận dữ liệu của nhóm 239.1.1.1 port 5000. Chọn các bước cần thiết.",
    "choices": [
      "Tạo UDP socket và bind vào port 5000",
      "Gửi một gói tới 239.1.1.1 để router ghi nhận",
      "Gọi setsockopt IP_ADD_MEMBERSHIP với địa chỉ nhóm và interface",
      "Đặt IP_MULTICAST_TTL lớn hơn 1 trên socket nhận"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-127",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 127",
    "topic": "tcp-congestion",
    "canonId": "c-127",
    "prompt": "Tham số K trong công thức CUBIC có ý nghĩa gì?",
    "choices": [
      "Hệ số tăng tuyến tính mỗi RTT",
      "Số duplicate ACK cần để giảm cwnd",
      "Thời gian để cwnd tăng trở lại Wmax nếu không có mất gói",
      "Kích thước cwnd tối thiểu sau khi mất gói"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-128",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 128",
    "topic": "ipc-zerocopy",
    "canonId": "c-128",
    "prompt": "eventfd trên Linux thường được dùng trong IPC tốc độ cao để làm gì?",
    "choices": [
      "Truyền khối dữ liệu lớn giữa các tiến trình",
      "Làm cơ chế thông báo nhẹ (bộ đếm 64 bit) có thể chờ bằng epoll",
      "Tạo vùng shared memory ẩn danh",
      "Ghi log sự kiện của kernel ra file"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-129",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 129",
    "topic": "tcp-congestion",
    "canonId": "c-129",
    "prompt": "Link 10 Gbps, RTT 50 ms. Ứng dụng setsockopt SO_RCVBUF = 4 MB nhưng throughput vẫn thấp; net.core.rmem_max = 212992. Nguyên nhân và cách xử lý là gì?",
    "choices": [
      "TCP không hỗ trợ buffer lớn hơn 1 MB; cần chuyển sang UDP",
      "Nagle algorithm giới hạn throughput; bật TCP_NODELAY",
      "Giá trị bị giới hạn bởi rmem_max; cần nâng rmem_max hoặc để autotuning với tcp_rmem max ≥ BDP (~62,5 MB)",
      "MTU quá nhỏ; cần bật jumbo frame là đủ"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-130",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 130",
    "topic": "icmp-multicast",
    "canonId": "c-130",
    "prompt": "Ping tới server X báo 100% packet loss, nhưng curl https://X trả về trang web bình thường. Giải thích hợp lý nhất là gì?",
    "choices": [
      "Firewall/security group chặn ICMP Echo trong khi cho phép TCP 443",
      "Host X đang down, curl nhận nội dung từ cache cục bộ",
      "TTL mặc định của ping nhỏ hơn TCP nên gói hết hạn giữa đường",
      "ICMP có MTU nhỏ hơn TCP nên Echo Request bị router drop"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-131",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 131",
    "topic": "concurrency-async",
    "canonId": "c-131",
    "prompt": "Khi server thread-per-connection (platform thread) phải giữ 10.000 kết nối đồng thời, chi phí nào đáng kể nhất?",
    "choices": [
      "Bộ nhớ stack cho mỗi thread và chi phí context switching của hệ điều hành",
      "Chi phí tính checksum TCP cho mỗi kết nối",
      "Chi phí phân giải DNS cho từng client",
      "Chi phí cấp phát port nguồn cho mỗi kết nối đến"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-132",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 132",
    "topic": "ipc-zerocopy",
    "canonId": "c-132",
    "prompt": "So với read() vào buffer, mmap mang lại những lợi ích nào?",
    "choices": [
      "Luôn nhanh hơn read() trong mọi kịch bản",
      "Tránh sao chép dữ liệu từ page cache sang buffer ở user space",
      "Nhiều tiến trình map cùng file dùng chung các trang vật lý trong page cache",
      "Không bao giờ phát sinh page fault"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-133",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 133",
    "topic": "rmi",
    "canonId": "c-133",
    "prompt": "Những đặc điểm nào sau đây là hạn chế cố hữu của kiến trúc RMI truyền thống?",
    "choices": [
      "Chỉ hỗ trợ giao tiếp giữa các ứng dụng viết bằng Java",
      "Phụ thuộc vào cơ chế serialization của Java nên khó tương tác với hệ thống không phải Java",
      "Không thể hoạt động qua mạng Internet trong bất kỳ trường hợp nào",
      "Yêu cầu client và server cùng biết về Remote interface"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-134",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 134",
    "topic": "icmp-multicast",
    "canonId": "c-134",
    "prompt": "RTT hiển thị trong kết quả ping được đo như thế nào?",
    "choices": [
      "Thời gian từ lúc gửi Echo Request đến lúc nhận Echo Reply tương ứng",
      "Thời gian truyền một chiều từ nguồn tới đích",
      "Thời gian router cuối cùng xử lý gói Echo Request",
      "Thời gian phân giải DNS cộng thời gian gửi gói đầu tiên"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-135",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 135",
    "topic": "icmp-multicast",
    "canonId": "c-135",
    "prompt": "Dải địa chỉ IPv4 dành cho multicast là gì?",
    "choices": [
      "224.0.0.0/4 (224.0.0.0 – 239.255.255.255)",
      "240.0.0.0/4 (240.0.0.0 – 255.255.255.255)",
      "192.168.0.0/16",
      "169.254.0.0/16"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-136",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 136",
    "topic": "streaming-backpressure",
    "canonId": "c-136",
    "prompt": "Pipeline xử lý giao dịch thanh toán không được phép mất dữ liệu khi quá tải. Chiến lược nào phù hợp?",
    "choices": [
      "Drop giao dịch mới nhất khi buffer đầy",
      "Sampling, chỉ xử lý 1/10 số giao dịch",
      "Làm chậm/chặn producer hoặc đệm bền vững (vd Kafka) thay vì bỏ dữ liệu",
      "Conflation, chỉ giữ giao dịch mới nhất của mỗi tài khoản"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-137",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 137",
    "topic": "ipc-zerocopy",
    "canonId": "c-137",
    "prompt": "Gọi channel.map(READ_WRITE, 0, 1 GB) trên một file đang rỗng. Điều gì xảy ra?",
    "choices": [
      "Ném IOException vì file rỗng",
      "File được mở rộng tới 1 GB để khớp vùng ánh xạ",
      "Chỉ map được 0 byte",
      "JVM cấp 1 GB trên heap thay cho file"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-138",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 138",
    "topic": "tcp-congestion",
    "canonId": "c-138",
    "prompt": "Sinh viên chạy tc qdisc add dev eth0 root netem delay 50ms loss 1% (không giới hạn băng thông) và thấy Reno, CUBIC, BBR không có khác biệt về bufferbloat. Vấn đề của thí nghiệm là gì?",
    "choices": [
      "netem không hỗ trợ TCP, chỉ hoạt động với UDP",
      "Loss 1% quá nhỏ để các thuật toán phản ứng",
      "Không có bottleneck băng thông và hàng đợi hữu hạn, nên không tạo ra nghẽn thực sự để so sánh",
      "Delay 50 ms khiến BBR không đo được RTprop"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-139",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 139",
    "topic": "load-balancing",
    "canonId": "c-139",
    "prompt": "Rendezvous hashing (Highest Random Weight) chọn node cho một key như thế nào?",
    "choices": [
      "Tính hash(key, node) cho mọi node và chọn node có giá trị lớn nhất",
      "Chọn node có ID gần key nhất theo XOR",
      "Chọn node kế tiếp theo chiều kim đồng hồ trên vòng",
      "Chọn node có tải hiện tại thấp nhất"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-140",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 140",
    "topic": "dht-p2p",
    "canonId": "c-140",
    "prompt": "Demo cài đặt RPC DHT trên UDP. Thiết kế nào cần thiết để ghép đúng request và response?",
    "choices": [
      "Gắn transaction ID cho mỗi RPC, kèm timeout và retry có giới hạn",
      "Dùng chung một port nguồn cố định là đủ để ghép cặp",
      "Chờ response theo thứ tự gửi vì UDP đảm bảo thứ tự",
      "Mở kết nối TCP riêng cho mỗi RPC"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-141",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 141",
    "topic": "concurrency-async",
    "canonId": "c-141",
    "prompt": "await asyncio.gather(a(), b(), c()), mỗi coroutine chỉ await asyncio.sleep(1). Tổng thời gian xấp xỉ bao nhiêu?",
    "choices": [
      "Khoảng 1 giây",
      "Khoảng 3 giây",
      "Gần 0 giây",
      "Khoảng 2 giây"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-142",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 142",
    "topic": "tls-security",
    "canonId": "c-142",
    "prompt": "Full handshake của TLS 1.3 cần bao nhiêu RTT trước khi client gửi được dữ liệu ứng dụng?",
    "choices": [
      "2-RTT",
      "1-RTT",
      "3-RTT",
      "Luôn là 0-RTT"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-143",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 143",
    "topic": "tls-security",
    "canonId": "c-143",
    "prompt": "TLS cung cấp những đảm bảo bảo mật chính nào cho kết nối?",
    "choices": [
      "Bảo mật dữ liệu, toàn vẹn dữ liệu và xác thực đầu cuối",
      "Nén dữ liệu, cân bằng tải và cache",
      "Chống mất gói, sắp xếp thứ tự và kiểm soát nghẽn",
      "Ẩn địa chỉ IP nguồn và đích của hai bên"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-144",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 144",
    "topic": "load-balancing",
    "canonId": "c-144",
    "prompt": "Một backend liên tục dao động healthy/unhealthy mỗi vài giây; log cho thấy GC pause khoảng 1,5 s trong khi health check timeout 1 s, fall = 1. Cách xử lý phù hợp là gì?",
    "choices": [
      "Giảm interval health check xuống 100 ms",
      "Chuyển sang IP hash để giữ client ổn định",
      "Gỡ hẳn backend khỏi pool",
      "Tăng timeout và ngưỡng fall/rise để có hysteresis, đồng thời tối ưu GC của backend"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-145",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 145",
    "topic": "tls-security",
    "canonId": "c-145",
    "prompt": "Forward secrecy trong TLS có nghĩa là gì?",
    "choices": [
      "Client luôn gửi dữ liệu trước server",
      "Khóa phiên được dùng lại cho các phiên sau",
      "Certificate được gia hạn tự động trước khi hết hạn",
      "Lộ private key dài hạn của server không giúp giải mã các phiên đã ghi lại trước đó"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-146",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 146",
    "topic": "game-server",
    "canonId": "c-146",
    "prompt": "Tick rate của game server là gì?",
    "choices": [
      "Số lần mỗi giây server cập nhật mô phỏng thế giới game",
      "Số gói tin client gửi lên mỗi giây",
      "Số người chơi tối đa trong một trận",
      "Tần số làm mới màn hình của client"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-147",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 147",
    "topic": "soap-ws",
    "canonId": "c-147",
    "prompt": "So sánh việc dùng WS-ReliableMessaging trong SOAP với việc dùng message queue (như Kafka/RabbitMQ) để đảm bảo tin cậy trong giao tiếp phân tán, nhận định nào chính xác nhất?",
    "choices": [
      "WS-ReliableMessaging và message queue hoàn toàn giống nhau về mô hình giao tiếp và luôn có thể thay thế nhau trực tiếp",
      "Message queue không thể đảm bảo tính tin cậy hoặc thứ tự thông điệp trong bất kỳ trường hợp nào",
      "WS-ReliableMessaging đảm bảo tin cậy ở mức giao thức SOAP giữa hai endpoint cụ thể, trong khi message queue cung cấp mô hình publish-subscribe/queue linh hoạt hơn với khả năng giải kết nối producer-consumer tốt hơn",
      "WS-ReliableMessaging luôn có hiệu năng vượt trội hơn mọi giải pháp message queue hiện đại"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-148",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 148",
    "topic": "iouring-buffers",
    "canonId": "c-148",
    "prompt": "So với file server dùng thread pool gọi read() blocking, io_uring có lợi thế gì?",
    "choices": [
      "Không cần đến kernel",
      "Xử lý nhiều I/O đồng thời với ít thread, giảm context switch và bộ nhớ stack",
      "Tự động cache toàn bộ file trong RAM",
      "Không cần xử lý lỗi I/O"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-149",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 149",
    "topic": "concurrency-async",
    "canonId": "c-149",
    "prompt": "Thread A khóa sessionMap rồi khóa logFile; thread B khóa logFile rồi khóa sessionMap. Server thỉnh thoảng treo. Cách khắc phục đúng bản chất là gì?",
    "choices": [
      "Thống nhất thứ tự lấy khóa cho mọi thread",
      "Tăng số worker thread trong pool",
      "Đổi các đối tượng khóa sang volatile",
      "Gọi Thread.yield() trước khi lấy khóa thứ hai"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-150",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 150",
    "topic": "db-pool",
    "canonId": "c-150",
    "prompt": "Pool tự viết tạo 50 kết nối cùng lúc khi khởi động, mỗi kết nối hết hạn đúng 30 phút. Cứ mỗi 30 phút latency lại tăng vọt. Cách sửa đúng là gì?",
    "choices": [
      "Tăng lifetime lên 24 giờ để giảm tần suất",
      "Tắt hoàn toàn cơ chế hết hạn kết nối",
      "Giảm pool xuống 10 kết nối",
      "Thêm jitter ngẫu nhiên vào lifetime và thay thế kết nối dần dần thay vì đồng loạt"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-151",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 151",
    "topic": "db-pool",
    "canonId": "c-151",
    "prompt": "Vì sao nên khởi tạo sẵn kết nối (warm-up) trước khi instance nhận traffic?",
    "choices": [
      "Để DB tạo index trước",
      "Tránh request đầu tiên phải chịu chi phí thiết lập kết nối (cold start latency)",
      "Để giảm max_connections của DB",
      "Để vô hiệu hóa connection validation"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-152",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 152",
    "topic": "load-balancing",
    "canonId": "c-152",
    "prompt": "Ring có 3 node, mỗi node một vị trí ngẫu nhiên; một node nhận tới 60% số key. Cách khắc phục phù hợp nhất là gì?",
    "choices": [
      "Đổi hàm băm sang MD5",
      "Gán cho mỗi node nhiều vnode để các đoạn trên vòng nhỏ và đều hơn",
      "Chuyển sang hash(key) mod 3",
      "Tăng replication factor lên 3"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-153",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 153",
    "topic": "rmi",
    "canonId": "c-153",
    "prompt": "Một hệ thống xử lý đơn hàng thương mại điện tử cần đảm bảo không mất đơn hàng ngay cả khi dịch vụ xử lý thanh toán tạm thời quá tải. Lựa chọn kiến trúc nào phù hợp hơn RMI trong tình huống này?",
    "choices": [
      "Sử dụng RMI với lời gọi đồng bộ trực tiếp tới dịch vụ thanh toán và chấp nhận mất đơn hàng nếu quá tải",
      "Sử dụng message queue để đưa đơn hàng vào hàng đợi bền vững, cho phép xử lý bất đồng bộ và tái thử khi dịch vụ thanh toán khôi phục",
      "Tăng gấp đôi cổng RMI Registry để tăng khả năng chịu tải",
      "Loại bỏ hoàn toàn Remote interface để giảm độ trễ xử lý"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-154",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 154",
    "topic": "rmi",
    "canonId": "c-154",
    "prompt": "Cơ chế thu hồi vùng nhớ cho các remote object không còn được client nào tham chiếu tới được gọi là gì?",
    "choices": [
      "Remote Memory Compaction",
      "Distributed Garbage Collection (DGC)",
      "Stub Recycling",
      "Lazy Object Loading"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-155",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 155",
    "topic": "db-pool",
    "canonId": "c-155",
    "prompt": "Ứng dụng autoscale lên 300 instance, mỗi instance pool 10 kết nối, khiến database quá tải kết nối. Chọn các giải pháp đúng.",
    "choices": [
      "Dùng pooler/proxy tập trung (PgBouncer, RDS Proxy) để ghép nhiều client vào ít kết nối DB",
      "Tăng max_connections của DB lên 10.000 mà không cần điều chỉnh khác",
      "Tăng pool mỗi instance lên 100 để giảm thời gian chờ",
      "Giảm pool mỗi instance xuống mức concurrency thực tế của instance (vd 2–5)"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-156",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 156",
    "topic": "icmp-multicast",
    "canonId": "c-156",
    "prompt": "Client gửi UDP datagram tới port 9999 của server nhưng không có tiến trình nào bind port này. Server phản hồi thông điệp ICMP nào?",
    "choices": [
      "Type 3, Code 3 (Port Unreachable)",
      "Type 3, Code 1 (Host Unreachable)",
      "Type 11, Code 0 (TTL Exceeded)",
      "Type 12, Code 0 (Parameter Problem)"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-157",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 157",
    "topic": "concurrency-async",
    "canonId": "c-157",
    "prompt": "Nhiều consumer chạy vòng lặp if (!queue.isEmpty()) { msg = queue.take(); ... }. Thỉnh thoảng một consumer bị chặn mãi dù hệ thống sắp tắt. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "take() có lỗi khi gọi từ nhiều thread",
      "isEmpty() luôn trả về sai giá trị",
      "Check-then-act không atomic: consumer khác đã lấy mất phần tử; dùng poll(timeout) trực tiếp và kiểm tra cờ dừng",
      "Hàng đợi bị hỏng khi có nhiều consumer"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-158",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 158",
    "topic": "icmp-multicast",
    "canonId": "c-158",
    "prompt": "Trong Java NIO, receiver join channel SSM như thế nào?",
    "choices": [
      "MulticastSocket.joinGroup(group) rồi lọc nguồn trong ứng dụng",
      "DatagramChannel.connect(source) rồi gọi join(group)",
      "DatagramChannel.join(group, networkInterface, source), trả về MembershipKey",
      "MulticastSocket.setTimeToLive() kèm địa chỉ nguồn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-159",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 159",
    "topic": "quic-http3",
    "canonId": "c-159",
    "prompt": "Link 100 Mbps, RTT 100 ms, nhưng server đặt initial_max_stream_data = 64 KB và không tăng. Throughput tối đa của một stream xấp xỉ bao nhiêu và cách khắc phục là gì?",
    "choices": [
      "Khoảng 100 Mbps; không cần khắc phục",
      "Khoảng 50 Mbps; tăng số stream lên 2",
      "Khoảng 5 Mbps; tăng cửa sổ flow control stream/kết nối ≥ BDP (~1,25 MB) hoặc dùng auto-tuning",
      "Khoảng 0,5 Mbps; chuyển sang TCP"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-160",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 160",
    "topic": "ipc-zerocopy",
    "canonId": "c-160",
    "prompt": "So sánh MemorySegment (FFM API) với MappedByteBuffer. Chọn các phát biểu đúng.",
    "choices": [
      "MemorySegment cũng giới hạn 2 GB như ByteBuffer",
      "MemorySegment chỉ hoạt động với bộ nhớ trên heap",
      "MemorySegment hỗ trợ offset 64-bit, truy cập vùng map rất lớn",
      "Arena kiểm soát vòng đời; truy cập sau khi đóng bị chặn bằng exception thay vì crash"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-161",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 161",
    "topic": "reliable-udp",
    "canonId": "c-161",
    "prompt": "Cơ chế ARQ nào gửi một gói rồi chờ ACK của gói đó mới gửi gói tiếp theo?",
    "choices": [
      "Go-Back-N",
      "Stop-and-Wait",
      "Selective Repeat",
      "Fast Retransmit"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-162",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 162",
    "topic": "streaming-backpressure",
    "canonId": "c-162",
    "prompt": "Adaptive concurrency limit (giới hạn đồng thời thích ứng) hoạt động theo nguyên tắc nào?",
    "choices": [
      "Đặt cố định số request đồng thời bằng số core CPU",
      "Cho phép số request đồng thời không giới hạn",
      "Tự điều chỉnh số request đồng thời dựa trên độ trễ đo được, tăng dần khi ổn định và giảm khi độ trễ tăng",
      "Chỉ giới hạn theo dung lượng bộ nhớ trống"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-163",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 163",
    "topic": "load-balancing",
    "canonId": "c-163",
    "prompt": "Chọn các phát biểu đúng về outlier detection (passive, kiểu Envoy).",
    "choices": [
      "Backend đã bị loại sẽ không bao giờ quay lại pool",
      "Có thể loại toàn bộ backend cùng lúc mà không có giới hạn",
      "Loại tạm backend sau N lỗi 5xx liên tiếp, thời gian loại tăng dần nếu tái phạm",
      "Giới hạn tỉ lệ backend tối đa bị loại để tránh mất toàn bộ năng lực"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-164",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 164",
    "topic": "icmp-multicast",
    "canonId": "c-164",
    "prompt": "Chọn các lợi ích của SSM so với Any-Source Multicast (ASM).",
    "choices": [
      "Không cần Rendezvous Point và cơ chế khám phá nguồn như MSDP",
      "Receiver chỉ nhận dữ liệu từ nguồn đã chọn, hạn chế nguồn lạ",
      "Receiver không cần biết địa chỉ nguồn trước khi join",
      "Không cần router hỗ trợ multicast"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "bs-165",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 165",
    "topic": "iouring-buffers",
    "canonId": "c-165",
    "prompt": "Một thao tác không thể hoàn thành theo kiểu non-blocking (vd buffered read trên đĩa chậm). Chọn các phát biểu đúng.",
    "choices": [
      "Kernel chuyển thao tác sang worker thread io-wq để thực hiện mà ứng dụng không bị chặn",
      "io_uring_enter luôn chặn cho tới khi thao tác đĩa hoàn tất",
      "Số worker io-wq có thể được giới hạn qua IORING_REGISTER_IOWQ_MAX_WORKERS",
      "io_uring chỉ hỗ trợ O_DIRECT, buffered I/O bị từ chối"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-166",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 166",
    "topic": "email-protocols",
    "canonId": "c-166",
    "prompt": "Thư gửi qua mailing list bị người nhận đánh DMARC fail dù domain gốc cấu hình đúng SPF/DKIM. Giải thích và giải pháp phù hợp là gì?",
    "choices": [
      "Mailing list dùng port sai; cần đổi sang 587",
      "Người nhận chặn IPv6; cần gửi qua IPv4",
      "List sửa Subject/footer làm hỏng DKIM và IP list không thuộc SPF của domain gốc; dùng ARC hoặc list viết lại header From",
      "Thư quá lớn; cần nén file đính kèm"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-167",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 167",
    "topic": "ipc-zerocopy",
    "canonId": "c-167",
    "prompt": "So với read()+write(), dùng mmap()+write() để gửi file khác biệt ở điểm nào?",
    "choices": [
      "Không còn context switch nào",
      "Bỏ được một lần sao chép CPU (page cache → user buffer), còn lại 3 lần sao chép",
      "Tăng thêm một lần sao chép DMA",
      "Dữ liệu không đi qua page cache"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-168",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 168",
    "topic": "icmp-multicast",
    "canonId": "c-168",
    "prompt": "Path MTU Discovery (RFC 1191) trên IPv4 hoạt động như thế nào?",
    "choices": [
      "Gửi gói nhỏ dần đến khi mọi router trên đường trả Echo Reply",
      "Gửi gói với DF = 1; router không chuyển tiếp được trả Type 3/Code 4 kèm Next-Hop MTU, nguồn giảm kích thước",
      "Router tự phân mảnh gói và báo MTU về nguồn qua IP option",
      "Nguồn đặt TTL = 1 lần lượt để hỏi MTU của từng hop"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-169",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 169",
    "topic": "rmi",
    "canonId": "c-169",
    "prompt": "Lệnh nào thường được dùng để khởi động RMI Registry như một tiến trình độc lập từ dòng lệnh?",
    "choices": [
      "rmicompile",
      "javac -remote",
      "rmiregistry",
      "rmistart"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-170",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 170",
    "topic": "concurrency-async",
    "canonId": "c-170",
    "prompt": "So sánh thread-per-connection (platform thread) và event-driven NIO. Chọn các nhận định đúng.",
    "choices": [
      "Event-driven luôn có latency thấp hơn ở mọi mức tải",
      "Thread-per-connection cho code tuần tự dễ đọc, stack trace rõ ràng khi debug",
      "Event-driven dùng ít thread nên tốn ít bộ nhớ hơn khi có nhiều kết nối idle",
      "Thread-per-connection không chịu ảnh hưởng của context switching"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-171",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 171",
    "topic": "icmp-multicast",
    "canonId": "c-171",
    "prompt": "Chọn các cặp ánh xạ đúng giữa ICMPv4 và ICMPv6.",
    "choices": [
      "Echo Request: Type 8 ↔ Type 128",
      "Time Exceeded: Type 11 ↔ Type 11",
      "Fragmentation Needed (Type 3/Code 4) ↔ Packet Too Big (Type 2)",
      "Destination Unreachable: Type 3 ↔ Type 1"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-172",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 172",
    "topic": "dht-p2p",
    "canonId": "c-172",
    "prompt": "Sybil attack trong DHT là gì?",
    "choices": [
      "Chặn toàn bộ lưu lượng UDP của mạng",
      "Sửa nội dung chunk trong quá trình truyền",
      "Gửi lượng lớn truy vấn FIND_VALUE tới một node",
      "Kẻ tấn công tạo rất nhiều node ID giả để chiếm tỉ lệ lớn mạng hoặc một vùng ID"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-173",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 173",
    "topic": "ipc-zerocopy",
    "canonId": "c-173",
    "prompt": "Vấn đề unmapping của MappedByteBuffer là gì?",
    "choices": [
      "Mapping bị hủy ngay khi ra khỏi phạm vi biến",
      "Không có API công khai để unmap tức thời; mapping chỉ được giải phóng khi GC thu hồi, gây khó xóa/truncate file (nhất là trên Windows)",
      "Mapping tự hủy sau 60 giây",
      "Mỗi lần gọi get() đều unmap rồi map lại"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-174",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 174",
    "topic": "concurrency-async",
    "canonId": "c-174",
    "prompt": "Handler asyncio gọi requests.get() để truy cập API ngoài; khi API chậm, mọi client đều bị treo. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "requests không hỗ trợ HTTPS; cần đổi sang HTTP",
      "Lời gọi blocking chặn toàn bộ event loop; dùng client async (aiohttp/httpx) hoặc asyncio.to_thread",
      "Event loop thiếu bộ nhớ; cần tăng heap",
      "Thiếu từ khóa global trong handler"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-175",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 175",
    "topic": "game-server",
    "canonId": "c-175",
    "prompt": "Mô hình phân chia theo phòng/trận (room-based) trong game server là gì?",
    "choices": [
      "Mỗi trận chạy như một đơn vị độc lập với state và game loop riêng, có thể đặt trên các server khác nhau",
      "Mọi trận dùng chung một state toàn cục",
      "Mỗi người chơi có một server riêng",
      "Mỗi loại unit chạy trên một server riêng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-176",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 176",
    "topic": "ipc-zerocopy",
    "canonId": "c-176",
    "prompt": "Kỹ thuật kernel bypass như DPDK hoặc AF_XDP đạt hiệu năng cao chủ yếu nhờ đâu?",
    "choices": [
      "Nén gói tin trước khi gửi qua NIC",
      "Tăng kích thước MTU lên 64 KB",
      "Dùng TCP thay vì UDP cho mọi lưu lượng",
      "NIC DMA trực tiếp vào buffer user space (vd UMEM), bỏ qua network stack và các lần sao chép của kernel"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-177",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 177",
    "topic": "load-balancing",
    "canonId": "c-177",
    "prompt": "Chọn các tham số cấu hình quan trọng của active health check.",
    "choices": [
      "Khoảng thời gian giữa các lần kiểm tra (interval)",
      "Thuật toán nén nội dung response",
      "Kích thước MTU của backend",
      "Ngưỡng số lần thất bại/thành công liên tiếp (fall/rise)"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-178",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 178",
    "topic": "game-server",
    "canonId": "c-178",
    "prompt": "Dữ liệu persistent như tiền và vật phẩm của người chơi nên được quản lý thế nào trong kiến trúc scalable?",
    "choices": [
      "Qua một service riêng có transaction; game server gửi kết quả trận và các giao dịch quan trọng ngay khi xảy ra",
      "Chỉ lưu trong bộ nhớ game server đến khi server tắt",
      "Lưu trên client và đồng bộ khi đăng nhập",
      "Ghi vào file log của game server"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-179",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 179",
    "topic": "db-pool",
    "canonId": "c-179",
    "prompt": "Cách viết nào đảm bảo kết nối luôn được trả về pool kể cả khi có exception?",
    "choices": [
      "Gọi close() ở cuối khối try",
      "Dựa vào garbage collector tự trả kết nối",
      "Dùng try-with-resources cho Connection, Statement và ResultSet",
      "Gọi System.exit() khi gặp lỗi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-180",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 180",
    "topic": "soap-ws",
    "canonId": "c-180",
    "prompt": "Vì sao WSDL thường được gọi là \"hợp đồng\" (contract) giữa nhà cung cấp và bên tiêu thụ dịch vụ?",
    "choices": [
      "Vì WSDL là văn bản pháp lý bắt buộc phải có chữ ký điện tử của cả hai bên",
      "Vì WSDL mô tả đầy đủ và chính xác các operation, kiểu dữ liệu, và endpoint mà cả hai bên phải tuân theo khi giao tiếp",
      "Vì WSDL tự động tạo ra hợp đồng thương mại giữa các công ty sử dụng dịch vụ",
      "Vì WSDL chỉ được sử dụng khi có tranh chấp pháp lý giữa client và server"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-181",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 181",
    "topic": "quic-http3",
    "canonId": "c-181",
    "prompt": "QUIC (chạy trên UDP) loại bỏ retransmission ambiguity như thế nào?",
    "choices": [
      "Gửi lại gói với cùng packet number nhưng đánh dấu cờ RETRY",
      "Dùng thuật toán Karn để bỏ qua mọi mẫu RTT",
      "Chỉ đo RTT trên các gói handshake đầu phiên",
      "Mỗi packet number chỉ dùng một lần; dữ liệu gửi lại nằm trong packet có số mới"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-182",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 182",
    "topic": "reliable-udp",
    "canonId": "c-182",
    "prompt": "Chọn các phát biểu đúng về quản lý sequence và window ở receiver.",
    "choices": [
      "Selective Repeat cần không gian sequence ít nhất 2W (W là kích thước window) để không nhầm gói cũ với gói mới",
      "Receiver Go-Back-N buffer gói out-of-order và ACK riêng từng gói",
      "Receiver chỉ giao dữ liệu cho ứng dụng khi đoạn dữ liệu liên tục theo seq",
      "Cumulative ACK chỉ tiến lên khi lỗ hổng seq phía trước được lấp đầy"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-183",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 183",
    "topic": "soap-ws",
    "canonId": "c-183",
    "prompt": "Trong WS-Addressing, thành phần nào dùng để mô tả một tham chiếu đầy đủ tới một endpoint, bao gồm địa chỉ và các tham số bổ sung?",
    "choices": [
      "Endpoint Reference (EPR)",
      "SOAP Fault Code",
      "WSDL Binding",
      "UDDI Business Entity"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-184",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 184",
    "topic": "email-protocols",
    "canonId": "c-184",
    "prompt": "Khi gửi thư báo lỗi (bounce/DSN), MTA dùng MAIL FROM: (reverse-path rỗng) nhằm mục đích gì?",
    "choices": [
      "Tránh vòng lặp bounce vô hạn vì không có địa chỉ nào để bounce ngược lại",
      "Ẩn danh tính của server gửi",
      "Bỏ qua kiểm tra kích thước thư",
      "Yêu cầu người nhận xác nhận đã đọc"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-185",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 185",
    "topic": "email-protocols",
    "canonId": "c-185",
    "prompt": "Kẻ MITM xóa dòng STARTTLS khỏi phản hồi EHLO, khiến client tiếp tục gửi thư dạng rõ. Biện pháp đúng là gì?",
    "choices": [
      "Tăng timeout của phiên SMTP",
      "Bắt buộc TLS: client submission từ chối gửi nếu không có TLS (hoặc dùng port 465), giữa các MTA dùng MTA-STS/DANE",
      "Mã hóa nội dung thư bằng base64",
      "Chuyển từ EHLO về HELO"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-186",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 186",
    "topic": "quic-http3",
    "canonId": "c-186",
    "prompt": "Đặc tả chính của QUIC version 1 được IETF chuẩn hóa trong RFC nào?",
    "choices": [
      "RFC 793",
      "RFC 8446",
      "RFC 7540",
      "RFC 9000"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-187",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 187",
    "topic": "db-pool",
    "canonId": "c-187",
    "prompt": "Xây dựng demo DB connection pool kèm performance metrics. Chọn các thiết kế đúng.",
    "choices": [
      "Ghi histogram thời gian acquire và usage, xuất qua Micrometer/Prometheus",
      "Chỉ log tổng số truy vấn mỗi phút là đủ để phát hiện cạn pool",
      "Bật leak detection trong môi trường test để phát hiện kết nối không được trả",
      "Load test tăng dần concurrency, vẽ throughput/latency theo kích thước pool để tìm điểm tối ưu"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-188",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 188",
    "topic": "quic-http3",
    "canonId": "c-188",
    "prompt": "QUIC đảm bảo bảo mật kết nối như thế nào?",
    "choices": [
      "Dùng TLS 1.2 chạy bên trên QUIC như một lớp riêng",
      "Tích hợp TLS 1.3 vào handshake của QUIC, mã hóa mặc định",
      "Không mã hóa, để ứng dụng tự xử lý",
      "Dùng IPsec ở tầng mạng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-189",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 189",
    "topic": "streaming-backpressure",
    "canonId": "c-189",
    "prompt": "Thiết kế backpressure end-to-end cho pipeline: WebSocket ingest → xử lý → ghi DB. Chọn các quyết định đúng.",
    "choices": [
      "Dùng hàng đợi không giới hạn giữa các stage để không bao giờ mất dữ liệu",
      "Khi DB chậm, stage xử lý giảm tốc độ nhận (bounded queue/credit) và lan ngược tới ingest",
      "Ở ingest, khi vẫn quá tải: báo client giảm tốc, drop dữ liệu ít quan trọng hoặc ngắt client vượt quota",
      "Ghi DB theo batch để tăng throughput, có giới hạn thời gian chờ batch để giữ độ trễ"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-190",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 190",
    "topic": "reliable-udp",
    "canonId": "c-190",
    "prompt": "Sender có hàng nghìn gói in-flight, mỗi gói cần timer riêng. Thiết kế nào hiệu quả và dễ mở rộng nhất?",
    "choices": [
      "Tạo một thread sleep(RTO) riêng cho mỗi gói",
      "Dùng một timer chung cho cả window và gửi lại toàn bộ khi hết hạn",
      "Quét tuần tự toàn bộ danh sách gói sau mỗi lần receive()",
      "Lưu deadline trong priority queue, đặt timeout của select/poll theo deadline sớm nhất"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-191",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 191",
    "topic": "db-pool",
    "canonId": "c-191",
    "prompt": "Chọn các phát biểu đúng về vòng đời kết nối trong pool.",
    "choices": [
      "Kết nối được tạo, cho mượn, trả về và cuối cùng bị loại khi hết hạn hoặc hỏng",
      "Mỗi lần borrow, pool đều tạo một kết nối TCP mới",
      "Kết nối đã bị loại khỏi pool được giữ lại để tái sử dụng sau",
      "Pool có thể kiểm tra tính hợp lệ trước khi giao kết nối cho ứng dụng"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-192",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 192",
    "topic": "soap-ws",
    "canonId": "c-192",
    "prompt": "Một đội kỹ thuật quyết định áp dụng đầy đủ WS-Security, WS-Addressing, và WS-ReliableMessaging cho một dịch vụ SOAP nội bộ đơn giản chỉ có một client duy nhất gọi đồng bộ. Nhận định nào sau đây phản ánh đúng nhất về quyết định này?",
    "choices": [
      "Đây là cách tiếp cận bắt buộc và tối ưu tuyệt đối cho mọi loại dịch vụ SOAP, không có ngoại lệ",
      "Việc áp dụng đầy đủ WS-* stack sẽ tự động làm giảm độ trễ xử lý xuống mức tối thiểu",
      "Quyết định này không có bất kỳ ảnh hưởng nào tới độ phức tạp vận hành hay hiệu năng hệ thống",
      "Việc áp dụng đầy đủ bộ WS-* có thể gây phức tạp không cần thiết và tăng overhead xử lý so với lợi ích thực tế mà một kịch bản đơn giản, đồng bộ, một client duy nhất mang lại"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-193",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 193",
    "topic": "tcp-congestion",
    "canonId": "c-193",
    "prompt": "Bottleneck có buffer rất nông (nhỏ hơn BDP), một luồng BBRv1 và một luồng CUBIC chạy chung. Hiện tượng thường quan sát được là gì?",
    "choices": [
      "CUBIC chiếm phần lớn băng thông vì BBR giảm rate mỗi khi mất gói",
      "Hai luồng chia đều băng thông nhờ cùng cơ chế AIMD",
      "BBRv1 chiếm phần lớn băng thông và retransmit nhiều, CUBIC liên tục giảm cwnd do mất gói",
      "Cả hai liên tục rơi về slow start và throughput gần bằng 0"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-194",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 194",
    "topic": "soap-ws",
    "canonId": "c-194",
    "prompt": "SOAP là viết tắt của thuật ngữ nào?",
    "choices": [
      "Service Oriented Access Protocol",
      "Standard Object Application Protocol",
      "Simple Open Application Protocol",
      "Simple Object Access Protocol"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-195",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 195",
    "topic": "concurrency-async",
    "canonId": "c-195",
    "prompt": "Server event-loop một thread chạy 100% trên 1 core trong khi 15 core khác gần như rảnh. Cải tiến nào đúng?",
    "choices": [
      "Chạy N event loop (khoảng bằng số core) và phân phối kết nối cho các loop, vd round-robin hoặc SO_REUSEPORT",
      "Tăng kích thước buffer đọc để giảm số lần gọi read()",
      "Chuyển selector sang blocking mode",
      "Tăng độ ưu tiên thread của event loop lên tối đa"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-196",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 196",
    "topic": "tcp-congestion",
    "canonId": "c-196",
    "prompt": "Thiết kế thí nghiệm đánh giá fairness giữa BBR và CUBIC. Chọn các quyết định đúng.",
    "choices": [
      "Thay đổi kích thước buffer bottleneck (nông/sâu so với BDP) vì kết quả phụ thuộc mạnh vào buffer",
      "Chạy mỗi thử nghiệm 5 giây là đủ vì thuật toán hội tụ ngay lập tức",
      "Cho hai luồng đi qua hai bottleneck khác nhau để tránh ảnh hưởng lẫn nhau",
      "Lặp lại nhiều lần, bỏ qua giai đoạn khởi động, báo cáo trung bình và độ lệch"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-197",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 197",
    "topic": "db-pool",
    "canonId": "c-197",
    "prompt": "Tối ưu tài nguyên kết nối cho hệ thống microservice nhiều instance. Chọn các kỹ thuật đúng.",
    "choices": [
      "Mỗi request tạo HTTP client và pool mới để cô lập lỗi",
      "Bulkhead: pool riêng cho từng dependency để một dependency chậm không chiếm hết tài nguyên",
      "Circuit breaker kết hợp timeout để ngừng chiếm kết nối khi dependency lỗi kéo dài",
      "Giới hạn idle time và lifetime để giải phóng kết nối không dùng và tránh kết nối cũ"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-198",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 198",
    "topic": "db-pool",
    "canonId": "c-198",
    "prompt": "Chọn các metric quan trọng cần theo dõi cho DB connection pool.",
    "choices": [
      "Số kết nối active, idle và pending",
      "Số dòng code của tầng DAO",
      "Dung lượng ổ đĩa trống trên máy client",
      "Phân phối thời gian chờ lấy kết nối và thời gian sử dụng kết nối"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-199",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 199",
    "topic": "icmp-multicast",
    "canonId": "c-199",
    "prompt": "Nguyên lý cốt lõi giúp traceroute phát hiện các router trên đường đi là gì?",
    "choices": [
      "Bật IP Record Route option để mỗi router ghi địa chỉ vào gói",
      "Gửi probe với TTL tăng dần 1, 2, 3... và thu ICMP Time Exceeded từ từng router",
      "Truy vấn bảng định tuyến của từng router qua SNMP",
      "Gửi Echo Request tới broadcast để mọi router trên đường cùng trả lời"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-200",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 200",
    "topic": "concurrency-async",
    "canonId": "c-200",
    "prompt": "Server 8 core xử lý request I/O-bound: mỗi request tính toán 10 ms và chờ backend 90 ms. Theo công thức N = Ncpu × (1 + wait/compute), kích thước pool hợp lý là bao nhiêu?",
    "choices": [
      "8 thread",
      "16 thread",
      "80 thread",
      "800 thread"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-201",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 201",
    "topic": "tcp-congestion",
    "canonId": "c-201",
    "prompt": "TCP Reno (không bật ECN) coi những sự kiện nào là tín hiệu nghẽn?",
    "choices": [
      "RTT đo được tăng dần",
      "Nhận 3 duplicate ACK",
      "Delivery rate đo được giảm",
      "Retransmission timeout (RTO) hết hạn"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-202",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 202",
    "topic": "icmp-multicast",
    "canonId": "c-202",
    "prompt": "Trên Linux, receiver join channel (S,G) bằng socket option nào?",
    "choices": [
      "IP_ADD_MEMBERSHIP với ip_mreq chứa nhóm và interface",
      "IP_ADD_SOURCE_MEMBERSHIP với ip_mreq_source chứa nhóm, interface và nguồn",
      "IP_MULTICAST_IF với địa chỉ nguồn",
      "SO_BINDTODEVICE với địa chỉ nguồn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-203",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 203",
    "topic": "quic-http3",
    "canonId": "c-203",
    "prompt": "Dịch vụ QUIC đặt sau L4 load balancer băm theo 4-tuple. Khi client chuyển mạng (migration), kết nối bị đứt. Giải pháp đúng là gì?",
    "choices": [
      "Tắt connection migration và yêu cầu client kết nối lại",
      "Dùng sticky session theo cookie HTTP",
      "Tăng idle timeout của kết nối",
      "Định tuyến theo Connection ID (vd mã hóa server ID trong CID theo QUIC-LB) thay vì theo 4-tuple"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-204",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 204",
    "topic": "reliable-udp",
    "canonId": "c-204",
    "prompt": "Stop-and-Wait gửi chunk 1250 byte, RTT = 100 ms, bỏ qua thời gian truyền. Throughput tối đa xấp xỉ bao nhiêu?",
    "choices": [
      "100 kbps",
      "1 Mbps",
      "10 Mbps",
      "12,5 kbps"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-205",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 205",
    "topic": "ipc-zerocopy",
    "canonId": "c-205",
    "prompt": "Cơ chế IPC nào thường cho băng thông cao nhất khi trao đổi khối dữ liệu lớn trên cùng host?",
    "choices": [
      "Signal",
      "Anonymous pipe",
      "Unix Domain Socket",
      "Shared memory"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-206",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 206",
    "topic": "db-pool",
    "canonId": "c-206",
    "prompt": "Giá trị mặc định của maximumPoolSize trong HikariCP là bao nhiêu?",
    "choices": [
      "5",
      "20",
      "10",
      "100"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-207",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 207",
    "topic": "streaming-backpressure",
    "canonId": "c-207",
    "prompt": "Chọn các phát biểu đúng về thứ tự và song song trong pipeline nhiều consumer.",
    "choices": [
      "Nhiều consumer lấy từ một hàng đợi FIFO chung vẫn đảm bảo thứ tự hoàn thành toàn cục",
      "Phân vùng theo key giữ thứ tự trong từng key và song song giữa các key",
      "Có thể gắn sequence number rồi sắp xếp lại (resequence) ở stage sau",
      "Key phân bố lệch tạo partition nóng, giới hạn mức song song thực tế"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-208",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 208",
    "topic": "load-balancing",
    "canonId": "c-208",
    "prompt": "Backend phía sau LB proxy chỉ thấy IP nguồn là IP của LB. Cách nào để backend biết IP thật của client?",
    "choices": [
      "Dùng header X-Forwarded-For (L7) hoặc PROXY protocol (L4)",
      "Tắt NAT trên router biên",
      "Bật TCP_NODELAY trên LB",
      "Dùng IP hash để giữ IP client"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-209",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 209",
    "topic": "concurrency-async",
    "canonId": "c-209",
    "prompt": "Khi benchmark so sánh các threading model của web server, chọn các thực hành đúng.",
    "choices": [
      "Warm-up JVM trước khi đo để JIT biên dịch xong code nóng",
      "Chạy load generator trên cùng máy server để loại bỏ độ trễ mạng",
      "Chỉ cần báo cáo throughput trung bình của cả phiên đo",
      "Báo cáo latency percentile (p95, p99) cùng với throughput"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-210",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 210",
    "topic": "streaming-backpressure",
    "canonId": "c-210",
    "prompt": "Producer tự điều chỉnh tốc độ gửi dựa trên độ trễ phản hồi từ consumer. Chiến lược nào giúp hội tụ ổn định quanh năng lực của consumer?",
    "choices": [
      "Luôn gửi tối đa và chỉ dừng khi consumer báo lỗi",
      "Giảm tốc độ về 0 mỗi khi độ trễ tăng nhẹ",
      "AIMD: tăng tuyến tính khi độ trễ ổn định, giảm theo hệ số nhân khi độ trễ/hàng đợi vượt ngưỡng",
      "Tăng gấp đôi tốc độ mỗi giây không giới hạn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-211",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 211",
    "topic": "concurrency-async",
    "canonId": "c-211",
    "prompt": "Handler lưu thông tin user của request vào ThreadLocal nhưng không xóa. Trong thread pool, lỗi nào có thể xảy ra?",
    "choices": [
      "ThreadLocal tự động bị xóa sau mỗi task nên không có lỗi",
      "Request sau chạy trên cùng thread có thể đọc nhầm dữ liệu user của request trước",
      "Mọi thread trong pool chia sẻ cùng một giá trị ThreadLocal",
      "JVM ném IllegalStateException khi thread được tái sử dụng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-212",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 212",
    "topic": "streaming-backpressure",
    "canonId": "c-212",
    "prompt": "Proxy Netty đọc từ client rất nhanh và ghi tới backend chậm; bộ nhớ proxy tăng liên tục. Cách xử lý đúng là gì?",
    "choices": [
      "Tăng high water mark của channel backend lên 1 GB",
      "Gọi flush() sau mỗi lần ghi",
      "Chuyển sang thread pool lớn hơn",
      "Khi channel backend không writable, đặt setAutoRead(false) cho channel client; bật lại khi backend writable trở lại"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-213",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 213",
    "topic": "concurrency-async",
    "canonId": "c-213",
    "prompt": "Server asyncio parse/kiểm tra JSON mất ~50 ms CPU cho mỗi request; khi tải tăng, độ trễ của mọi client tăng vọt. Hướng xử lý đúng là gì?",
    "choices": [
      "Bọc phần xử lý trong async def là đủ để không chặn",
      "Chuyển phần CPU nặng sang ProcessPoolExecutor qua run_in_executor (thread pool ít hiệu quả do GIL) hoặc tối ưu thuật toán",
      "Tăng số kết nối tối đa của server",
      "Gọi await asyncio.sleep(0) trước khi xử lý JSON"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-214",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 214",
    "topic": "iouring-buffers",
    "canonId": "c-214",
    "prompt": "Công cụ benchmark I/O lưu trữ nào hỗ trợ trực tiếp io_uring?",
    "choices": [
      "iperf3",
      "ping",
      "fio với --ioengine=io_uring",
      "traceroute"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-215",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 215",
    "topic": "tls-security",
    "canonId": "c-215",
    "prompt": "Chọn các cipher suite hợp lệ trong TLS 1.3.",
    "choices": [
      "TLS_AES_128_GCM_SHA256",
      "TLS_RSA_WITH_AES_128_CBC_SHA",
      "TLS_ECDHE_RSA_WITH_RC4_128_SHA",
      "TLS_CHACHA20_POLY1305_SHA256"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-216",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 216",
    "topic": "ipc-zerocopy",
    "canonId": "c-216",
    "prompt": "Tiến trình A crash khi đang giữ mutex PTHREAD_PROCESS_SHARED trong shared memory; tiến trình B chờ khóa mãi mãi. Giải pháp đúng là gì?",
    "choices": [
      "B gọi pthread_mutex_destroy() rồi tiếp tục dùng dữ liệu",
      "Đặt timeout cho mmap() để tự giải phóng vùng nhớ",
      "Dùng robust mutex (PTHREAD_MUTEX_ROBUST): B nhận EOWNERDEAD, khôi phục dữ liệu rồi gọi pthread_mutex_consistent()",
      "Khai báo mutex là volatile để B đọc được trạng thái mới"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-217",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 217",
    "topic": "game-server",
    "canonId": "c-217",
    "prompt": "Chọn các lợi ích của việc chạy mỗi phòng game trên một game loop đơn luồng.",
    "choices": [
      "Cần lock cho từng entity để an toàn",
      "Loại bỏ race condition trên state của phòng",
      "Tự động tận dụng toàn bộ core CPU cho một phòng",
      "Thứ tự xử lý sự kiện rõ ràng, dễ tái tạo và debug"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-218",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 218",
    "topic": "iouring-buffers",
    "canonId": "c-218",
    "prompt": "Ứng dụng io_uring chạy trong container nhận lỗi EPERM/ENOSYS khi gọi io_uring_setup. Thiết kế hợp lý là gì?",
    "choices": [
      "Tăng ulimit -n để khắc phục",
      "Phát hiện lỗi/thăm dò tính năng (vd io_uring_get_probe) và fallback sang epoll hoặc thread pool",
      "Thoát chương trình vì không thể chạy",
      "Chạy container với quyền root là đủ trong mọi môi trường"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-219",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 219",
    "topic": "iouring-buffers",
    "canonId": "c-219",
    "prompt": "Ứng dụng cấp pooled ByteBuf trên một thread pool 500 thread (không phải event loop); bộ nhớ pool tăng mãi không giảm. Nguyên nhân và cách xử lý là gì?",
    "choices": [
      "Pool bị leak do GC lỗi; cần đổi GC",
      "Arena quá ít; cần tăng số arena lên 500",
      "Mỗi thread giữ thread-local cache riêng; nên cấp buffer trên event loop hoặc tắt cache cho thread thường (useCacheForAllThreads=false)",
      "Chunk size quá nhỏ; cần tăng lên 1 GB"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-220",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 220",
    "topic": "email-protocols",
    "canonId": "c-220",
    "prompt": "Chọn các phát biểu đúng về xóa thư trong IMAP.",
    "choices": [
      "STORE +FLAGS (\\Deleted) xóa thư vĩnh viễn ngay lập tức",
      "Thư được đặt cờ \\Deleted chỉ bị xóa vĩnh viễn khi EXPUNGE (hoặc CLOSE)",
      "IMAP dùng lệnh DELE giống POP3",
      "UID EXPUNGE (UIDPLUS) chỉ xóa các thư có UID được chỉ định"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-221",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 221",
    "topic": "tcp-congestion",
    "canonId": "c-221",
    "prompt": "So sánh phản ứng của TCP Reno với timeout và với 3 duplicate ACK. Chọn các phát biểu đúng.",
    "choices": [
      "Timeout: cwnd về 1 MSS và bắt đầu lại slow start",
      "3 duplicate ACK: cwnd về 1 MSS giống như timeout",
      "3 duplicate ACK cho thấy các segment phía sau vẫn tới nên nghẽn được coi là nhẹ hơn",
      "Cả hai trường hợp đều đặt ssthresh xấp xỉ một nửa lượng dữ liệu in-flight"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-222",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 222",
    "topic": "db-pool",
    "canonId": "c-222",
    "prompt": "Khi dùng PgBouncer ở chế độ transaction pooling, lưu ý quan trọng là gì?",
    "choices": [
      "Mỗi client được giữ một kết nối server suốt phiên",
      "Kết nối server chỉ gán cho client trong một transaction, nên tính năng mức session (SET, advisory lock, LISTEN, temp table) không đáng tin cậy",
      "Mỗi câu lệnh đều phải bọc trong transaction tường minh",
      "Không thể dùng cùng với pool phía ứng dụng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-223",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 223",
    "topic": "ipc-zerocopy",
    "canonId": "c-223",
    "prompt": "Với sendfile() trên NIC hỗ trợ scatter-gather DMA, dữ liệu được sao chép như thế nào?",
    "choices": [
      "CPU sao chép 2 lần giữa kernel và user space",
      "Dữ liệu được sao chép qua heap của ứng dụng",
      "Dữ liệu đi qua socket buffer bằng 2 lần sao chép CPU",
      "Không có sao chép bởi CPU; chỉ còn 2 lần DMA (đĩa → page cache, page cache → NIC)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-224",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 224",
    "topic": "load-balancing",
    "canonId": "c-224",
    "prompt": "Thuật toán Power of Two Choices (P2C) hoạt động như thế nào?",
    "choices": [
      "Luôn chọn hai backend mạnh nhất và chia đôi request",
      "Gửi mỗi request tới hai backend và lấy phản hồi nhanh hơn",
      "Chọn ngẫu nhiên hai backend và gửi tới backend ít tải hơn",
      "Chỉ dùng hai backend đầu tiên trong danh sách"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-225",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 225",
    "topic": "quic-http3",
    "canonId": "c-225",
    "prompt": "Vì sao HTTP/3 dùng QPACK thay vì HPACK? Chọn các phát biểu đúng.",
    "choices": [
      "QPACK nén tốt hơn HPACK khoảng 10 lần",
      "HPACK giả định header block được xử lý theo thứ tự, gây HOL blocking khi stream đến không theo thứ tự",
      "QPACK dùng các stream encoder/decoder riêng để cập nhật bảng động",
      "QPACK cho phép đánh đổi giữa hiệu quả nén và số stream có thể bị chặn chờ cập nhật bảng"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-226",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 226",
    "topic": "reliable-udp",
    "canonId": "c-226",
    "prompt": "Server file-transfer nhận một gói REQUEST 40 byte từ IP bất kỳ và bắt đầu gửi ngay file 100 MB tới IP nguồn đó. Rủi ro và cách khắc phục đúng là gì?",
    "choices": [
      "Rủi ro tràn sequence number; khắc phục bằng seq 64 bit",
      "Rủi ro mất gói; khắc phục bằng cách tăng RTO",
      "Bị lợi dụng cho reflection/amplification với IP giả mạo; cần handshake token/cookie xác minh địa chỉ trước khi gửi",
      "Rủi ro nghẽn receiver; khắc phục bằng cách giảm chunk size"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-227",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 227",
    "topic": "reliable-udp",
    "canonId": "c-227",
    "prompt": "Sender gửi các gói 1, 2, 3, 4, 5; gói 3 bị mất. Receiver dùng cumulative ACK (next expected) sẽ phản hồi gì khi nhận gói 4 và 5?",
    "choices": [
      "ACK 5 rồi ACK 6",
      "ACK 3 lặp lại hai lần (duplicate ACK)",
      "ACK 4 rồi ACK 5",
      "Không gửi ACK nào cho đến khi nhận được gói 3"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-228",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 228",
    "topic": "rmi",
    "canonId": "c-228",
    "prompt": "Những nguyên nhân nào có thể khiến việc truyền tham số trong một lời gọi RMI thất bại?",
    "choices": [
      "Client và server sử dụng cùng phiên bản của Remote interface",
      "Đối tượng tham số không implement Serializable và cũng không phải remote object",
      "Kiểu dữ liệu tham số là kiểu nguyên thủy như int hoặc boolean",
      "Lớp của đối tượng tham số không có sẵn trên classpath của phía nhận"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-229",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 229",
    "topic": "concurrency-async",
    "canonId": "c-229",
    "prompt": "SynchronousQueue có đặc điểm gì?",
    "choices": [
      "Không có dung lượng lưu trữ; put() chờ cho đến khi một consumer take() phần tử đó (handoff trực tiếp)",
      "Lưu tối đa một phần tử và ghi đè khi có phần tử mới",
      "Giống ArrayBlockingQueue với capacity mặc định 16",
      "Chỉ cho phép một producer và một consumer"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-230",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 230",
    "topic": "icmp-multicast",
    "canonId": "c-230",
    "prompt": "Raw socket ICMP nhận bản sao của mọi gói ICMP tới host. Chương trình ping cần làm gì để lọc đúng reply của chính nó?",
    "choices": [
      "Chỉ xử lý gói có Type = 0 (Echo Reply)",
      "Chỉ nhận gói có TTL bằng đúng TTL đã gửi",
      "Bind raw socket vào một port riêng để kernel lọc reply",
      "So khớp Identifier với giá trị riêng của tiến trình (vd PID & 0xFFFF)"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-231",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 231",
    "topic": "tcp-congestion",
    "canonId": "c-231",
    "prompt": "Receiver TCP ngừng đọc socket trong khi sender tiếp tục gọi write(). Điều gì xảy ra?",
    "choices": [
      "Cửa sổ nhận giảm về 0, sender bị chặn ở write() (hoặc nhận EAGAIN nếu non-blocking) – đây là backpressure tự nhiên của TCP",
      "TCP bỏ dữ liệu mới để giải phóng buffer",
      "Kết nối bị đóng ngay lập tức",
      "Sender chuyển sang gửi qua UDP"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-232",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 232",
    "topic": "db-pool",
    "canonId": "c-232",
    "prompt": "Vì sao HTTP client cũng nên dùng connection pooling khi gọi dịch vụ khác?",
    "choices": [
      "Để mã hóa nội dung request",
      "Để tự động retry mọi request thất bại",
      "Để tái sử dụng kết nối TCP/TLS keep-alive tới cùng host, giảm độ trễ handshake",
      "Để chia nhỏ request thành nhiều gói"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-233",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 233",
    "topic": "ipc-zerocopy",
    "canonId": "c-233",
    "prompt": "Hàm nào dùng để hủy một ánh xạ đã tạo bằng mmap()?",
    "choices": [
      "free()",
      "close()",
      "munmap()",
      "shm_unlink()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-234",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 234",
    "topic": "soap-ws",
    "canonId": "c-234",
    "prompt": "Service Endpoint Interface (SEI) trong JAX-WS đóng vai trò gì?",
    "choices": [
      "Lưu trữ cấu hình kết nối cơ sở dữ liệu cho toàn bộ ứng dụng",
      "Thay thế hoàn toàn vai trò của WSDL trong việc mô tả dịch vụ",
      "Định nghĩa hợp đồng (contract) các phương thức mà Web Service cung cấp, tách biệt với lớp triển khai cụ thể",
      "Là một lớp chỉ dùng để kiểm thử đơn vị (unit test) cho service"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-235",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 235",
    "topic": "concurrency-async",
    "canonId": "c-235",
    "prompt": "Gọi time.sleep(2) trong Twisted dataReceived hoặc trong Tornado handler. Chọn các nhận định đúng.",
    "choices": [
      "Chỉ kết nối hiện tại bị chậm, các kết nối khác không bị ảnh hưởng",
      "Reactor/IOLoop tự chuyển sang thread khác để phục vụ tiếp",
      "Toàn bộ reactor/IOLoop bị chặn, mọi kết nối phải chờ",
      "Nên dùng callLater/await asyncio.sleep, hoặc deferToThread/run_in_executor cho tác vụ blocking"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-236",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 236",
    "topic": "tcp-congestion",
    "canonId": "c-236",
    "prompt": "Server push tin real-time, SO_SNDBUF đặt 8 MB; với client mạng chậm, độ trễ tin nhắn lên tới vài giây vì tin cũ xếp hàng trong kernel. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng SO_SNDBUF lên 64 MB để không bao giờ chặn",
      "Bật TCP_NODELAY là đủ loại bỏ độ trễ",
      "Chuyển sang gửi tin theo batch 10 giây một lần",
      "Giảm send buffer hoặc dùng TCP_NOTSENT_LOWAT để giữ dữ liệu ở tầng ứng dụng, nơi có thể drop/conflate tin cũ"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-237",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 237",
    "topic": "reliable-udp",
    "canonId": "c-237",
    "prompt": "Receiver tự xây phát hiện mất gói nhờ gap sequence number. Làm sao phát hiện mất các gói cuối luồng khi sender không còn dữ liệu mới?",
    "choices": [
      "Receiver tự gửi NACK cho mọi seq lớn hơn seq cuối đã nhận",
      "Đợi timeout TCP của kernel",
      "Sender định kỳ gửi heartbeat/flush quảng bá seq cao nhất đã phát",
      "Tăng TTL để gói cuối không bị mất"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-238",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 238",
    "topic": "rmi",
    "canonId": "c-238",
    "prompt": "Một hệ thống RMI nội bộ của trường đại học cho phép sinh viên nộp bài kiểm tra qua client kết nối tới server chấm điểm. Vì sao KHÔNG nên tắt SecurityManager và mở codebase tùy ý trong hệ thống này?",
    "choices": [
      "Vì SecurityManager là bắt buộc để RMI có thể biên dịch mã nguồn Java",
      "Vì thiếu SecurityManager sẽ khiến RMI Registry không thể khởi động được",
      "Vì làm vậy sẽ khiến tốc độ mạng giữa client và server chậm đi đáng kể",
      "Vì làm vậy sẽ cho phép mã bytecode không tin cậy từ client được tải và thực thi trên server với đầy đủ quyền, tạo lỗ hổng leo thang truy cập trái phép"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-239",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 239",
    "topic": "concurrency-async",
    "canonId": "c-239",
    "prompt": "Client gửi các message kết thúc bằng xuống dòng, nhưng dataReceived đôi khi nhận nửa message hoặc hai message dính nhau. Cách xử lý đúng trong Twisted là gì?",
    "choices": [
      "Gọi transport.flush() sau mỗi message",
      "Dùng LineReceiver (hoặc Int32StringReceiver) hay tự buffer để tách khung message",
      "Tắt Nagle để mỗi message là một gói",
      "Chuyển sang UDP để giữ ranh giới message"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-240",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 240",
    "topic": "game-server",
    "canonId": "c-240",
    "prompt": "Unit trong RTS có các trạng thái IDLE, MOVING, ATTACKING, DEAD. Server nhận lệnh ATTACK cho unit đang DEAD. Xử lý đúng theo thiết kế FSM là gì?",
    "choices": [
      "Không có transition hợp lệ từ DEAD với sự kiện ATTACK nên lệnh bị bỏ qua (có thể log)",
      "Hồi sinh unit rồi thực hiện tấn công",
      "Chuyển unit sang IDLE",
      "Ném exception làm dừng game loop"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-241",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 241",
    "topic": "concurrency-async",
    "canonId": "c-241",
    "prompt": "Mô hình Reactor (event loop) xử lý nhiều kết nối như thế nào?",
    "choices": [
      "Tạo một process riêng cho mỗi kết nối",
      "Một hoặc vài thread dùng selector theo dõi nhiều socket non-blocking và phân phối sự kiện",
      "Mỗi kết nối được một platform thread chặn trên read()",
      "Dùng Fork/Join để chia nhỏ từng request"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-242",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 242",
    "topic": "streaming-backpressure",
    "canonId": "c-242",
    "prompt": "Giám sát pipeline 3 stage cho thấy hàng đợi trước stage 2 luôn gần đầy, còn hàng đợi trước stage 3 gần rỗng. Kết luận đúng là gì?",
    "choices": [
      "Stage 3 là nút cổ chai, cần thêm consumer cho stage 3",
      "Stage 1 quá chậm, cần thêm producer",
      "Stage 2 là nút cổ chai; cần tăng consumer hoặc tối ưu xử lý ở stage 2",
      "Hàng đợi bị lỗi, cần khởi động lại"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-243",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 243",
    "topic": "email-protocols",
    "canonId": "c-243",
    "prompt": "Parser phản hồi IMAP trong demo client hoạt động sai thất thường. Chọn các yêu cầu đúng khi hiện thực.",
    "choices": [
      "Đọc phản hồi bằng readLine() là đủ cho mọi trường hợp",
      "Mọi phản hồi untagged chắc chắn thuộc về lệnh vừa gửi",
      "Phải xử lý literal {n} có thể chứa CRLF bên trong dữ liệu",
      "Server có thể gửi untagged (EXISTS, EXPUNGE) bất kỳ lúc nào, kể cả trước tagged response"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-244",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 244",
    "topic": "soap-ws",
    "canonId": "c-244",
    "prompt": "Những yếu tố nào sau đây là thách thức thực tế cần cân nhắc khi vận hành hệ thống SOAP Web Service trong doanh nghiệp?",
    "choices": [
      "Overhead băng thông và xử lý do cấu trúc XML dày đặc hơn JSON",
      "SOAP luôn tự động tối ưu hiệu năng tốt hơn mọi giao thức khác mà không cần cấu hình thêm",
      "Khó khăn tích hợp với hệ thống hiện đại ưu tiên REST/gRPC nếu không có lớp chuyển đổi trung gian",
      "Cần quản lý và đồng bộ WSDL cẩn thận để tránh sai lệch hợp đồng dịch vụ"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-245",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 245",
    "topic": "db-pool",
    "canonId": "c-245",
    "prompt": "Benchmark pool 10 kết nối: concurrency 10 cho p99 8 ms; concurrency 500 cho p99 ~900 ms, CPU DB 35%, metric acquire time chiếm phần lớn latency. Diễn giải và hướng xử lý đúng là gì?",
    "choices": [
      "Database quá tải; cần nâng cấp phần cứng DB ngay",
      "Driver JDBC lỗi khi concurrency cao; cần đổi driver",
      "Latency chủ yếu là chờ lấy kết nối; tăng pool vừa phải khi DB còn dư tải và giới hạn concurrency đầu vào",
      "Mạng bị mất gói; cần bật TCP_NODELAY"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-246",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 246",
    "topic": "iouring-buffers",
    "canonId": "c-246",
    "prompt": "Ứng dụng ghi heap ByteBuffer 50 MB ra SocketChannel từ nhiều thread; native memory tăng cao bất thường. Nguyên nhân hợp lý nhất là gì?",
    "choices": [
      "Heap buffer bị kernel nhân bản cho mỗi kết nối",
      "JDK sao chép heap buffer sang direct buffer tạm được cache theo thread; buffer lớn khiến cache phình (giới hạn bằng jdk.nio.maxCachedBufferSize)",
      "SocketChannel tự nén dữ liệu vào bộ nhớ native",
      "GC không chạy khi có I/O socket"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-247",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 247",
    "topic": "streaming-backpressure",
    "canonId": "c-247",
    "prompt": "Hệ thống giám sát y tế nhận dữ liệu nhịp tim (quan trọng) và log debug (ít quan trọng) trên cùng một kênh; khi quá tải, mọi dữ liệu đều trễ 30 giây. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng kích thước buffer chung lên gấp 10 lần",
      "Drop ngẫu nhiên 50% dữ liệu khi quá tải",
      "Chuyển toàn bộ sang xử lý batch mỗi phút",
      "Phân loại ưu tiên với hàng đợi/kênh riêng và load shedding dữ liệu ít quan trọng trước"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-248",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 248",
    "topic": "soap-ws",
    "canonId": "c-248",
    "prompt": "WS-Policy thường được sử dụng kết hợp với đặc tả nào để mô tả yêu cầu bảo mật cụ thể mà một dịch vụ đòi hỏi từ phía client?",
    "choices": [
      "WS-SecurityPolicy (một dạng mở rộng của WS-Policy cho WS-Security)",
      "WS-Addressing thuần túy không cần thêm bất kỳ đặc tả nào khác",
      "UDDI Publish API",
      "XML Schema Definition (XSD) độc lập"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-249",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 249",
    "topic": "email-protocols",
    "canonId": "c-249",
    "prompt": "Khi giá trị UIDVALIDITY của một mailbox IMAP thay đổi, client cần làm gì?",
    "choices": [
      "Đổi mật khẩu đăng nhập",
      "Gửi lại toàn bộ thư đã gửi",
      "Coi các UID đã cache không còn hợp lệ và đồng bộ lại mailbox từ đầu",
      "Không cần làm gì vì chỉ là thông tin thống kê"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-250",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 250",
    "topic": "icmp-multicast",
    "canonId": "c-250",
    "prompt": "Khác biệt về cây phân phối giữa PIM-SM (ASM) và PIM-SSM là gì?",
    "choices": [
      "PIM-SM bắt đầu với shared tree (*,G) qua RP rồi có thể chuyển sang SPT; PIM-SSM xây trực tiếp cây (S,G)",
      "PIM-SSM dùng shared tree qua RP, còn PIM-SM dùng cây nguồn",
      "Cả hai đều chỉ dùng shared tree qua RP",
      "PIM-SSM flood dữ liệu rồi prune giống PIM-DM"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-251",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 251",
    "topic": "soap-ws",
    "canonId": "c-251",
    "prompt": "So với SOAP RPC-style, SOAP Document-style có đặc điểm nổi bật nào?",
    "choices": [
      "Document-style không thể sử dụng cùng với WSDL",
      "Document-style chỉ hoạt động qua giao thức SMTP, không dùng được HTTP",
      "Document-style không hỗ trợ SOAP Fault khi có lỗi",
      "Body chứa một tài liệu XML tùy ý tuân theo schema đã định nghĩa, không bắt buộc phản ánh cấu trúc lời gọi hàm"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-252",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 252",
    "topic": "game-server",
    "canonId": "c-252",
    "prompt": "Interest management (Area of Interest – AOI) giúp gì cho game server?",
    "choices": [
      "Tăng tick rate cho các vùng đông người",
      "Chặn người chơi gian lận",
      "Chỉ gửi cho mỗi client các entity nằm trong vùng họ quan tâm, giảm băng thông và CPU",
      "Ghép người chơi cùng sở thích"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-253",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 253",
    "topic": "iouring-buffers",
    "canonId": "c-253",
    "prompt": "Ứng dụng xử lý CQE nhưng quên gọi io_uring_cqe_seen. Sau một thời gian, ứng dụng xử lý lặp lại cùng completion và các completion mới không xuất hiện. Nguyên nhân là gì?",
    "choices": [
      "Kernel ngừng xử lý SQ vì thiếu quyền",
      "CQ head không được tăng nên CQE cũ vẫn được thấy và CQ dần đầy, completion mới bị tràn",
      "SQ tail bị reset về 0",
      "user_data bị kernel ghi đè"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-254",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 254",
    "topic": "iouring-buffers",
    "canonId": "c-254",
    "prompt": "Stage nhận gói mạng khoảng 1 triệu message/s, một producer và một consumer. Chọn các lựa chọn phù hợp.",
    "choices": [
      "Dùng ring buffer SPSC lock-free (vd JCTools, Disruptor)",
      "Xử lý theo batch để giảm chi phí cố định trên mỗi message",
      "ArrayBlockingQueue dùng được ở tải vừa, nhưng chi phí lock và đánh thức thread sẽ là giới hạn",
      "Dùng Collections.synchronizedList làm hàng đợi chung"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-255",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 255",
    "topic": "email-protocols",
    "canonId": "c-255",
    "prompt": "SPF kiểm tra điều gì?",
    "choices": [
      "Chữ ký số trên nội dung thư",
      "Địa chỉ IP gửi thư có được domain của envelope sender ủy quyền qua bản ghi DNS TXT hay không",
      "Độ dài tối đa của tiêu đề thư",
      "Người nhận có tồn tại trên server hay không"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-256",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 256",
    "topic": "rmi",
    "canonId": "c-256",
    "prompt": "Phương thức nào của Naming/Registry dùng để đăng ký một đối tượng remote với một tên cụ thể, và sẽ ném lỗi nếu tên đó đã tồn tại?",
    "choices": [
      "rebind()",
      "lookup()",
      "list()",
      "bind()"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-257",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 257",
    "topic": "load-balancing",
    "canonId": "c-257",
    "prompt": "Demo LB proxy TCP: response lớn thỉnh thoảng bị cắt và kết nối treo khi client đóng chiều gửi trước. Nguyên nhân khả dĩ nhất là gì?",
    "choices": [
      "Thuật toán round-robin chọn sai backend",
      "Health check interval quá ngắn",
      "Không xử lý partial write (write() không ghi hết buffer) và half-close (shutdownOutput) giữa hai chiều",
      "Backend dùng HTTP/1.1 thay vì HTTP/2"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-258",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 258",
    "topic": "quic-http3",
    "canonId": "c-258",
    "prompt": "Mạng doanh nghiệp chặn UDP 443. Trình duyệt xử lý thế nào để người dùng vẫn truy cập được?",
    "choices": [
      "Chuyển QUIC sang một port UDP ngẫu nhiên",
      "Fallback sang HTTP/2 hoặc HTTP/1.1 trên TCP khi QUIC thất bại hoặc thua trong cuộc đua kết nối",
      "Tunnel QUIC bên trong ICMP",
      "Báo lỗi và không tải trang"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-259",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 259",
    "topic": "icmp-multicast",
    "canonId": "c-259",
    "prompt": "Ứng dụng dùng UDP socket đã gọi connect() tới server, send() thành công, nhưng lần recv() kế tiếp trả lỗi ECONNREFUSED. Giải thích nào đúng?",
    "choices": [
      "Server gửi TCP RST vì kernel ánh xạ UDP đã connect sang TCP",
      "Firewall cục bộ chặn gói gửi đi và trả lỗi ngay trong send()",
      "Kernel nhận ICMP Port Unreachable khớp với socket đã connect và báo lỗi bất đồng bộ ở lời gọi kế tiếp",
      "Server trả về UDP datagram rỗng để biểu thị từ chối kết nối"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-260",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 260",
    "topic": "rmi",
    "canonId": "c-260",
    "prompt": "Sự khác biệt giữa bind() và rebind() khi đăng ký đối tượng vào RMI Registry là gì?",
    "choices": [
      "bind() chỉ dùng cho client còn rebind() chỉ dùng cho server",
      "bind() báo lỗi nếu tên đã được đăng ký, còn rebind() sẽ ghi đè tham chiếu cũ nếu tên đã tồn tại",
      "bind() mã hóa dữ liệu còn rebind() thì không",
      "bind() và rebind() hoàn toàn giống nhau về hành vi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-261",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 261",
    "topic": "iouring-buffers",
    "canonId": "c-261",
    "prompt": "Kiểm thử tải cho thấy consumer thỉnh thoảng đọc message bị hỏng. Log cho thấy producer không kiểm tra không gian trống trước khi ghi vào ring buffer. Cách sửa đúng là gì?",
    "choices": [
      "Trước khi ghi kiểm tra tail − head (nhỏ hơn N)",
      "Tăng dung lượng ring buffer gấp 10 lần là đủ",
      "Cho consumer đọc nhanh hơn bằng cách bỏ kiểm tra sequence",
      "Reset head và tail về 0 mỗi khi buffer đầy"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-262",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 262",
    "topic": "rmi",
    "canonId": "c-262",
    "prompt": "Thành phần nào trong Java chịu trách nhiệm kiểm soát quyền truy cập tài nguyên hệ thống (file, mạng...) khi RMI tải và thực thi mã từ xa?",
    "choices": [
      "SecurityManager",
      "ClassLoader",
      "RMIRegistry",
      "ObjectInputStream"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-263",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 263",
    "topic": "load-balancing",
    "canonId": "c-263",
    "prompt": "Mọi backend đều kiểm tra kết nối database trong /health. Khi DB chậm, toàn bộ backend bị đánh dấu down và LB trả 503 cho cả các request không cần DB. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng timeout health check lên 60 giây",
      "Bỏ hoàn toàn health check",
      "Không để dependency dùng chung quyết định readiness của mọi backend; tách check nông/sâu và fail-open khi toàn pool không khỏe",
      "Thêm nhiều backend hơn vào pool"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-264",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 264",
    "topic": "icmp-multicast",
    "canonId": "c-264",
    "prompt": "Receiver join (10.1.1.10, 232.1.1.1) nhưng không nhận dữ liệu. tcpdump trên sender cho thấy gói đi ra với IP nguồn 10.1.1.11 (máy có nhiều địa chỉ). Cách sửa đúng là gì?",
    "choices": [
      "Tắt IGMP snooping trên switch",
      "Receiver chuyển sang IP_ADD_MEMBERSHIP để nhận mọi nguồn",
      "Sender chọn đúng interface/địa chỉ nguồn (IP_MULTICAST_IF hoặc bind) hoặc receiver join đúng nguồn thực tế",
      "Tăng IP_MULTICAST_TTL trên sender"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-265",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 265",
    "topic": "concurrency-async",
    "canonId": "c-265",
    "prompt": "Log Twisted xuất hiện Unhandled error in Deferred khi tiến trình chạy lâu, và một số lỗi không được ai xử lý. Nguyên nhân và cách khắc phục là gì?",
    "choices": [
      "Reactor bị quá tải; cần tăng thread pool",
      "Deferred bị gọi callback hai lần; cần tạo Deferred mới",
      "Chuỗi Deferred kết thúc ở trạng thái lỗi mà không có errback; cần thêm errback cuối chuỗi để xử lý/log lỗi",
      "Thiếu reactor.stop(); cần gọi sau mỗi request"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-266",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 266",
    "topic": "icmp-multicast",
    "canonId": "c-266",
    "prompt": "Traceroute từ Hà Nội tới server ở Singapore cho thấy RTT tăng từ 30 ms lên 250 ms tại hop 8 và giữ ~250 ms tới đích. Traceroute ngược từ server về đi qua các router khác. Kết luận hợp lý nhất là gì?",
    "choices": [
      "Hop 8 rate-limit ICMP nên độ trễ này có thể bỏ qua",
      "Độ trễ tăng thật từ đoạn hop 7–8, nhưng có thể nằm ở chiều về khác đường; cần trace từ cả hai phía",
      "Chắc chắn link hop 7–8 chiều đi bị nghẽn vì traceroute chỉ đo chiều đi",
      "Server đích rate-limit ICMP nên toàn bộ RTT từ hop 8 trở đi đều sai lệch"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-267",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 267",
    "topic": "streaming-backpressure",
    "canonId": "c-267",
    "prompt": "Độ dài hàng đợi giữa hai stage tăng liên tục theo thời gian báo hiệu điều gì?",
    "choices": [
      "Producer bị lỗi và ngừng gửi",
      "Hàng đợi bị rò bộ nhớ",
      "Consumer xử lý chậm hơn tốc độ producer đưa vào",
      "Mạng giữa client và server bị mất gói"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-268",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 268",
    "topic": "load-balancing",
    "canonId": "c-268",
    "prompt": "TLS termination tại LB mang lại lợi ích gì?",
    "choices": [
      "Loại bỏ nhu cầu certificate trên toàn hệ thống",
      "Làm dữ liệu giữa client và LB không cần mã hóa",
      "Cho phép LB đọc HTTP để định tuyến L7 và giảm tải mã hóa cho backend; có thể mã hóa lại nếu cần end-to-end",
      "Tăng số kết nối tối đa của backend"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-269",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 269",
    "topic": "streaming-backpressure",
    "canonId": "c-269",
    "prompt": "Trong xử lý stream theo event-time, watermark dùng để làm gì?",
    "choices": [
      "Ước lượng tiến độ thời gian sự kiện để quyết định khi nào đóng cửa sổ; dữ liệu đến quá trễ được bỏ hoặc xử lý riêng",
      "Mã hóa dữ liệu trong luồng",
      "Giới hạn số message mỗi giây",
      "Đánh dấu message đã được commit"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-270",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 270",
    "topic": "ipc-zerocopy",
    "canonId": "c-270",
    "prompt": "Java 16+ hỗ trợ UDS qua NIO. Chọn các phát biểu đúng.",
    "choices": [
      "Dùng DatagramSocket với UnixDomainSocketAddress để gửi datagram",
      "Tạo địa chỉ bằng UnixDomainSocketAddress.of(path)",
      "Mở kênh bằng SocketChannel.open(StandardProtocolFamily.UNIX)",
      "ServerSocketChannel bind vào UDS sẽ tạo file socket, cần xóa khi tắt server"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-271",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 271",
    "topic": "rmi",
    "canonId": "c-271",
    "prompt": "So sánh RMI với việc gọi hàm thông thường trong cùng một JVM, điểm khác biệt nào sau đây là quan trọng nhất khi thiết kế hệ thống?",
    "choices": [
      "Lời gọi remote luôn nhanh hơn lời gọi cục bộ vì được tối ưu bởi JVM",
      "Lời gọi remote không cần định nghĩa interface trong khi lời gọi cục bộ thì bắt buộc phải có",
      "Lời gọi remote tốn chi phí mạng, có thể thất bại một phần và cần xử lý ngoại lệ khác với lời gọi cục bộ vốn gần như luôn tin cậy",
      "Lời gọi remote không hỗ trợ truyền tham số kiểu nguyên thủy (primitive)"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-272",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 272",
    "topic": "rmi",
    "canonId": "c-272",
    "prompt": "Một kỹ sư phát hiện server RMI của mình bị khai thác qua chuỗi gadget deserialization dẫn đến remote code execution. Giải pháp phòng ngừa nào phù hợp nhất về lâu dài?",
    "choices": [
      "Tăng kích thước heap của JVM để chương trình chạy nhanh hơn và giảm rủi ro",
      "Áp dụng cơ chế lọc lớp khi deserialize (ObjectInputFilter) để chỉ cho phép các lớp đã được whitelist, kết hợp cập nhật phiên bản Java vá lỗi",
      "Chuyển toàn bộ registry sang chạy bằng quyền root để có đủ quyền xử lý mọi yêu cầu",
      "Ngừng sử dụng RemoteException trong toàn bộ Remote interface"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-273",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 273",
    "topic": "tcp-congestion",
    "canonId": "c-273",
    "prompt": "Client HTTP keep-alive gửi request sau 10 giây idle, response lớn trả về chậm như trên kết nối mới dù không mất gói. Nguyên nhân và cách xử lý trên Linux server là gì?",
    "choices": [
      "Nagle algorithm giữ gói; tắt bằng TCP_NODELAY",
      "rwnd của client thu hẹp khi idle; tăng tcp_rmem",
      "ssthresh bị reset về 0 khi idle; tăng tcp_wmem",
      "cwnd bị reset về initial window sau idle; đặt net.ipv4.tcp_slow_start_after_idle = 0"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-274",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 274",
    "topic": "dht-p2p",
    "canonId": "c-274",
    "prompt": "Trong BitTorrent Mainline DHT, khóa dùng để tìm các peer đang chia sẻ một torrent là gì?",
    "choices": [
      "Infohash: SHA-1 160 bit của phần info trong metainfo",
      "Tên file torrent",
      "Địa chỉ IP của tracker",
      "Kích thước file tính theo byte"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-275",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 275",
    "topic": "soap-ws",
    "canonId": "c-275",
    "prompt": "Một nhóm phát triển thay đổi kiểu dữ liệu của một tham số trong operation getOrder từ string thành int nhưng không cập nhật file WSDL tương ứng. Hệ quả nhiều khả năng nào sẽ xảy ra với các client đang sử dụng dịch vụ?",
    "choices": [
      "Client sinh mã từ WSDL cũ sẽ gửi hoặc nhận dữ liệu không đúng kiểu, dẫn tới lỗi parse hoặc SOAP Fault khi gọi dịch vụ thực tế",
      "Không có vấn đề gì vì WSDL chỉ mang tính tham khảo, không ảnh hưởng đến runtime",
      "SOAP sẽ tự động phát hiện và đồng bộ kiểu dữ liệu mới cho tất cả client hiện có",
      "Hệ thống UDDI sẽ tự động cập nhật lại toàn bộ mã nguồn client bị ảnh hưởng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-276",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 276",
    "topic": "concurrency-async",
    "canonId": "c-276",
    "prompt": "Trong Java 21, cách tạo executor chạy mỗi task trên một virtual thread là gì?",
    "choices": [
      "Executors.newFixedThreadPool(Integer.MAX_VALUE)",
      "Executors.newWorkStealingPool()",
      "Executors.newVirtualThreadPerTaskExecutor()",
      "Executors.newCachedThreadPool()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-277",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 277",
    "topic": "iouring-buffers",
    "canonId": "c-277",
    "prompt": "Direct ByteBuffer khác heap ByteBuffer ở điểm nào?",
    "choices": [
      "Direct buffer được GC di chuyển tự do như object thường",
      "Direct buffer nằm ngoài Java heap nên I/O native không cần sao chép sang buffer tạm",
      "Direct buffer chỉ dùng được cho đọc file",
      "Direct buffer có dung lượng tối đa 64 KB"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-278",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 278",
    "topic": "icmp-multicast",
    "canonId": "c-278",
    "prompt": "Hai nhóm 224.1.1.1 và 239.129.1.1 cùng hoạt động trên một LAN; host chỉ join 224.1.1.1 nhưng NIC vẫn nhận frame của nhóm còn lại. Vì sao?",
    "choices": [
      "IGMP snooping gộp hai nhóm thành một",
      "Chỉ 23 bit thấp của địa chỉ nhóm được ánh xạ vào MAC 01:00:5e, nên 32 nhóm dùng chung một MAC",
      "TTL của nhóm 239.129.1.1 quá lớn",
      "Router chuyển tiếp mọi nhóm thuộc 224.0.0.0/4 tới host"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-279",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 279",
    "topic": "iouring-buffers",
    "canonId": "c-279",
    "prompt": "Ứng dụng submit read A rồi read B. Thứ tự CQE nhận được như thế nào?",
    "choices": [
      "Luôn A trước B",
      "Luôn B trước A",
      "CQE của B bị bỏ nếu A chưa xong",
      "Có thể theo bất kỳ thứ tự nào; dùng user_data để ghép, trừ khi các SQE được link"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-280",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 280",
    "topic": "soap-ws",
    "canonId": "c-280",
    "prompt": "Cơ chế nào trong WS-ReliableMessaging giúp bên gửi biết được thông điệp đã được bên nhận nhận thành công hay chưa?",
    "choices": [
      "SOAP Header rỗng",
      "Acknowledgment (xác nhận nhận)",
      "UDDI publish response",
      "WSDL binding response"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-281",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 281",
    "topic": "icmp-multicast",
    "canonId": "c-281",
    "prompt": "Tool ping tự viết gửi 1 gói/giây, sau mỗi lần gửi chỉ chờ reply có Sequence vừa gửi trong 1 s rồi chuyển sang gói tiếp. Trên đường vệ tinh RTT ≈ 1,2 s, tool báo loss 100% dù tcpdump thấy đủ Echo Reply. Cách sửa đúng là gì?",
    "choices": [
      "Tăng TTL để reply quay về nhanh hơn",
      "Tắt kiểm tra checksum vì reply trễ thường hỏng checksum",
      "Xử lý thêm Type 11 vì router vệ tinh đổi Echo Reply thành Time Exceeded",
      "Lưu bảng Sequence → thời điểm gửi, chấp nhận reply muộn và tính RTT theo bảng"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-282",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 282",
    "topic": "ipc-zerocopy",
    "canonId": "c-282",
    "prompt": "Sau khi demo shared memory kết thúc, lệnh ls /dev/shm vẫn thấy object đã tạo. Vì sao?",
    "choices": [
      "Kernel giữ object thêm 60 giây để chờ tiến trình kết nối lại",
      "Object POSIX shared memory tồn tại đến khi gọi shm_unlink() hoặc khởi động lại máy",
      "Do tiến trình chưa gọi munmap() trước khi thoát",
      "/dev/shm nằm trên đĩa nên file không tự xóa"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-283",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 283",
    "topic": "icmp-multicast",
    "canonId": "c-283",
    "prompt": "Giá trị Type của ICMPv4 Echo Request và Echo Reply lần lượt là bao nhiêu?",
    "choices": [
      "0 và 8",
      "8 và 0",
      "3 và 11",
      "13 và 14"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-284",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 284",
    "topic": "game-server",
    "canonId": "c-284",
    "prompt": "Gửi snapshot toàn bộ thế giới cho mọi client ở mỗi tick tốn quá nhiều băng thông. Kỹ thuật phổ biến để giảm là gì?",
    "choices": [
      "Delta compression: chỉ gửi phần thay đổi so với snapshot mà client đã xác nhận",
      "Giảm tick rate xuống 1 Hz",
      "Nén bằng zip mỗi snapshot rồi gửi qua TCP",
      "Gửi snapshot qua email"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-285",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 285",
    "topic": "quic-http3",
    "canonId": "c-285",
    "prompt": "QUIC tách packet number thành những không gian (packet number space) nào?",
    "choices": [
      "Client space và server space",
      "Stream space và datagram space",
      "Control space và data space",
      "Initial, Handshake và Application Data"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-286",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 286",
    "topic": "streaming-backpressure",
    "canonId": "c-286",
    "prompt": "Token bucket có tốc độ nạp 100 token/s và dung lượng 50 token. Sau 2 giây không hoạt động, producer gửi đột ngột 200 message. Bao nhiêu message được gửi ngay lập tức?",
    "choices": [
      "200 message",
      "50 message",
      "100 message",
      "250 message"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-287",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 287",
    "topic": "db-pool",
    "canonId": "c-287",
    "prompt": "Request A gọi setAutoCommit(false), setTransactionIsolation(SERIALIZABLE) rồi trả kết nối mà không khôi phục. Chọn các phát biểu đúng.",
    "choices": [
      "Mọi pool đều giao nguyên trạng thái đã đổi cho request sau, không có ngoại lệ",
      "HikariCP theo dõi và reset các thuộc tính như autoCommit, isolation khi kết nối được trả nếu chúng bị thay đổi",
      "Giao dịch chưa commit của A sẽ được tự động commit khi trả",
      "Pool nên rollback giao dịch dở dang khi kết nối được trả để tránh rò trạng thái"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-288",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 288",
    "topic": "quic-http3",
    "canonId": "c-288",
    "prompt": "Stream ID = 3 trong QUIC là loại stream nào?",
    "choices": [
      "Client-initiated, bidirectional",
      "Server-initiated, unidirectional",
      "Client-initiated, unidirectional",
      "Server-initiated, bidirectional"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-289",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 289",
    "topic": "icmp-multicast",
    "canonId": "c-289",
    "prompt": "Vì sao NORM dùng FEC parity để sửa lỗi thay vì chỉ gửi lại từng gói bị mất?",
    "choices": [
      "Parity giúp giảm độ trễ handshake ban đầu",
      "Parity cho phép bỏ hoàn toàn NACK",
      "Gói parity luôn nhỏ hơn gói dữ liệu gốc",
      "Một gói parity sửa được các gói mất khác nhau ở các receiver khác nhau trong cùng block"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-290",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 290",
    "topic": "game-server",
    "canonId": "c-290",
    "prompt": "Sự kiện hẹn giờ như \"công trình xây xong sau 30 giây\" nên được hiện thực thế nào trong server event-driven?",
    "choices": [
      "Lưu vào priority queue theo tick hết hạn và xử lý trong game loop khi tới tick đó",
      "Tạo một thread sleep 30 giây cho mỗi công trình",
      "Để client đếm giờ và báo cho server",
      "Kiểm tra lại toàn bộ công trình bằng truy vấn database mỗi tick"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-291",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 291",
    "topic": "rmi",
    "canonId": "c-291",
    "prompt": "Những yếu tố nào sau đây là hạn chế thực tế cần cân nhắc khi triển khai RMI trong môi trường production?",
    "choices": [
      "Khó xuyên qua firewall/NAT do sử dụng cổng động cho remote object và callback",
      "Luôn nhanh hơn REST và gRPC trong mọi loại tải và mọi kích thước dữ liệu",
      "Gắn chặt với nền tảng Java nên khó tích hợp hệ thống đa ngôn ngữ",
      "Cần cấu hình security policy và codebase cẩn thận khi dùng dynamic class loading"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-292",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 292",
    "topic": "icmp-multicast",
    "canonId": "c-292",
    "prompt": "Sender phát luồng 10 Mbps tới 50 client. Lưu lượng uplink của sender xấp xỉ là bao nhiêu khi dùng unicast lặp và khi dùng multicast?",
    "choices": [
      "Unicast 10 Mbps, multicast 500 Mbps",
      "Cả hai đều khoảng 500 Mbps",
      "Unicast khoảng 500 Mbps, multicast khoảng 10 Mbps",
      "Unicast khoảng 50 Mbps, multicast khoảng 10 Mbps"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-293",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 293",
    "topic": "icmp-multicast",
    "canonId": "c-293",
    "prompt": "Traceroute cho thấy hop 5 có RTT ~180 ms, trong khi hop 6 và đích chỉ ~25–27 ms. Nhận định hợp lý nhất là gì?",
    "choices": [
      "Hop 5 bị nghẽn nghiêm trọng, mọi lưu lượng đi qua đều chịu thêm ~150 ms",
      "Gói tin đi vòng qua hop 5 hai lần do routing loop tạm thời",
      "Link giữa hop 4 và hop 5 mất gói khiến probe phải truyền lại",
      "Hop 5 xử lý ICMP ở control plane với ưu tiên thấp/rate-limit; forwarding plane không bị chậm"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-294",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 294",
    "topic": "ipc-zerocopy",
    "canonId": "c-294",
    "prompt": "Sau khi mmap() một file 5 GB, vì sao lời gọi trả về gần như ngay lập tức?",
    "choices": [
      "Kernel chỉ thiết lập ánh xạ; các trang được nạp lười khi truy cập lần đầu qua page fault",
      "Kernel đã nén file xuống còn vài MB",
      "File được đọc song song bởi nhiều thread của kernel",
      "mmap() chỉ đọc 4 KB đầu tiên và bỏ qua phần còn lại"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-295",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 295",
    "topic": "tcp-congestion",
    "canonId": "c-295",
    "prompt": "Congestion window (cwnd) trong TCP là gì?",
    "choices": [
      "Giới hạn phía sender về lượng dữ liệu chưa được ACK, điều chỉnh theo tình trạng mạng",
      "Kích thước bộ đệm nhận do receiver quảng bá trong header",
      "Số lần retransmit tối đa trước khi đóng kết nối",
      "Kích thước segment lớn nhất được thỏa thuận khi handshake"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-296",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 296",
    "topic": "streaming-backpressure",
    "canonId": "c-296",
    "prompt": "Chọn các toán tử xử lý backpressure trong Project Reactor.",
    "choices": [
      "onBackpressureBuffer",
      "subscribeOn",
      "flatMapIterable",
      "onBackpressureDrop"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-297",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 297",
    "topic": "rmi",
    "canonId": "c-297",
    "prompt": "Những phát biểu nào sau đây đúng khi xây dựng một Remote interface trong Java RMI?",
    "choices": [
      "Interface phải kế thừa java.rmi.Remote",
      "Các tham số và giá trị trả về của phương thức phải serializable (trừ khi chính nó là remote object)",
      "Mọi phương thức trong interface phải khai báo throws RemoteException",
      "Interface bắt buộc phải chứa ít nhất một phương thức static"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-298",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 298",
    "topic": "iouring-buffers",
    "canonId": "c-298",
    "prompt": "Memory pool trong lập trình mạng là gì?",
    "choices": [
      "Cấp phát sẵn các khối bộ nhớ và tái sử dụng thay vì allocate/free liên tục",
      "Vùng swap dành riêng cho socket",
      "Bộ nhớ đệm của card mạng",
      "Cơ chế nén bộ nhớ của hệ điều hành"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-299",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 299",
    "topic": "tcp-congestion",
    "canonId": "c-299",
    "prompt": "Trong giai đoạn slow start, cwnd thay đổi như thế nào sau mỗi RTT (khi không mất gói)?",
    "choices": [
      "Tăng thêm 1 MSS mỗi RTT",
      "Tăng gấp đôi mỗi RTT",
      "Giữ nguyên cho đến khi kết thúc slow start",
      "Tăng theo hàm bậc ba của thời gian"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-300",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 300",
    "topic": "soap-ws",
    "canonId": "c-300",
    "prompt": "Khi thiết kế một hệ thống SOAP doanh nghiệp áp dụng đồng thời nhiều đặc tả WS-*, những trade-off nào cần được cân nhắc?",
    "choices": [
      "Việc áp dụng đầy đủ WS-* luôn miễn phí về mặt hiệu năng và không có bất kỳ overhead nào",
      "Độ phức tạp cấu hình và bảo trì tăng lên đáng kể khi kết hợp nhiều đặc tả cùng lúc",
      "Cần đánh giá mức độ cần thiết thực tế của từng đặc tả so với yêu cầu nghiệp vụ cụ thể",
      "Khả năng tương thích giữa các thư viện/nền tảng khác nhau khi triển khai đầy đủ bộ WS-* stack"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-301",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 301",
    "topic": "load-balancing",
    "canonId": "c-301",
    "prompt": "Benchmark so sánh thuật toán trong demo với backend không đồng nhất và thời gian xử lý biến thiên. Chọn các nhận định/phương pháp đúng.",
    "choices": [
      "Least connections hoặc P2C thường cho tail latency thấp hơn round-robin khi thời gian xử lý biến thiên lớn",
      "Đo p99 latency và phân bố tải giữa các backend, không chỉ throughput tổng",
      "Round-robin luôn cho kết quả tốt nhất vì đơn giản",
      "Mô phỏng một backend đột ngột chậm để kiểm tra khả năng thích ứng của thuật toán và health check"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-302",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 302",
    "topic": "game-server",
    "canonId": "c-302",
    "prompt": "Trận có 100 người chơi, tick 20 Hz, server gửi mỗi người 200 byte mỗi tick. Băng thông gửi đi xấp xỉ bao nhiêu?",
    "choices": [
      "Khoảng 40 KB/s",
      "Khoảng 320 kbps",
      "Khoảng 400 KB/s (~3,2 Mbps)",
      "Khoảng 40 MB/s"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-303",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 303",
    "topic": "rmi",
    "canonId": "c-303",
    "prompt": "Một SecurityManager được thiết lập trên server RMI nhưng policy file không cấp quyền kết nối mạng cho codebase từ xa. Hệ quả nhiều khả năng là gì?",
    "choices": [
      "Server sẽ ném AccessControlException khi cố gắng tải hoặc thực thi mã đòi hỏi quyền chưa được cấp",
      "Server sẽ tự động cấp toàn quyền cho mọi codebase để tránh lỗi",
      "RMI Registry sẽ ngừng chấp nhận mọi kết nối client hợp lệ",
      "SecurityManager sẽ bị JVM tự động vô hiệu hóa khi thiếu quyền"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-304",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 304",
    "topic": "rmi",
    "canonId": "c-304",
    "prompt": "Những đặc điểm nào sau đây đúng với RMI Activation Framework?",
    "choices": [
      "Cho phép đối tượng được khởi tạo theo yêu cầu (on-demand) thay vì luôn chạy thường trực",
      "Activatable là lớp cơ sở phổ biến để triển khai đối tượng có thể kích hoạt",
      "ActivationGroup quản lý tiến trình JVM chứa các đối tượng có thể kích hoạt",
      "Bắt buộc phải tắt SecurityManager mới sử dụng được"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-305",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 305",
    "topic": "soap-ws",
    "canonId": "c-305",
    "prompt": "Phần tử nào trong SOAP Envelope chứa dữ liệu nghiệp vụ chính của thông điệp (ví dụ tham số gọi hàm hoặc kết quả trả về)?",
    "choices": [
      "Header",
      "Fault",
      "Body",
      "Envelope"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-306",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 306",
    "topic": "load-balancing",
    "canonId": "c-306",
    "prompt": "Request có thời gian xử lý rất khác nhau (vài ms đến vài giây). Round-robin gặp vấn đề gì và thuật toán nào phù hợp hơn?",
    "choices": [
      "Tải thực tế mất cân bằng vì chỉ chia đều số request; least connections phù hợp hơn",
      "Round-robin không hỗ trợ HTTP; cần IP hash",
      "Round-robin làm mất request; cần random",
      "Không vấn đề gì vì số request được chia đều"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-307",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 307",
    "topic": "ipc-zerocopy",
    "canonId": "c-307",
    "prompt": "Server UDS khởi động lại sau khi crash và bind() báo EADDRINUSE dù không còn tiến trình nào dùng socket. Nguyên nhân và cách xử lý là gì?",
    "choices": [
      "File socket cũ vẫn còn trên filesystem; cần unlink() trước khi bind()",
      "Port vẫn ở trạng thái TIME_WAIT; cần đặt SO_REUSEADDR",
      "Kernel giữ socket thêm 60 giây; cần chờ trước khi bind()",
      "Đường dẫn vượt 108 byte; cần rút ngắn tên file"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-308",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 308",
    "topic": "streaming-backpressure",
    "canonId": "c-308",
    "prompt": "Toán tử onBackpressureLatest trong Reactor hoạt động thế nào?",
    "choices": [
      "Chỉ giữ phần tử mới nhất, bỏ các phần tử trung gian khi downstream chưa yêu cầu thêm",
      "Buffer toàn bộ phần tử và phát lại theo thứ tự",
      "Ném lỗi ngay khi downstream chậm",
      "Chặn upstream cho đến khi downstream request"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-309",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 309",
    "topic": "streaming-backpressure",
    "canonId": "c-309",
    "prompt": "So sánh một hàng đợi chung với mỗi consumer một hàng đợi riêng. Chọn các phát biểu đúng.",
    "choices": [
      "Hàng đợi chung tự cân bằng tải vì consumer rảnh sẽ lấy phần tử tiếp theo",
      "Hàng đợi riêng giảm tranh chấp lock giữa các consumer",
      "Hàng đợi riêng luôn cân bằng tốt hơn khi thời gian xử lý task chênh lệch lớn",
      "Hàng đợi riêng phân theo key giữ được thứ tự trong từng key"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-310",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 310",
    "topic": "concurrency-async",
    "canonId": "c-310",
    "prompt": "Khi dừng server, gọi pool.shutdownNow() nhưng một số worker vẫn không kết thúc vì đang chặn ở InputStream.read() của socket. Cách xử lý đúng là gì?",
    "choices": [
      "Gọi Thread.stop() trên các worker còn sống",
      "Gọi lại shutdownNow() nhiều lần cho đến khi thành công",
      "Tăng thời gian awaitTermination lên vô hạn",
      "Đóng các socket đang mở để read() ném SocketException và worker thoát"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-311",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 311",
    "topic": "soap-ws",
    "canonId": "c-311",
    "prompt": "Phương thức nào trong JAX-WS thường được dùng để khởi chạy nhanh một endpoint SOAP mà không cần triển khai lên một application server đầy đủ?",
    "choices": [
      "Registry.bind()",
      "Naming.rebind()",
      "ServiceFactory.create()",
      "Endpoint.publish()"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-312",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 312",
    "topic": "quic-http3",
    "canonId": "c-312",
    "prompt": "Kết quả demo: ở mạng mất 0% gói, HTTP/2 và HTTP/3 tải trang tương đương; ở 2% mất gói, HTTP/3 nhanh hơn ~30%. Giải thích hợp lý nhất là gì?",
    "choices": [
      "HTTP/3 nén ảnh tốt hơn khi có mất gói",
      "QUIC tắt congestion control khi phát hiện mất gói",
      "Khi có mất gói, việc loại bỏ HOL blocking giữa stream và loss recovery chính xác hơn của QUIC phát huy tác dụng",
      "TCP không retransmit được khi mất gói vượt 1%"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-313",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 313",
    "topic": "ipc-zerocopy",
    "canonId": "c-313",
    "prompt": "Cờ MAP_SHARED khi gọi mmap() có ý nghĩa gì?",
    "choices": [
      "Thay đổi chỉ tồn tại trong tiến trình hiện tại",
      "Thay đổi được ghi về file và thấy được bởi tiến trình khác map cùng file",
      "Vùng nhớ chỉ được phép đọc",
      "Vùng nhớ được chia sẻ qua mạng tới máy khác"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-314",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 314",
    "topic": "iouring-buffers",
    "canonId": "c-314",
    "prompt": "Ứng dụng thường xuyên cấp buffer lớn hơn chunk size của PooledByteBufAllocator. Hệ quả là gì?",
    "choices": [
      "Allocator tự tăng chunk size cho mọi request sau",
      "Request bị từ chối với exception",
      "Buffer được chia thành nhiều chunk nhỏ tự động",
      "Buffer cấp ngoài pool (unpooled huge), chi phí cấp/giải phóng cao; nên chia nhỏ hoặc xử lý theo luồng (streaming)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-315",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 315",
    "topic": "streaming-backpressure",
    "canonId": "c-315",
    "prompt": "Consumer chạy trên thread thường, gặp exception không bắt trong run(); sau đó hàng đợi đầy dần mà không có log lỗi rõ ràng. Cách xử lý đúng là gì?",
    "choices": [
      "Tăng dung lượng hàng đợi để chứa thêm message",
      "Bắt exception trong vòng lặp xử lý, log lỗi, đưa message lỗi vào dead-letter queue và tiếp tục",
      "Khởi động lại toàn bộ ứng dụng định kỳ",
      "Chuyển consumer sang thread daemon"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-316",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 316",
    "topic": "icmp-multicast",
    "canonId": "c-316",
    "prompt": "Host A (192.168.1.10) có default gateway R1 (192.168.1.1). R2 (192.168.1.2) cùng subnet có route tới 10.0.0.0/8. A gửi gói tới 10.1.1.1 qua R1; R1 xác định next-hop là R2 trên cùng interface nhận gói. R1 sẽ làm gì?",
    "choices": [
      "Hủy gói và gửi Destination Unreachable (Type 3, Code 0) cho A",
      "Chuyển tiếp gói mà không gửi thông điệp ICMP nào",
      "Hủy gói và gửi Source Quench (Type 4) để A giảm tốc độ",
      "Chuyển tiếp gói tới R2 và gửi ICMP Redirect (Type 5) cho A chỉ tới 192.168.1.2"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-317",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 317",
    "topic": "ipc-zerocopy",
    "canonId": "c-317",
    "prompt": "Hai tiến trình cần chia sẻ dữ liệu tạm qua file mapped mà không phát sinh ghi xuống đĩa. Nên đặt file ở đâu trên Linux?",
    "choices": [
      "/dev/shm (tmpfs nằm trong RAM)",
      "/var/log",
      "Thư mục /home của người dùng trên SSD",
      "/boot"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-318",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 318",
    "topic": "game-server",
    "canonId": "c-318",
    "prompt": "Game server Java bị giật định kỳ; log cho thấy GC pause khoảng 150 ms. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng tick rate để bù thời gian mất",
      "Gọi System.gc() ở cuối mỗi tick",
      "Giảm cấp phát trong tick (object pool, tránh boxing/tạo object tạm), dùng GC độ trễ thấp và đo phân phối thời gian tick",
      "Chuyển state game sang biến static"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-319",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 319",
    "topic": "load-balancing",
    "canonId": "c-319",
    "prompt": "Cụm có một server mạnh gấp đôi các server còn lại. Cách phân tải hợp lý trên consistent hashing là gì?",
    "choices": [
      "Đặt server mạnh ở vị trí 0 trên vòng",
      "Cho server mạnh lưu toàn bộ replica",
      "Gán số vnode cho server mạnh gấp đôi các server khác",
      "Dùng hàm băm riêng cho server mạnh"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-320",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 320",
    "topic": "quic-http3",
    "canonId": "c-320",
    "prompt": "Chọn các phát biểu đúng khi so sánh QUIC với TCP + TLS.",
    "choices": [
      "QUIC thường được hiện thực ở user space nên cập nhật nhanh hơn TCP trong kernel",
      "QUIC dùng sequence number theo byte cho toàn kết nối giống TCP",
      "QUIC không có cơ chế kiểm soát nghẽn",
      "Kết nối QUIC mới gộp handshake transport và mật mã trong 1 RTT"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-321",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 321",
    "topic": "tls-security",
    "canonId": "c-321",
    "prompt": "Dù dùng TLS 1.3, thiết bị giám sát mạng vẫn biết người dùng truy cập domain nào. Lý do kỹ thuật chính là gì?",
    "choices": [
      "Toàn bộ handshake TLS 1.3 không được mã hóa",
      "SNI trong ClientHello được gửi dạng rõ; cần Encrypted Client Hello (ECH) để che giấu",
      "Certificate của server được gửi dạng rõ trong TLS 1.3",
      "HTTP header Host được gửi ngoài kênh TLS"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-322",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 322",
    "topic": "soap-ws",
    "canonId": "c-322",
    "prompt": "Khi một thông điệp SOAP bị mất trên đường truyền trong một hệ thống có áp dụng WS-ReliableMessaging, hành vi mong đợi của hệ thống là gì?",
    "choices": [
      "Bên gửi sẽ tự động gửi lại (redelivery) thông điệp cho tới khi nhận được acknowledgment từ bên nhận hoặc hết số lần thử cho phép",
      "Toàn bộ phiên giao tiếp sẽ ngay lập tức bị hủy vĩnh viễn mà không có cách khôi phục",
      "Hệ thống sẽ tự động chuyển sang giao thức UDP để tránh mất gói trong tương lai",
      "SOAP Fault sẽ được ghi log nhưng không có bất kỳ hành động khắc phục nào được thực hiện"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-323",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 323",
    "topic": "ipc-zerocopy",
    "canonId": "c-323",
    "prompt": "Đặc điểm của anonymous pipe tạo bằng pipe() là gì?",
    "choices": [
      "Hai chiều, dùng được giữa mọi tiến trình qua đường dẫn",
      "Một chiều, thường dùng giữa các tiến trình có quan hệ cha-con",
      "Bảo toàn ranh giới message và hỗ trợ độ ưu tiên",
      "Dữ liệu được lưu bền vững trên đĩa"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-324",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 324",
    "topic": "soap-ws",
    "canonId": "c-324",
    "prompt": "Xét về đánh đổi (trade-off) kiến trúc, vì sao không phải lúc nào cũng nên sử dụng MTOM cho mọi loại dữ liệu truyền tải trong SOAP?",
    "choices": [
      "Vì MTOM luôn làm tăng kích thước thông điệp lên gấp đôi so với Base64 trong mọi trường hợp",
      "Với dữ liệu nhị phân nhỏ, overhead của việc tách MIME part trong MTOM có thể không mang lại lợi ích rõ rệt so với việc encode Base64 đơn giản, đồng thời MTOM yêu cầu cả hai bên phải hỗ trợ đầy đủ chuẩn XOP/MTOM",
      "Vì MTOM không tương thích với bất kỳ phiên bản SOAP nào ngoài SOAP 1.1",
      "Vì sử dụng MTOM sẽ tự động vô hiệu hóa hoàn toàn khả năng áp dụng WS-Security cho thông điệp"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-325",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 325",
    "topic": "reliable-udp",
    "canonId": "c-325",
    "prompt": "Sequence number 16 bit sẽ quay vòng (wraparound). Cách so sánh nào xác định đúng gói a mới hơn gói b?",
    "choices": [
      "a > b theo phép so sánh số nguyên không dấu thông thường",
      "a mới hơn b khi (a + b) mod 65536 > 32768",
      "a mới hơn b khi a - b > 0 tính trên số nguyên 32 bit không dấu",
      "a mới hơn b khi (int16_t)(a - b) > 0, theo serial number arithmetic (RFC 1982)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-326",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 326",
    "topic": "soap-ws",
    "canonId": "c-326",
    "prompt": "Trong mô hình SOAP RPC-style, cấu trúc của SOAP Body thường phản ánh điều gì?",
    "choices": [
      "Toàn bộ schema XSD của hệ thống được nhúng trực tiếp vào Body",
      "Tên phương thức được gọi cùng danh sách tham số truyền vào, gần giống lời gọi hàm từ xa",
      "Chỉ chứa mã trạng thái HTTP của phản hồi",
      "Danh sách các endpoint URL khả dụng của dịch vụ"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-327",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 327",
    "topic": "icmp-multicast",
    "canonId": "c-327",
    "prompt": "Sàn giao dịch phát cùng dữ liệu trên hai channel SSM qua hai đường mạng độc lập (feed A/B). Receiver nên xử lý thế nào?",
    "choices": [
      "Chỉ join feed A, chuyển sang feed B khi A mất hoàn toàn",
      "Join cả hai và xử lý mọi gói nhận được hai lần",
      "Join feed B rồi gửi NACK cho sàn khi feed A mất gói",
      "Join cả hai, lấy bản đến trước theo sequence number, loại bản trùng và chỉ coi là gap khi cả hai feed cùng thiếu"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-328",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 328",
    "topic": "rmi",
    "canonId": "c-328",
    "prompt": "Trong thiết kế callback RMI, tại sao đối tượng callback phía client thường cần bind hoặc truyền tham chiếu của chính nó (this) cho server?",
    "choices": [
      "Để server có thể sao chép toàn bộ mã nguồn của client về máy chủ",
      "Để tránh phải khai báo RemoteException trong Remote interface",
      "Để server lưu giữ một stub trỏ ngược tới client, cho phép gọi phương thức trên client khi có sự kiện xảy ra",
      "Để giảm số lượng client có thể kết nối cùng lúc tới server"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-329",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 329",
    "topic": "icmp-multicast",
    "canonId": "c-329",
    "prompt": "Khác biệt chính giữa tracert trên Windows và traceroute mặc định trên Linux là gì?",
    "choices": [
      "tracert dùng UDP probe, traceroute Linux dùng ICMP Echo",
      "tracert dùng ICMP Echo Request, traceroute Linux dùng UDP probe tới port cao",
      "Cả hai đều dùng TCP SYN tới port 80 nhưng khác số probe mỗi hop",
      "tracert dùng IP Record Route option, traceroute Linux dùng TTL"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-330",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 330",
    "topic": "streaming-backpressure",
    "canonId": "c-330",
    "prompt": "Chọn các chiến lược xử lý backpressure hợp lệ.",
    "choices": [
      "Buffer có giới hạn kèm chặn producer khi đầy",
      "Tăng buffer không giới hạn để không bao giờ mất dữ liệu",
      "Drop hoặc conflate dữ liệu ít giá trị khi quá tải",
      "Bỏ qua tín hiệu từ consumer để giữ throughput của producer"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-331",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 331",
    "topic": "ipc-zerocopy",
    "canonId": "c-331",
    "prompt": "Zero-copy trong IPC có nghĩa là gì?",
    "choices": [
      "Dữ liệu không phải sao chép qua lại giữa user space và kernel space trên đường truyền",
      "Dữ liệu được nén để kích thước bằng 0 khi truyền",
      "Không cần cấp phát bộ nhớ cho buffer nhận",
      "Kernel bỏ qua kiểm tra quyền truy cập dữ liệu"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-332",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 332",
    "topic": "ipc-zerocopy",
    "canonId": "c-332",
    "prompt": "Ưu điểm của POSIX message queue (mq_open/mq_send) so với pipe là gì?",
    "choices": [
      "Truyền được dữ liệu giữa các máy trong LAN",
      "Không giới hạn kích thước message",
      "Không cần kernel tham gia vào việc truyền dữ liệu",
      "Bảo toàn ranh giới message và hỗ trợ độ ưu tiên khi nhận"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-333",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 333",
    "topic": "ipc-zerocopy",
    "canonId": "c-333",
    "prompt": "Unix Domain Socket sử dụng address family nào?",
    "choices": [
      "AF_UNIX (còn gọi là AF_LOCAL)",
      "AF_INET với địa chỉ 127.0.0.1",
      "AF_PACKET",
      "AF_NETLINK"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-334",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 334",
    "topic": "streaming-backpressure",
    "canonId": "c-334",
    "prompt": "Hàng trăm cảm biến gửi dữ liệu qua UDP; consumer chậm khiến kernel drop gói ở socket receive buffer mà ứng dụng không hề biết. Hướng xử lý đúng là gì?",
    "choices": [
      "Thread nhận chỉ đọc nhanh vào hàng đợi, tăng SO_RCVBUF, giám sát bộ đếm drop (RcvbufErrors) và thêm phản hồi tốc độ/credit ở tầng ứng dụng tới sender",
      "Chuyển sang dùng TCP_NODELAY cho socket UDP",
      "Giảm kích thước gói xuống 64 byte",
      "Tắt checksum UDP để xử lý nhanh hơn"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-335",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 335",
    "topic": "iouring-buffers",
    "canonId": "c-335",
    "prompt": "Hai hàng đợi cốt lõi của io_uring là gì?",
    "choices": [
      "Read Queue và Write Queue",
      "Submission Queue (SQ) và Completion Queue (CQ)",
      "Ready List và Wait List",
      "Input Queue và Output Queue"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-336",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 336",
    "topic": "icmp-multicast",
    "canonId": "c-336",
    "prompt": "4 byte đầu tiên chung cho mọi ICMP message gồm những trường nào?",
    "choices": [
      "Identifier (16 bit) và Sequence Number (16 bit)",
      "Type (16 bit) và Checksum (16 bit)",
      "Type (8 bit), Code (8 bit) và Checksum (16 bit)",
      "Type (8 bit), TTL (8 bit) và Checksum (16 bit)"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-337",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 337",
    "topic": "game-server",
    "canonId": "c-337",
    "prompt": "Thiết kế demo RTS server event-driven có khả năng mở rộng. Chọn các quyết định đúng.",
    "choices": [
      "Mỗi trận một game loop đơn luồng với fixed tick",
      "Network I/O non-blocking tách khỏi game loop, giao tiếp qua hàng đợi",
      "Matchmaking và lưu trữ dữ liệu người chơi là các service riêng",
      "Mọi trận dùng chung một lock toàn cục để đảm bảo nhất quán"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-338",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 338",
    "topic": "streaming-backpressure",
    "canonId": "c-338",
    "prompt": "Pool có 50 worker thread, mỗi request giữ thread trung bình 200 ms (chủ yếu chờ database). Theo Little's Law, throughput tối đa xấp xỉ bao nhiêu?",
    "choices": [
      "50 req/s",
      "250 req/s",
      "1.000 req/s",
      "10.000 req/s"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-339",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 339",
    "topic": "ipc-zerocopy",
    "canonId": "c-339",
    "prompt": "FileChannel.MapMode.PRIVATE trong Java có hành vi như thế nào?",
    "choices": [
      "Chỉ tiến trình hiện tại được đọc file",
      "Thay đổi được ghi ngay xuống file",
      "Copy-on-write: thay đổi chỉ tồn tại trong buffer, không ghi về file",
      "Khóa file không cho tiến trình khác mở"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-340",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 340",
    "topic": "db-pool",
    "canonId": "c-340",
    "prompt": "Hệ thống chạy 10 instance, mỗi instance pool 50 kết nối; PostgreSQL có max_connections = 200 và bắt đầu báo lỗi too many clients. Cách xử lý đúng là gì?",
    "choices": [
      "Tăng connectionTimeout để các instance chờ lâu hơn",
      "Giảm idleTimeout để kết nối đóng nhanh hơn",
      "Bật leakDetectionThreshold trên mọi instance",
      "Đảm bảo tổng pool các instance ≤ max_connections (trừ phần dự phòng), giảm pool/instance hoặc dùng pooler như PgBouncer"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-341",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 341",
    "topic": "tls-security",
    "canonId": "c-341",
    "prompt": "Chọn các cấu hình server TLS an toàn hiện nay.",
    "choices": [
      "Tắt SSLv3, TLS 1.0 và TLS 1.1",
      "Ưu tiên cipher suite ECDHE kết hợp AEAD",
      "Dùng nhóm trao đổi khóa như X25519 hoặc P-256",
      "Bật RC4 để tương thích client cũ"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-342",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 342",
    "topic": "quic-http3",
    "canonId": "c-342",
    "prompt": "QUIC giải quyết head-of-line blocking ở tầng transport như thế nào?",
    "choices": [
      "Gửi lại mọi gói hai lần để tránh mất",
      "Dùng một hàng đợi duy nhất cho mọi dữ liệu",
      "Mất gói chỉ chặn stream có dữ liệu bị mất, các stream khác vẫn được giao cho ứng dụng",
      "Tắt cơ chế retransmission"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-343",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 343",
    "topic": "ipc-zerocopy",
    "canonId": "c-343",
    "prompt": "Xử lý file 200 GB bằng mmap trên máy 64-bit có 16 GB RAM. Chọn các phát biểu đúng.",
    "choices": [
      "Có thể map vì chỉ chiếm không gian địa chỉ ảo; trang được nạp/thu hồi theo nhu cầu",
      "Map theo từng cửa sổ giúp kiểm soát tài nguyên và tương thích API giới hạn kích thước mapping",
      "Cần tối thiểu 200 GB RAM để mmap thành công",
      "Dùng madvise phù hợp với mẫu truy cập để tránh thrashing page cache"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-344",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 344",
    "topic": "iouring-buffers",
    "canonId": "c-344",
    "prompt": "Chọn các phát biểu đúng về ByteBuffer.compact().",
    "choices": [
      "Sao chép các byte chưa đọc về đầu buffer",
      "Xóa toàn bộ dữ liệu kể cả phần chưa đọc",
      "Sau compact, buffer ở chế độ ghi với position bằng số byte còn lại",
      "Không bao giờ phát sinh chi phí sao chép dữ liệu"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-345",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 345",
    "topic": "load-balancing",
    "canonId": "c-345",
    "prompt": "Weighted least connections chọn backend có tỉ lệ kết nối/trọng số nhỏ nhất. A: weight 3, 30 kết nối; B: weight 1, 8 kết nối; C: weight 2, 18 kết nối. Backend nào được chọn?",
    "choices": [
      "Backend A",
      "Backend B",
      "Backend C",
      "Chọn ngẫu nhiên vì các tỉ lệ bằng nhau"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-346",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 346",
    "topic": "email-protocols",
    "canonId": "c-346",
    "prompt": "Nội dung thư có một dòng bắt đầu bằng dấu chấm. Theo SMTP, client phải xử lý thế nào?",
    "choices": [
      "Xóa dòng đó khỏi thư",
      "Mã hóa cả thư bằng base64",
      "Thêm một dấu chấm vào đầu dòng (dot-stuffing), server sẽ bỏ dấu chấm thừa khi nhận",
      "Gửi dòng đó trong một lệnh DATA riêng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-347",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 347",
    "topic": "dht-p2p",
    "canonId": "c-347",
    "prompt": "Chọn các phát biểu đúng về lookup FIND_NODE iterative trong Kademlia.",
    "choices": [
      "Dừng ngay khi nhận phản hồi đầu tiên",
      "Mỗi bước chỉ hỏi đúng một node để giảm tải",
      "Kết thúc khi k node gần nhất đã biết đều được hỏi và không còn node gần hơn được trả về",
      "Kết quả là k node gần target ID nhất, dùng cho STORE hoặc FIND_VALUE"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-348",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 348",
    "topic": "email-protocols",
    "canonId": "c-348",
    "prompt": "Dùng FETCH BODY.PEEK[] thay cho BODY[] khác ở điểm nào?",
    "choices": [
      "BODY.PEEK[] chỉ lấy header",
      "BODY.PEEK[] tải nhanh hơn nhờ nén",
      "BODY.PEEK[] xóa thư sau khi tải",
      "BODY.PEEK[] không tự đặt cờ \\Seen cho thư"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-349",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 349",
    "topic": "soap-ws",
    "canonId": "c-349",
    "prompt": "Trong một hệ thống doanh nghiệp lớn, một SOAP request phải đi qua nhiều gateway trung gian trước khi tới server đích. Vì sao chỉ dùng HTTPS (transport-level security) là chưa đủ để bảo vệ tính bảo mật đầu-cuối trong trường hợp này?",
    "choices": [
      "Vì HTTPS không tương thích với giao thức SOAP trong bất kỳ trường hợp nào",
      "Vì HTTPS chỉ hoạt động khi hệ thống dùng giao thức UDP thay vì TCP",
      "Vì HTTPS bắt buộc phải tắt SOAP Header để hoạt động đúng",
      "Vì HTTPS chỉ mã hóa kênh truyền giữa hai điểm liền kề, mỗi gateway trung gian có thể giải mã và đọc được nội dung thông điệp trước khi chuyển tiếp, nên cần WS-Security để mã hóa/ký số ở mức thông điệp"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-350",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 350",
    "topic": "concurrency-async",
    "canonId": "c-350",
    "prompt": "Pattern Leader/Followers trong server đa luồng hoạt động như thế nào?",
    "choices": [
      "Leader nhận mọi sự kiện rồi chuyển qua hàng đợi cho follower xử lý",
      "Mỗi follower giữ một kết nối cố định suốt vòng đời",
      "Leader chỉ ghi log, follower xử lý toàn bộ I/O",
      "Leader chờ sự kiện, khi có sự kiện thì thăng một follower lên làm leader rồi tự xử lý, giảm handoff giữa thread"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-351",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 351",
    "topic": "ipc-zerocopy",
    "canonId": "c-351",
    "prompt": "Truyền file bằng read() rồi write() ra socket theo cách truyền thống gồm bao nhiêu lần sao chép dữ liệu và context switch?",
    "choices": [
      "4 lần sao chép (2 DMA, 2 CPU) và 4 context switch",
      "1 lần sao chép và 1 context switch",
      "2 lần sao chép CPU và 0 context switch",
      "6 lần sao chép và 2 context switch"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-352",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 352",
    "topic": "email-protocols",
    "canonId": "c-352",
    "prompt": "Vì sao AUTH PLAIN hoặc AUTH LOGIN chỉ nên dùng trên kết nối đã có TLS?",
    "choices": [
      "Vì server không hỗ trợ base64 khi chưa có TLS",
      "Base64 chỉ là mã hóa định dạng, giải ngược ra mật khẩu dễ dàng nếu bị nghe lén",
      "Vì TLS bắt buộc cho mọi lệnh SMTP",
      "Vì AUTH PLAIN chỉ hoạt động trên IPv6"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-353",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 353",
    "topic": "iouring-buffers",
    "canonId": "c-353",
    "prompt": "Pipeline xử lý 2 GB/s cấp mới byte[64 KB] cho mỗi message; GC pause định kỳ ~200 ms làm tăng p99 latency. Hướng tối ưu đúng là gì?",
    "choices": [
      "Tái sử dụng buffer qua pool (ưu tiên off-heap) để giảm allocation rate và áp lực GC",
      "Tăng kích thước mỗi buffer lên 1 MB",
      "Gọi System.gc() sau mỗi message",
      "Tăng số thread xử lý gấp đôi"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-354",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 354",
    "topic": "soap-ws",
    "canonId": "c-354",
    "prompt": "Một hệ thống liên ngân hàng cần đảm bảo rằng thông điệp SOAP không bị giả mạo hoặc thay đổi khi đi qua nhiều hệ thống trung gian trước khi tới đích. Giải pháp WS-Security nào phù hợp nhất để đáp ứng yêu cầu này?",
    "choices": [
      "Áp dụng XML Digital Signature để ký số toàn bộ hoặc từng phần của thông điệp, giúp phát hiện mọi thay đổi trái phép trong quá trình truyền",
      "Chỉ cần sử dụng UsernameToken dạng plain text để xác thực người gửi thông điệp",
      "Loại bỏ hoàn toàn SOAP Header để giảm độ trễ xử lý của các hệ thống trung gian",
      "Tăng kích thước SOAP Envelope để làm khó việc giả mạo dữ liệu"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-355",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 355",
    "topic": "db-pool",
    "canonId": "c-355",
    "prompt": "Connection leak trong ứng dụng dùng pool là gì?",
    "choices": [
      "Kết nối bị firewall cắt khi idle quá lâu",
      "Dữ liệu nhạy cảm bị lộ qua kết nối không mã hóa",
      "Pool tạo dư kết nối vượt maximumPoolSize",
      "Ứng dụng mượn kết nối nhưng không trả lại pool"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-356",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 356",
    "topic": "concurrency-async",
    "canonId": "c-356",
    "prompt": "Chọn các phát biểu đúng về hàng đợi trong Python.",
    "choices": [
      "queue.Queue phù hợp để dùng trực tiếp trong coroutine asyncio",
      "queue.Queue hỗ trợ task_done() và join() để chờ mọi phần tử được xử lý xong",
      "asyncio.Queue dùng await put()/get() bên trong event loop",
      "queue.Queue(maxsize=0) chỉ chứa được 0 phần tử"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-357",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 357",
    "topic": "rmi",
    "canonId": "c-357",
    "prompt": "Những rủi ro nào sau đây có thể phát sinh nếu một hệ thống RMI thiếu kiểm soát bảo mật phù hợp?",
    "choices": [
      "Kẻ tấn công có thể lợi dụng deserialization để thực thi mã tùy ý trên server",
      "RMI Registry sẽ tự động mã hóa toàn bộ payload mà không cần cấu hình thêm",
      "Dữ liệu truyền qua mạng có thể bị nghe lén nếu không mã hóa kênh truyền",
      "Mã bytecode không tin cậy từ codebase độc hại có thể được tải và thực thi"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-358",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 358",
    "topic": "rmi",
    "canonId": "c-358",
    "prompt": "File cấu hình dùng để khai báo các quyền (permission) mà mã tải về từ xa được phép thực hiện trong RMI được gọi là gì?",
    "choices": [
      "Manifest file",
      "Registry file",
      "Codebase file",
      "Policy file (security policy)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-359",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 359",
    "topic": "load-balancing",
    "canonId": "c-359",
    "prompt": "Envoy có panic threshold: khi quá nhiều backend unhealthy (vd lớn hơn 50%), LB gửi traffic tới mọi host bất kể trạng thái. Chọn các lý do đúng.",
    "choices": [
      "Tránh dồn toàn bộ tải vào số ít backend còn healthy khiến chúng sập dây chuyền",
      "Để tăng tốc phát hiện backend lỗi",
      "Để buộc mọi backend khởi động lại",
      "Health check có thể sai do lỗi chung (dependency hoặc chính hệ thống kiểm tra), fail-open giữ được một phần dịch vụ"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-360",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 360",
    "topic": "rmi",
    "canonId": "c-360",
    "prompt": "CORBA là một công nghệ middleware phân tán có điểm khác biệt cơ bản nào so với RMI?",
    "choices": [
      "CORBA chỉ hoạt động trên một máy tính duy nhất, không hỗ trợ mạng",
      "CORBA được thiết kế độc lập ngôn ngữ lập trình, trong khi RMI gắn liền với Java",
      "CORBA không có khái niệm interface trong khi RMI luôn cần interface",
      "CORBA không thể giao tiếp qua giao thức TCP/IP"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-361",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 361",
    "topic": "tcp-congestion",
    "canonId": "c-361",
    "prompt": "Công cụ nào hiển thị cwnd, ssthresh, rtt, pacing_rate của từng kết nối TCP đang chạy?",
    "choices": [
      "netstat -r",
      "tc -s qdisc show",
      "ip route show",
      "ss -ti"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-362",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 362",
    "topic": "rmi",
    "canonId": "c-362",
    "prompt": "So với RPC (Remote Procedure Call) truyền thống, đặc điểm nổi bật của RMI là gì?",
    "choices": [
      "RMI chỉ hỗ trợ truyền dữ liệu dạng văn bản thuần túy",
      "RMI không cần bất kỳ giao thức mạng nào bên dưới",
      "RMI cho phép gọi phương thức trên đối tượng, hỗ trợ tính đóng gói và đa hình hướng đối tượng",
      "RMI chỉ hoạt động trong cùng một máy vật lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-363",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 363",
    "topic": "quic-http3",
    "canonId": "c-363",
    "prompt": "Vì sao QUIC thường tốn CPU hơn TCP ở throughput cao?",
    "choices": [
      "QUIC dùng thuật toán nén nặng",
      "QUIC gửi mọi gói hai lần",
      "QUIC không dùng được AES",
      "TCP được tối ưu offload trong kernel/NIC (TSO, GRO), còn QUIC xử lý ở user space, mã hóa từng gói và tốn nhiều syscall"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-364",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 364",
    "topic": "rmi",
    "canonId": "c-364",
    "prompt": "Tại sao thiết kế stub/skeleton lại giúp lập trình phân tán RMI trở nên \"trong suốt\" (transparent) với lập trình viên?",
    "choices": [
      "Vì stub và skeleton tự động tối ưu hóa thuật toán nghiệp vụ của ứng dụng",
      "Vì chúng loại bỏ hoàn toàn nhu cầu xử lý ngoại lệ trong chương trình",
      "Vì lập trình viên gọi phương thức remote gần giống như gọi phương thức cục bộ, không cần tự viết code socket hay giao thức truyền tin",
      "Vì chúng cho phép chạy chương trình Java trên các nền tảng không có JVM"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-365",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 365",
    "topic": "tcp-congestion",
    "canonId": "c-365",
    "prompt": "Chọn các phát biểu đúng về pha Startup và Drain của BBR.",
    "choices": [
      "Startup kết thúc ngay khi phát hiện mất gói đầu tiên",
      "Startup dùng gain ≈ 2/ln2 (~2,89) để tăng tốc độ gửi gần gấp đôi mỗi RTT",
      "Drain tăng cwnd lên 4 × BDP để chiếm băng thông nhanh",
      "Drain dùng gain nhỏ hơn 1 để xả hàng đợi đã tạo ra trong Startup"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-366",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 366",
    "topic": "reliable-udp",
    "canonId": "c-366",
    "prompt": "Alternating Bit Protocol (seq 1 bit, Stop-and-Wait) hoạt động tốt trên link trực tiếp. Khi chạy trên Internet có reorder và độ trễ biến thiên lớn, rủi ro chính là gì?",
    "choices": [
      "Sender không thể phát hiện mất gói vì seq chỉ có 1 bit",
      "Gói hoặc ACK cũ bị trễ mang cùng bit có thể bị hiểu nhầm là mới, dẫn tới nhận sai dữ liệu",
      "Receiver phải buffer không giới hạn các gói out-of-order",
      "Throughput tăng quá cao gây nghẽn router trung gian"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-367",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 367",
    "topic": "dht-p2p",
    "canonId": "c-367",
    "prompt": "Cùng mạng Chord m = 4, node {1, 4, 9, 11, 14}. Với finger[i] = successor(n + 2^(i−1)), finger[3] của node 1 là node nào?",
    "choices": [
      "Node 4",
      "Node 9",
      "Node 11",
      "Node 14"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-368",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 368",
    "topic": "iouring-buffers",
    "canonId": "c-368",
    "prompt": "Pool chỉ có các khối 4 KB, 8 KB, 16 KB. Request cần 5 KB sẽ nhận khối nào và lãng phí bao nhiêu?",
    "choices": [
      "Khối 4 KB, thiếu 1 KB",
      "Khối 16 KB, lãng phí khoảng 69%",
      "Khối 8 KB, lãng phí 3 KB (37,5%)",
      "Khối 8 KB, không lãng phí"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-369",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 369",
    "topic": "rmi",
    "canonId": "c-369",
    "prompt": "Khi nào việc sử dụng message queue (như Kafka) phù hợp hơn so với RMI trong một hệ thống phân tán?",
    "choices": [
      "Khi cần gọi phương thức trên một đối tượng cụ thể và chờ nhận kết quả trả về ngay lập tức",
      "Khi toàn bộ hệ thống chỉ gồm một client và một server giao tiếp trực tiếp duy nhất",
      "Khi ứng dụng chỉ chạy trên một máy tính cá nhân không cần giao tiếp mạng",
      "Khi cần xử lý bất đồng bộ, giải kết nối thời gian giữa producer và consumer, và cho phép nhiều consumer xử lý cùng một sự kiện"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-370",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 370",
    "topic": "streaming-backpressure",
    "canonId": "c-370",
    "prompt": "Pipeline có 3 producer và 5 consumer dùng chung một hàng đợi, dừng bằng poison pill. Cách làm đúng là gì?",
    "choices": [
      "Chờ cả 3 producer kết thúc, sau đó đưa 5 poison pill vào hàng đợi (mỗi consumer một)",
      "Mỗi producer đưa 1 poison pill khi kết thúc, tổng cộng 3",
      "Đưa 1 poison pill, consumer nhận được sẽ báo cho các consumer khác",
      "Không cần poison pill vì consumer tự dừng khi hàng đợi rỗng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-371",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 371",
    "topic": "game-server",
    "canonId": "c-371",
    "prompt": "Vì sao autoscale game server stateful khó hơn web server stateless?",
    "choices": [
      "Game server không chạy được trong container",
      "Game server không dùng CPU",
      "Không có công cụ giám sát cho game server",
      "Trận đang chạy giữ state trong bộ nhớ nên không thể di chuyển tùy ý; scale-in phải chờ trận kết thúc và scale-out bằng cách cấp server cho trận mới"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-372",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 372",
    "topic": "rmi",
    "canonId": "c-372",
    "prompt": "Cơ chế Distributed Garbage Collection (DGC) trong RMI có những đặc điểm nào sau đây?",
    "choices": [
      "Loại bỏ hoàn toàn nhu cầu garbage collection cục bộ trên JVM của server",
      "Dựa trên cơ chế lease có thời hạn giữa client và server",
      "Client cần gia hạn (renew) tham chiếu trước khi lease hết hạn nếu vẫn còn sử dụng remote object",
      "Giúp server biết khi nào không còn client nào tham chiếu tới một remote object để có thể thu hồi"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-373",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 373",
    "topic": "quic-http3",
    "canonId": "c-373",
    "prompt": "HTTP/3 là gì?",
    "choices": [
      "HTTP/2 chạy trên TLS 1.3",
      "Phiên bản HTTP dùng WebSocket làm transport",
      "HTTP chạy trên QUIC",
      "HTTP/1.1 có nén header"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-374",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 374",
    "topic": "reliable-udp",
    "canonId": "c-374",
    "prompt": "Kỹ thuật piggybacking ACK trong giao tiếp hai chiều mang lại lợi ích gì?",
    "choices": [
      "Gắn ACK vào gói dữ liệu chiều ngược, giảm số gói điều khiển riêng",
      "Gộp nhiều gói dữ liệu thành một datagram lớn để giảm header",
      "Cho phép receiver ACK trước khi thực sự nhận được gói",
      "Mã hóa ACK để chống giả mạo từ bên thứ ba"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-375",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 375",
    "topic": "iouring-buffers",
    "canonId": "c-375",
    "prompt": "Thư viện user space phổ biến giúp dùng io_uring dễ hơn là gì?",
    "choices": [
      "libevent",
      "libuv",
      "libaio",
      "liburing"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-376",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 376",
    "topic": "streaming-backpressure",
    "canonId": "c-376",
    "prompt": "Hệ thống dùng hàng đợi 100.000 phần tử, quá tải kéo dài làm p99 latency lên 30 giây. Giảm hàng đợi xuống 1.000 và trả 503 khi đầy làm p99 của request được phục vụ giảm mạnh. Giải thích đúng là gì?",
    "choices": [
      "Hàng đợi nhỏ làm consumer xử lý nhanh hơn",
      "503 làm client gửi request nhỏ hơn",
      "Khi quá tải kéo dài, hàng đợi lớn chỉ tăng thời gian chờ mà không tăng throughput; fail fast giữ độ trễ thấp và cho client cơ hội retry nơi khác",
      "Hàng đợi lớn gây mất message nên phải xử lý lại"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-377",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 377",
    "topic": "soap-ws",
    "canonId": "c-377",
    "prompt": "UDDI là viết tắt của thuật ngữ nào?",
    "choices": [
      "Unified Data Description Interface",
      "Universal Directory for Distributed Interfaces",
      "Universal Description, Discovery and Integration",
      "Unified Discovery and Deployment Infrastructure"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-378",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 378",
    "topic": "rmi",
    "canonId": "c-378",
    "prompt": "Một server RMI chạy nhiều ngày và bắt đầu gặp lỗi OutOfMemoryError dù các client đã đóng kết nối từ lâu. Nguyên nhân liên quan đến DGC nào sau đây có khả năng nhất?",
    "choices": [
      "DGC chỉ hoạt động một lần duy nhất khi server khởi động nên không bao giờ dọn dẹp lại",
      "Lease của client không được giải phóng đúng cách (do crash đột ngột không unreferenced) khiến remote object bị giữ tham chiếu lâu hơn cần thiết",
      "RMI Registry tự động nhân bản mỗi remote object mỗi khi có client mới kết nối",
      "OutOfMemoryError trong RMI luôn do lỗi cấu hình codebase chứ không liên quan đến garbage collection"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-379",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 379",
    "topic": "email-protocols",
    "canonId": "c-379",
    "prompt": "Tấn công SMTP smuggling khai thác khác biệt cách các server diễn giải dấu kết thúc DATA để chèn một thư giả mạo thứ hai. Biện pháp đúng là gì?",
    "choices": [
      "Tắt extension PIPELINING",
      "Bắt buộc dùng HELO thay EHLO",
      "Tăng độ dài tối đa của dòng lệnh",
      "Chỉ chấp nhận CRLF.CRLF đúng chuẩn làm dấu kết thúc và từ chối bare LF/CR trong DATA"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-380",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 380",
    "topic": "streaming-backpressure",
    "canonId": "c-380",
    "prompt": "Mô hình fan-out/fan-in trong pipeline là gì?",
    "choices": [
      "Mỗi producer gửi trực tiếp tới một consumer cố định",
      "Một producer gửi cùng message cho mọi consumer",
      "Phân phối công việc tới nhiều worker song song rồi gộp kết quả về một stage",
      "Gộp nhiều pipeline thành một thread"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-381",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 381",
    "topic": "icmp-multicast",
    "canonId": "c-381",
    "prompt": "Server web chặn ICMP Echo và UDP port cao ở firewall. traceroute (UDP) và tracert đều hiển thị * * * ở các hop cuối, dù HTTPS vẫn truy cập bình thường. Cách nào xác định được đường tới đích?",
    "choices": [
      "Tăng số probe mỗi hop lên 10 để tăng xác suất nhận phản hồi",
      "Giảm max TTL để traceroute kết thúc trước firewall",
      "Dùng IP Record Route option để vượt qua firewall",
      "Dùng TCP traceroute gửi SYN tới port 443; hop giữa trả Time Exceeded, đích trả SYN-ACK hoặc RST"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-382",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 382",
    "topic": "quic-http3",
    "canonId": "c-382",
    "prompt": "Chọn các phát biểu đúng về cơ chế chống khuếch đại (anti-amplification) của QUIC.",
    "choices": [
      "Server được gửi không giới hạn dữ liệu trước khi xác thực địa chỉ client",
      "Trước khi xác thực địa chỉ client, server chỉ gửi tối đa 3 lần số byte đã nhận",
      "Cơ chế này chỉ áp dụng cho IPv6",
      "Gói Initial của client phải được padding tới ít nhất 1200 byte"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-383",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 383",
    "topic": "rmi",
    "canonId": "c-383",
    "prompt": "Một hệ thống đặt vé máy bay dùng RMI cho phép nhiều chi nhánh gọi phương thức đặt chỗ trên cùng một server trung tâm. Điều gì KHÔNG đúng về bản chất của lời gọi này?",
    "choices": [
      "Client thực sự sở hữu bản sao đầy đủ của đối tượng nghiệp vụ và tự thực thi logic cục bộ",
      "Đối tượng thực thi logic đặt chỗ vẫn nằm và chạy trên server trung tâm",
      "Client chỉ giữ một stub đóng vai trò proxy để gọi đến server qua mạng",
      "Nếu mất kết nối mạng, lời gọi phương thức có thể ném ra RemoteException"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-384",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 384",
    "topic": "quic-http3",
    "canonId": "c-384",
    "prompt": "QUIC phát hiện một gói bị mất dựa trên tiêu chí nào?",
    "choices": [
      "Chỉ khi nhận 3 duplicate ACK như TCP",
      "Khi receiver gửi NACK",
      "Khi checksum UDP sai",
      "Ngưỡng gói (các gói gửi sau đã được ACK, thường cách 3 gói) hoặc ngưỡng thời gian dựa trên RTT"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-385",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 385",
    "topic": "iouring-buffers",
    "canonId": "c-385",
    "prompt": "Hạn chế chính của Linux AIO (io_submit) so với io_uring là gì?",
    "choices": [
      "Chỉ thực sự bất đồng bộ với O_DIRECT; buffered I/O có thể chặn và hỗ trợ socket kém",
      "Không hỗ trợ file lớn hơn 1 MB",
      "Chỉ chạy trên kernel 6.x",
      "Không có hàng đợi submission"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-386",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 386",
    "topic": "load-balancing",
    "canonId": "c-386",
    "prompt": "Backend mới được thêm vào pool dùng least connections; vì có 0 kết nối nên nhận dồn dập request và quá tải do cache/JIT còn lạnh. Chọn các giải pháp đúng.",
    "choices": [
      "Slow start: tăng dần trọng số của backend mới trong thời gian khởi động",
      "Chuyển toàn bộ pool sang IP hash",
      "Đặt trọng số backend mới gấp 10 lần ngay từ đầu",
      "Dùng P2C hoặc giới hạn tốc độ tăng tải cho backend mới"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-387",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 387",
    "topic": "soap-ws",
    "canonId": "c-387",
    "prompt": "Trong JAX-WS, để bật MTOM cho một endpoint, annotation nào thường được sử dụng cùng với thuộc tính kích hoạt tương ứng?",
    "choices": [
      "@WebService với thuộc tính mtom=true bắt buộc",
      "@MTOM (hoặc @BindingType với địa chỉ MTOM binding tương ứng)",
      "@WebMethod(mtom=true)",
      "@XmlRootElement(mtom=true)"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-388",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 388",
    "topic": "concurrency-async",
    "canonId": "c-388",
    "prompt": "Vì sao LinkedBlockingQueue thường cho throughput tốt hơn ArrayBlockingQueue khi nhiều producer và consumer cùng hoạt động?",
    "choices": [
      "LinkedBlockingQueue không dùng lock nào",
      "LinkedBlockingQueue dùng hai lock riêng (putLock, takeLock), còn ArrayBlockingQueue dùng một lock chung cho cả put và take",
      "LinkedBlockingQueue lưu dữ liệu ngoài heap",
      "ArrayBlockingQueue phải sao chép toàn bộ mảng mỗi lần put"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-389",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 389",
    "topic": "iouring-buffers",
    "canonId": "c-389",
    "prompt": "Vì sao cơ chế ring buffer chia sẻ giúp io_uring hiệu quả?",
    "choices": [
      "Ứng dụng và kernel trao đổi SQE/CQE qua bộ nhớ dùng chung, không phải sao chép cấu trúc request mỗi lần gọi",
      "Loại bỏ hoàn toàn mọi syscall trong mọi chế độ",
      "Kernel không cần kiểm tra quyền truy cập file",
      "Nhiều request có thể được gom và submit trong một lần io_uring_enter"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-390",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 390",
    "topic": "game-server",
    "canonId": "c-390",
    "prompt": "Event handler gọi database đồng bộ ngay trong game loop khiến tick bị kéo dài. Chọn các cách xử lý đúng.",
    "choices": [
      "Nới ngân sách thời gian mỗi tick để chứa truy vấn database",
      "Chuyển I/O sang worker, kết quả trả về game loop dưới dạng sự kiện",
      "Gọi database đồng bộ trong tick là cách làm chuẩn",
      "Ghi dữ liệu theo batch/bất đồng bộ (write-behind) thay vì ghi trong từng tick"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-391",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 391",
    "topic": "game-server",
    "canonId": "c-391",
    "prompt": "Client gửi lệnh xây tháp tại vị trí X. Vì sao server phải kiểm tra lại tài nguyên, vị trí và quyền trước khi áp dụng?",
    "choices": [
      "Để giảm băng thông gửi về client",
      "Client có thể bị sửa đổi để gửi lệnh gian lận; server authoritative phải xác thực mọi lệnh",
      "Vì UDP làm sai lệch tọa độ",
      "Để client không cần lưu state"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-392",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 392",
    "topic": "ipc-zerocopy",
    "canonId": "c-392",
    "prompt": "Chọn các giới hạn/rủi ro khi dùng mmap.",
    "choices": [
      "Trên hệ 32-bit, không gian địa chỉ ảo giới hạn kích thước vùng có thể map",
      "mmap tự động mã hóa dữ liệu nên tốn CPU",
      "mmap chỉ dùng được cho file nhỏ hơn 4 KB",
      "File bị tiến trình khác truncate trong khi đang map có thể gây SIGBUS khi truy cập"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-393",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 393",
    "topic": "tls-security",
    "canonId": "c-393",
    "prompt": "Yếu tố chính giúp TLS 1.3 hoàn tất handshake trong 1-RTT là gì?",
    "choices": [
      "Client gửi key_share (khóa công khai ECDHE) ngay trong ClientHello cho nhóm dự đoán",
      "Server bỏ qua bước gửi certificate",
      "Client và server dùng chung khóa đối xứng cài sẵn",
      "TCP handshake được gộp vào TLS"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-394",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 394",
    "topic": "dht-p2p",
    "canonId": "c-394",
    "prompt": "File được chia thành chunk, xây Merkle tree từ hash các chunk và dùng root hash làm định danh. Lợi ích chính là gì?",
    "choices": [
      "Giảm kích thước file nhờ nén",
      "Kiểm chứng được từng chunk nhận từ peer không tin cậy mà không cần tải toàn bộ file",
      "Cho phép sửa nội dung file mà không đổi định danh",
      "Tăng tốc độ tính XOR khi lookup"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-395",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 395",
    "topic": "tcp-congestion",
    "canonId": "c-395",
    "prompt": "Ứng dụng cần dùng BBR cho một kết nối cụ thể trong khi hệ thống mặc định là CUBIC. Cách làm đúng là gì?",
    "choices": [
      "Gọi setsockopt(fd, IPPROTO_TCP, TCP_CONGESTION, 'bbr', 3) trước khi truyền dữ liệu",
      "Gọi setsockopt(fd, SOL_SOCKET, SO_PRIORITY, 'bbr', 3)",
      "Đổi sysctl tcp_congestion_control, thay đổi chỉ áp dụng cho socket hiện tại",
      "Gọi setsockopt TCP_NODELAY để kernel tự chọn BBR"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-396",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 396",
    "topic": "soap-ws",
    "canonId": "c-396",
    "prompt": "Thành phần nào trong WSDL cung cấp địa chỉ URL cụ thể (endpoint) để client có thể gọi tới dịch vụ?",
    "choices": [
      "types",
      "service (port)",
      "message",
      "portType"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-397",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 397",
    "topic": "game-server",
    "canonId": "c-397",
    "prompt": "Người chơi gửi hai lệnh bán cùng một item gần như đồng thời qua hai kết nối và nhận tiền hai lần. Nguyên nhân và cách sửa đúng là gì?",
    "choices": [
      "Do UDP nhân bản gói; cần chuyển sang TCP",
      "Do client tính sai giá; cần kiểm tra giá ở client",
      "Lệnh được xử lý đồng thời ngoài một luồng tuần tự với kiểm tra-rồi-sửa không atomic; đưa lệnh vào hàng đợi tuần tự theo người chơi/phòng và kiểm tra trạng thái item khi chuyển trạng thái",
      "Do tick rate quá thấp; cần tăng lên 60 Hz"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-398",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 398",
    "topic": "icmp-multicast",
    "canonId": "c-398",
    "prompt": "Host IPv4 cần hỗ trợ phiên bản IGMP nào để đăng ký channel SSM?",
    "choices": [
      "IGMPv1",
      "IGMPv2",
      "Bất kỳ phiên bản nào",
      "IGMPv3"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-399",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 399",
    "topic": "iouring-buffers",
    "canonId": "c-399",
    "prompt": "Với SQPOLL, kernel thread ngủ sau thời gian sq_thread_idle không có việc. Ứng dụng cần làm gì để tiếp tục submit?",
    "choices": [
      "Kiểm tra cờ IORING_SQ_NEED_WAKEUP và gọi io_uring_enter với IORING_ENTER_SQ_WAKEUP để đánh thức thread",
      "Tạo lại instance io_uring mới",
      "Gửi tín hiệu SIGUSR1 cho kernel thread",
      "Không cần làm gì, thread tự thức dậy khi có SQE"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-400",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 400",
    "topic": "concurrency-async",
    "canonId": "c-400",
    "prompt": "Ghi ByteBuffer ra SocketChannel non-blocking, write() trả về số byte nhỏ hơn remaining(). Xử lý đúng là gì?",
    "choices": [
      "Coi như lỗi và đóng kết nối",
      "Gọi write() lặp liên tục trong vòng while cho đến khi hết",
      "Giữ phần còn lại, đăng ký OP_WRITE và ghi tiếp khi channel writable",
      "Bỏ phần dữ liệu chưa ghi vì TCP sẽ tự gửi lại"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-401",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 401",
    "topic": "soap-ws",
    "canonId": "c-401",
    "prompt": "Những đặc tả nào sau đây thuộc bộ WS-* mở rộng thường dùng cùng SOAP trong hệ thống doanh nghiệp?",
    "choices": [
      "WS-Addressing",
      "OAuth 2.0",
      "WS-Policy",
      "WS-ReliableMessaging"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-402",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 402",
    "topic": "soap-ws",
    "canonId": "c-402",
    "prompt": "Annotation nào trong JAX-WS dùng để đánh dấu một lớp Java là một SOAP Web Service endpoint?",
    "choices": [
      "@WebParam",
      "@WebMethod",
      "@SOAPBinding",
      "@WebService"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-403",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 403",
    "topic": "load-balancing",
    "canonId": "c-403",
    "prompt": "Weighted round-robin phù hợp trong trường hợp nào?",
    "choices": [
      "Chỉ có một backend duy nhất",
      "Mọi backend có cấu hình giống hệt nhau",
      "Cần giữ session theo IP client",
      "Các backend có năng lực xử lý khác nhau"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-404",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 404",
    "topic": "rmi",
    "canonId": "c-404",
    "prompt": "So với việc luôn khởi động sẵn hàng nghìn remote object phục vụ các phiên làm việc hiếm khi dùng tới, việc áp dụng Activation Framework mang lại lợi thế kiến trúc nào rõ rệt nhất trong hệ thống quy mô lớn?",
    "choices": [
      "Giảm đáng kể mức tiêu thụ bộ nhớ và tài nguyên JVM vì đối tượng chỉ được tạo và giữ khi thực sự cần thiết, kích hoạt lại tự động khi có yêu cầu",
      "Cho phép hệ thống hoạt động mà không cần bất kỳ Remote interface nào được định nghĩa trước",
      "Loại bỏ hoàn toàn nhu cầu xử lý đồng thời (concurrency) trên server",
      "Tự động chuyển đổi toàn bộ giao thức RMI sang HTTP/2 để tăng tốc độ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-405",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 405",
    "topic": "ipc-zerocopy",
    "canonId": "c-405",
    "prompt": "Chọn các phát biểu đúng về MappedByteBuffer.",
    "choices": [
      "Là heap buffer, dữ liệu nằm trong Java heap",
      "Là direct buffer nên I/O với nó tránh sao chép qua heap",
      "An toàn cho ghi đồng thời từ nhiều thread mà không cần đồng bộ",
      "Thứ tự byte mặc định là BIG_ENDIAN và có thể đổi bằng order()"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-406",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 406",
    "topic": "concurrency-async",
    "canonId": "c-406",
    "prompt": "Vì sao epoll không giúp đọc file thường (regular file) bất đồng bộ?",
    "choices": [
      "epoll không hỗ trợ file descriptor",
      "File thường luôn được báo sẵn sàng, nhưng read() vẫn có thể chặn khi phải chờ đĩa",
      "epoll chỉ hoạt động trên IPv6",
      "File thường không có file descriptor"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-407",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 407",
    "topic": "concurrency-async",
    "canonId": "c-407",
    "prompt": "Từ Tornado 5.0, IOLoop hoạt động như thế nào?",
    "choices": [
      "Chạy trên reactor của Twisted",
      "Dùng mô hình thread-per-connection",
      "Dùng select() riêng, không tương thích asyncio",
      "Là lớp bọc chạy trên event loop của asyncio"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-408",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 408",
    "topic": "rmi",
    "canonId": "c-408",
    "prompt": "Trong RMI, khi client cũng đóng vai trò một remote object để server có thể gọi ngược lại phương thức trên client, cơ chế này được gọi là gì?",
    "choices": [
      "Callback",
      "Rebind",
      "Marshalling",
      "Activation"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-409",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 409",
    "topic": "db-pool",
    "canonId": "c-409",
    "prompt": "Đặt leakDetectionThreshold = 60000 trong HikariCP có tác dụng gì?",
    "choices": [
      "Tự động đóng kết nối bị giữ quá 60 giây",
      "Giới hạn mỗi truy vấn chạy tối đa 60 giây",
      "Loại khỏi pool kết nối idle quá 60 giây",
      "Ghi cảnh báo kèm stack trace nơi mượn kết nối nếu kết nối bị giữ quá 60 giây"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-410",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 410",
    "topic": "iouring-buffers",
    "canonId": "c-410",
    "prompt": "Thiết kế encoder cho message gồm header nhỏ và payload lớn đã nằm sẵn trong buffer. Chọn các cách tránh sao chép payload.",
    "choices": [
      "Sao chép payload vào một buffer lớn chứa cả header",
      "Chuyển payload sang byte[] trên heap rồi serialize lại",
      "Dùng CompositeByteBuf ghép header và payload",
      "Dùng gathering write gửi mảng buffer [header, payload]"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "bs-411",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 411",
    "topic": "dht-p2p",
    "canonId": "c-411",
    "prompt": "k-bucket của Kademlia đã đầy và một node mới được phát hiện. Xử lý theo đặc tả gốc là gì?",
    "choices": [
      "Thay ngay node cũ nhất bằng node mới",
      "Mở rộng bucket để chứa thêm node",
      "Loại một node ngẫu nhiên trong bucket",
      "Ping node ít được thấy gần đây nhất; nếu còn phản hồi thì giữ node cũ và bỏ node mới"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-412",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 412",
    "topic": "dht-p2p",
    "canonId": "c-412",
    "prompt": "Số bước định tuyến (hop) trung bình của một lookup trong Chord với N node là bao nhiêu?",
    "choices": [
      "O(√N)",
      "O(1)",
      "O(N)",
      "O(log N)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-413",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 413",
    "topic": "soap-ws",
    "canonId": "c-413",
    "prompt": "Khi một SOAP request gặp lỗi xử lý ở phía server (ví dụ tham số không hợp lệ), phản hồi trả về cho client thường chứa thành phần nào để mô tả lỗi?",
    "choices": [
      "WSDL binding mới",
      "UDDI entry lỗi",
      "SOAP Fault",
      "XML Schema rỗng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-414",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 414",
    "topic": "ipc-zerocopy",
    "canonId": "c-414",
    "prompt": "Giới hạn kích thước của một MappedByteBuffer là bao nhiêu và vì sao?",
    "choices": [
      "Khoảng 2 GB (Integer.MAX_VALUE byte) vì ByteBuffer dùng chỉ số kiểu int",
      "Khoảng 4 KB, bằng kích thước một trang",
      "Không giới hạn trên hệ 64-bit",
      "Đúng bằng heap size (-Xmx) của JVM"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-415",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 415",
    "topic": "iouring-buffers",
    "canonId": "c-415",
    "prompt": "Chế độ SQPOLL của io_uring có tác dụng gì?",
    "choices": [
      "Kernel tự động thăm dò completion của thiết bị NVMe",
      "Một kernel thread liên tục poll SQ, ứng dụng submit mà không cần syscall",
      "Ứng dụng poll CQ bằng epoll",
      "Kernel gộp nhiều file thành một"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-416",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 416",
    "topic": "load-balancing",
    "canonId": "c-416",
    "prompt": "Direct Server Return (DSR) có đặc điểm gì?",
    "choices": [
      "Mọi phản hồi đều đi qua LB để kiểm tra nội dung",
      "Client kết nối trực tiếp tới backend, không qua LB",
      "LB giải mã TLS rồi chuyển plaintext tới backend",
      "Phản hồi đi thẳng từ backend về client, LB chỉ xử lý chiều vào; backend phải cấu hình VIP và chỉ áp dụng cho L4"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-417",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 417",
    "topic": "db-pool",
    "canonId": "c-417",
    "prompt": "Service gọi một API nội bộ với 100 request đồng thời qua Apache HttpClient pooling, nhưng chỉ vài kết nối được dùng và phần lớn request chờ lâu dù API rảnh. Nguyên nhân hợp lý nhất là gì?",
    "choices": [
      "Giới hạn maxPerRoute mặc định nhỏ; cần tăng defaultMaxPerRoute/maxTotal phù hợp",
      "API nội bộ không hỗ trợ HTTP keep-alive",
      "DNS phân giải chậm cho mỗi request",
      "JVM thiếu heap cho HttpClient"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-418",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 418",
    "topic": "concurrency-async",
    "canonId": "c-418",
    "prompt": "Metric event loop lag đo điều gì?",
    "choices": [
      "Số kết nối TCP đang mở",
      "Thời gian round-trip tới client",
      "Dung lượng bộ nhớ của event loop",
      "Độ trễ giữa thời điểm callback được lên lịch và thời điểm nó thực sự chạy"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-419",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 419",
    "topic": "tcp-congestion",
    "canonId": "c-419",
    "prompt": "Trên Linux, lệnh nào cho biết thuật toán congestion control mặc định đang dùng?",
    "choices": [
      "sysctl net.ipv4.tcp_congestion_control",
      "sysctl net.core.default_qdisc",
      "ip link show",
      "tc qdisc show"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-420",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 420",
    "topic": "db-pool",
    "canonId": "c-420",
    "prompt": "Cấu hình idleTimeout = 60000 nhưng số kết nối idle trong HikariCP không giảm khi tải thấp. Vì sao?",
    "choices": [
      "idleTimeout chỉ có tác dụng khi minimumIdle nhỏ hơn maximumPoolSize",
      "idleTimeout tính theo giờ chứ không phải mili giây",
      "Kết nối idle chỉ bị đóng khi DB khởi động lại",
      "idleTimeout chỉ áp dụng cho kết nối bị leak"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-421",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 421",
    "topic": "email-protocols",
    "canonId": "c-421",
    "prompt": "Chọn các phát biểu đúng về port SMTP.",
    "choices": [
      "Port 25 là lựa chọn khuyến nghị cho client người dùng gửi thư và hiếm khi bị nhà mạng chặn",
      "Port 465 dùng TLS ngầm định (implicit TLS) ngay khi kết nối",
      "Port 587 mã hóa ngay từ byte đầu tiên, không dùng STARTTLS",
      "Port 587 dùng cho submission và thường yêu cầu AUTH"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-422",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 422",
    "topic": "ipc-zerocopy",
    "canonId": "c-422",
    "prompt": "Demo đếm dòng file 20 GB bằng mmap: lần chạy đầu mất 60 s, lần thứ hai chỉ 8 s dù code không đổi. Giải thích và lưu ý benchmark là gì?",
    "choices": [
      "Lần đầu đọc từ đĩa (major page fault), lần hai dữ liệu đã nằm trong page cache; benchmark cần tách rõ cold/warm cache",
      "JIT tối ưu code làm nhanh gấp 7 lần",
      "Lần hai file đã bị nén lại",
      "Lần đầu kernel phải ghi file xuống đĩa"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-423",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 423",
    "topic": "iouring-buffers",
    "canonId": "c-423",
    "prompt": "Hàm submit_read() khai báo char buf[4096] cục bộ, gọi io_uring_prep_read với buf rồi return; về sau dữ liệu đọc được bị hỏng ngẫu nhiên. Nguyên nhân là gì?",
    "choices": [
      "Kernel không hỗ trợ buffer 4096 byte",
      "Thiếu cờ O_DIRECT khi mở file",
      "user_data không được đặt",
      "Buffer trên stack bị giải phóng trước khi thao tác hoàn tất; buffer phải còn hợp lệ cho đến khi nhận CQE"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-424",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 424",
    "topic": "concurrency-async",
    "canonId": "c-424",
    "prompt": "Hàng đợi tự cài dùng một monitor chung, producer và consumer đều chờ bằng wait() và đánh thức bằng notify(). Thỉnh thoảng toàn bộ hệ thống treo. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "Thiếu từ khóa volatile cho mảng dữ liệu",
      "notify() có thể đánh thức nhầm thread cùng loại (producer đánh thức producer) khiến mọi thread cùng chờ; dùng notifyAll() hoặc hai Condition notFull/notEmpty",
      "Hàng đợi quá nhỏ; cần tăng capacity",
      "JVM giới hạn số thread chờ trên một monitor"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-425",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 425",
    "topic": "iouring-buffers",
    "canonId": "c-425",
    "prompt": "Server Netty chạy vài giờ thì báo OutOfMemoryError: Direct buffer memory, trong khi heap vẫn ổn định. Hướng chẩn đoán đúng là gì?",
    "choices": [
      "Tăng -Xmx gấp đôi vì direct memory nằm trong heap",
      "Giảm số kết nối đồng thời xuống một nửa",
      "Chuyển sang java.io để tránh direct buffer",
      "Nghi ngờ ByteBuf không được release; bật leak detection, kiểm tra các nhánh lỗi/return sớm và giới hạn MaxDirectMemorySize phù hợp"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-426",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 426",
    "topic": "concurrency-async",
    "canonId": "c-426",
    "prompt": "Đặc điểm nào đúng với PriorityBlockingQueue?",
    "choices": [
      "Không giới hạn dung lượng, take() lấy phần tử ưu tiên cao nhất, put() không bao giờ chặn",
      "Giới hạn cố định, put() chặn khi đầy",
      "Giữ đúng thứ tự FIFO giữa các phần tử cùng độ ưu tiên",
      "Không an toàn khi dùng từ nhiều thread"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-427",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 427",
    "topic": "ipc-zerocopy",
    "canonId": "c-427",
    "prompt": "Zero-copy trong truyền file qua mạng có nghĩa là gì?",
    "choices": [
      "Giảm hoặc loại bỏ việc CPU sao chép dữ liệu giữa kernel space và user space",
      "Truyền file mà không cần bộ nhớ",
      "Nén file để kích thước bằng 0",
      "Không cần ACK khi truyền"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-428",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 428",
    "topic": "quic-http3",
    "canonId": "c-428",
    "prompt": "Server QUIC đang bị flood gói Initial với IP nguồn giả mạo. Cơ chế nào giúp xác thực địa chỉ client trước khi cấp phát trạng thái, và chi phí là gì?",
    "choices": [
      "Gửi CONNECTION_CLOSE cho mọi Initial; không có chi phí",
      "Gửi gói Retry chứa token, client phải gửi lại Initial kèm token; tốn thêm 1 RTT",
      "Chuyển client sang TCP; tốn thêm 2 RTT",
      "Tăng giới hạn anti-amplification lên 10 lần; không có chi phí"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-429",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 429",
    "topic": "concurrency-async",
    "canonId": "c-429",
    "prompt": "Chọn các phát biểu đúng về timeout và cancellation trong asyncio.",
    "choices": [
      "Nên bắt và nuốt CancelledError trong except Exception để task tiếp tục chạy",
      "async with asyncio.timeout(5) hủy khối code nếu vượt quá 5 giây",
      "task.cancel() dừng ngay task kể cả khi đang chạy vòng lặp CPU không có await",
      "Từ Python 3.8, CancelledError kế thừa BaseException nên không bị except Exception bắt"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-430",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 430",
    "topic": "game-server",
    "canonId": "c-430",
    "prompt": "Cách load test game server sát thực tế nhất là gì?",
    "choices": [
      "Gửi HTTP GET liên tục tới server",
      "Ping server với tần suất cao",
      "Chạy một client thật trong vài phút",
      "Dùng bot giả lập client gửi input như người chơi thật, đo p99 thời gian tick, băng thông và độ trễ"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-431",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 431",
    "topic": "quic-http3",
    "canonId": "c-431",
    "prompt": "Trang web tải 50 tài nguyên song song trên mạng mất gói 2%. Vì sao HTTP/3 thường tốt hơn HTTP/2?",
    "choices": [
      "HTTP/3 nén header tốt hơn nên ít byte hơn",
      "HTTP/3 dùng nhiều kết nối TCP song song",
      "HTTP/3 không bao giờ bị mất gói",
      "Với HTTP/2 trên TCP, một segment mất chặn mọi stream; với QUIC chỉ stream bị ảnh hưởng phải chờ"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-432",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 432",
    "topic": "load-balancing",
    "canonId": "c-432",
    "prompt": "Thuật toán round-robin phân phối request như thế nào?",
    "choices": [
      "Lần lượt gửi request tới từng backend theo thứ tự vòng tròn",
      "Gửi tới backend có ít kết nối nhất",
      "Gửi tới backend có độ trễ thấp nhất",
      "Gửi tới backend được chọn theo hash của IP client"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-433",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 433",
    "topic": "streaming-backpressure",
    "canonId": "c-433",
    "prompt": "Credit-based flow control hoạt động như thế nào?",
    "choices": [
      "Sender gửi tối đa tốc độ rồi receiver drop phần thừa",
      "Receiver gửi NACK cho mỗi gói bị mất",
      "Sender và receiver thỏa thuận tốc độ cố định khi kết nối",
      "Receiver cấp credit (số byte/phần tử được phép) cho sender; sender chỉ gửi trong giới hạn credit"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-434",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 434",
    "topic": "game-server",
    "canonId": "c-434",
    "prompt": "Mô hình deterministic lockstep thường dùng trong game RTS hoạt động thế nào?",
    "choices": [
      "Server gửi toàn bộ state của mọi unit cho client mỗi tick",
      "Mỗi client tự mô phỏng độc lập không cần đồng bộ",
      "Client gửi ảnh chụp màn hình để server kiểm tra",
      "Chỉ truyền lệnh của người chơi; mọi bên mô phỏng tất định cùng lệnh tại cùng tick nên state giống nhau"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-435",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 435",
    "topic": "iouring-buffers",
    "canonId": "c-435",
    "prompt": "Cần gửi header 20 byte và body 1 MB đang nằm ở hai buffer khác nhau. Cách hiệu quả nhất là gì?",
    "choices": [
      "Dùng gathering write (GatheringByteChannel.write(ByteBuffer[]) / writev) gửi cả hai trong một lời gọi",
      "Cấp buffer mới 1 MB + 20 byte rồi sao chép cả hai vào",
      "Gửi header và body bằng hai kết nối TCP khác nhau",
      "Chuyển body sang String rồi nối với header"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-436",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 436",
    "topic": "icmp-multicast",
    "canonId": "c-436",
    "prompt": "Theo RFC 792, phần data của một ICMP error message (vd Destination Unreachable) phải chứa gì?",
    "choices": [
      "Toàn bộ gói tin gốc bất kể kích thước",
      "Chỉ địa chỉ IP nguồn và đích của gói gốc",
      "IP header của gói gốc cùng 8 byte đầu tiên của payload gốc",
      "Checksum của gói gốc để nguồn đối chiếu"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-437",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 437",
    "topic": "streaming-backpressure",
    "canonId": "c-437",
    "prompt": "Producer phát nhanh hơn consumer xử lý và dữ liệu được đẩy vào hàng đợi không giới hạn. Hậu quả là gì?",
    "choices": [
      "Consumer tự động tăng tốc theo producer",
      "Bộ nhớ tăng liên tục, độ trễ tăng dần và có thể dẫn đến OutOfMemoryError",
      "Producer tự giảm tốc vì hàng đợi đầy",
      "Dữ liệu tự được nén lại để tiết kiệm bộ nhớ"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-438",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 438",
    "topic": "tcp-congestion",
    "canonId": "c-438",
    "prompt": "Trong demo mô phỏng nghẽn, tc qdisc netem được dùng để làm gì?",
    "choices": [
      "Chọn thuật toán congestion control cho từng socket",
      "Giả lập độ trễ, jitter và mất gói trên một interface",
      "Đo throughput giữa client và server",
      "Theo dõi cwnd của từng kết nối TCP"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-439",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 439",
    "topic": "soap-ws",
    "canonId": "c-439",
    "prompt": "Những annotation nào sau đây thuộc về JAX-WS và thường được dùng khi xây dựng SOAP Web Service bằng Java?",
    "choices": [
      "@WebService",
      "@RequestMapping",
      "@WebMethod",
      "@WebParam"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-440",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 440",
    "topic": "rmi",
    "canonId": "c-440",
    "prompt": "So sánh RMI, gRPC và message queue, những phát biểu nào sau đây là chính xác?",
    "choices": [
      "RMI phù hợp nhất khi toàn bộ hệ thống đồng nhất trên nền tảng Java và cần mô hình gọi đối tượng chặt chẽ",
      "Cả ba công nghệ luôn có thể thay thế lẫn nhau hoàn toàn trong mọi tình huống mà không ảnh hưởng đến kiến trúc hệ thống",
      "Message queue là lựa chọn tốt hơn khi cần xử lý bất đồng bộ và giảm coupling thời gian giữa các dịch vụ",
      "gRPC phù hợp cho giao tiếp hiệu năng cao, đa ngôn ngữ giữa các microservices"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-441",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 441",
    "topic": "concurrency-async",
    "canonId": "c-441",
    "prompt": "Một thư viện dùng loop.add_reader() báo NotImplementedError khi chạy trên Windows với Python 3.8+. Nguyên nhân và cách xử lý là gì?",
    "choices": [
      "Windows không hỗ trợ socket TCP",
      "Thiếu quyền Administrator",
      "Cần cài uvloop trên Windows",
      "Event loop mặc định trên Windows là ProactorEventLoop (IOCP), không hỗ trợ add_reader; dùng SelectorEventLoop (WindowsSelectorEventLoopPolicy)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-442",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 442",
    "topic": "iouring-buffers",
    "canonId": "c-442",
    "prompt": "Vì sao io_uring đạt IOPS cao hơn nhiều trên NVMe so với vòng lặp pread() đơn luồng?",
    "choices": [
      "io_uring nén dữ liệu trước khi đọc",
      "io_uring bỏ qua page cache trong mọi trường hợp",
      "io_uring dùng DMA còn pread() thì không",
      "io_uring giữ nhiều request in-flight (queue depth cao), khai thác khả năng song song của SSD"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-443",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 443",
    "topic": "concurrency-async",
    "canonId": "c-443",
    "prompt": "Chọn các mô tả đúng về hành vi của BlockingQueue khi hàng đợi đầy hoặc rỗng.",
    "choices": [
      "offer(e) trả về false nếu hàng đợi có giới hạn đã đầy",
      "add(e) chặn thread cho đến khi có chỗ trống",
      "remove() chặn thread khi hàng đợi rỗng",
      "put(e) chặn thread cho đến khi có chỗ trống"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-444",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 444",
    "topic": "soap-ws",
    "canonId": "c-444",
    "prompt": "Những tình huống nào sau đây SOAP-based Web Service vẫn là lựa chọn phù hợp hơn REST hoặc gRPC?",
    "choices": [
      "Hệ thống doanh nghiệp yêu cầu giao dịch có tính toàn vẹn và bảo mật nghiêm ngặt theo chuẩn WS-Security",
      "Ứng dụng di động cần độ trễ thấp nhất và băng thông tối thiểu cho hàng triệu client",
      "Dịch vụ cần hỗ trợ giao dịch phân tán phức tạp với yêu cầu chuẩn hóa hợp đồng WSDL chặt chẽ",
      "Hệ thống tích hợp với các đối tác lớn đã có sẵn hạ tầng SOAP/WSDL ổn định lâu năm"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-445",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 445",
    "topic": "ipc-zerocopy",
    "canonId": "c-445",
    "prompt": "Chọn các phát biểu đúng về memfd_create kết hợp SCM_RIGHTS trong IPC.",
    "choices": [
      "memfd_create tạo file thường trên ổ đĩa",
      "memfd_create tạo file ẩn danh trong RAM, có thể mmap để chia sẻ",
      "Bên nhận phải biết pathname của memfd mới mmap được",
      "File sealing (F_SEAL_WRITE, F_SEAL_SHRINK) giúp bên nhận tin nội dung/kích thước không bị thay đổi"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-446",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 446",
    "topic": "tcp-congestion",
    "canonId": "c-446",
    "prompt": "Pha ProbeRTT của BBR được thực hiện như thế nào?",
    "choices": [
      "Tăng cwnd gấp đôi trong 1 RTT để đo RTT lớn nhất",
      "Khoảng mỗi 10 giây, giảm cwnd xuống ~4 gói trong ít nhất 200 ms để đo RTT nhỏ nhất thực",
      "Gửi ICMP Echo song song để ước lượng RTT",
      "Chỉ đo RTT trên gói SYN khi thiết lập kết nối"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-447",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 447",
    "topic": "db-pool",
    "canonId": "c-447",
    "prompt": "Metric pending threads của connection pool cho biết điều gì?",
    "choices": [
      "Số thread đang chờ để lấy kết nối từ pool",
      "Số kết nối đang thực thi truy vấn",
      "Số kết nối idle trong pool",
      "Số truy vấn đang chờ trên database"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-448",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 448",
    "topic": "reliable-udp",
    "canonId": "c-448",
    "prompt": "Thuật toán Karn quy định gì khi ước lượng RTT?",
    "choices": [
      "Luôn lấy mẫu RTT từ lần gửi lại gần nhất",
      "Không lấy mẫu RTT từ gói đã retransmit vì không biết ACK ứng với lần gửi nào",
      "Chỉ lấy mẫu RTT khi nhận được duplicate ACK",
      "Đặt RTO cố định bằng 2 lần RTT đầu tiên đo được"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-449",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 449",
    "topic": "game-server",
    "canonId": "c-449",
    "prompt": "Trận lockstep bị desync: hai client thấy kết quả khác nhau. Chọn các cách phát hiện và khoanh vùng lỗi.",
    "choices": [
      "Trao đổi checksum/hash state định kỳ giữa các bên",
      "Tăng tick rate để giảm khả năng desync",
      "Ghi log lệnh theo tick để replay và tìm tick bắt đầu lệch",
      "Tính hash riêng cho từng hệ thống con để xác định phần gây lệch"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-450",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 450",
    "topic": "load-balancing",
    "canonId": "c-450",
    "prompt": "Tăng số vnode mỗi node từ 16 lên 1024 trong cụm lưu trữ. Tác động hợp lý nhất là gì?",
    "choices": [
      "Phân bố đều hơn mà không có chi phí đi kèm",
      "Lookup chậm hơn O(N) lần do phải duyệt mọi vnode",
      "Phân bố đều hơn nhưng metadata lớn hơn, nhiều dải nhỏ làm repair/streaming và vận hành phức tạp hơn",
      "Dữ liệu tự động được nhân bản 1024 lần"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-451",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 451",
    "topic": "icmp-multicast",
    "canonId": "c-451",
    "prompt": "IGMP snooping trên switch có tác dụng gì?",
    "choices": [
      "Chuyển IGMP thành PIM để định tuyến giữa các VLAN",
      "Chặn mọi gói multicast đi vào switch",
      "Gán địa chỉ multicast cho host qua DHCP",
      "Nghe thông điệp IGMP để chỉ chuyển multicast tới port có thành viên thay vì flood như broadcast"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-452",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 452",
    "topic": "soap-ws",
    "canonId": "c-452",
    "prompt": "Cơ chế tiền nhiệm của MTOM, cho phép đính kèm dữ liệu nhị phân bên ngoài SOAP Envelope theo chuẩn MIME multipart, được gọi là gì?",
    "choices": [
      "WS-ReliableMessaging",
      "SOAP with Attachments (SwA)",
      "WS-Addressing",
      "XML Digital Signature"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-453",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 453",
    "topic": "game-server",
    "canonId": "c-453",
    "prompt": "Vì sao game server thường mô phỏng với fixed timestep thay vì variable timestep?",
    "choices": [
      "Kết quả mô phỏng ổn định, tất định và dễ tái tạo, không phụ thuộc độ dài từng vòng lặp",
      "Fixed timestep luôn dùng ít CPU hơn",
      "Variable timestep không chạy được trên Linux",
      "Fixed timestep cho phép bỏ qua xử lý input"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-454",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 454",
    "topic": "quic-http3",
    "canonId": "c-454",
    "prompt": "Thiết kế thí nghiệm so sánh QUIC với TCP một cách công bằng. Chọn các quyết định đúng.",
    "choices": [
      "Dùng cùng thuật toán congestion control (vd cùng CUBIC hoặc cùng BBR) cho cả hai",
      "So QUIC với HTTP/1.1 không mã hóa trên TCP để thấy rõ chi phí mã hóa",
      "So sánh với stack tương đương TCP + TLS 1.3 + HTTP/2",
      "Lặp nhiều lần, báo cáo phân phối (median, p95) trên nhiều kịch bản mạng"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-455",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 455",
    "topic": "icmp-multicast",
    "canonId": "c-455",
    "prompt": "Traceroute dùng ICMP Echo làm probe. Khi nhận Time Exceeded, công cụ khớp nó với probe đã gửi bằng cách nào?",
    "choices": [
      "Đọc Identifier/Sequence trong header của chính gói Time Exceeded",
      "Dựa vào địa chỉ IP nguồn của gói Time Exceeded",
      "Phân tích IP header và 8 byte gốc nhúng trong data để lấy Identifier/Sequence của probe",
      "Dựa vào thứ tự đến, giả định reply về đúng thứ tự gửi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-456",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 456",
    "topic": "icmp-multicast",
    "canonId": "c-456",
    "prompt": "Giá trị mặc định của IP_MULTICAST_TTL trên socket là bao nhiêu và hệ quả là gì?",
    "choices": [
      "64, gói đi được qua nhiều router",
      "255, gói đi tới mọi mạng",
      "1, gói không ra khỏi subnet cục bộ",
      "0, gói chỉ tới chính host gửi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-457",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 457",
    "topic": "iouring-buffers",
    "canonId": "c-457",
    "prompt": "Server giữ 100.000 kết nối, mỗi kết nối cấp sẵn buffer đọc 64 KB cố định nên tốn ~6,4 GB dù phần lớn kết nối idle. Chọn các giải pháp đúng.",
    "choices": [
      "Tăng heap của JVM lên 16 GB",
      "Chỉ cấp buffer khi có dữ liệu đến và trả về pool ngay sau khi xử lý",
      "Bắt đầu với buffer nhỏ và điều chỉnh theo lượng đọc thực tế (vd AdaptiveRecvByteBufAllocator)",
      "Dùng buffer đọc chung cho mỗi event loop thread hoặc provided buffers của io_uring"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-458",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 458",
    "topic": "rmi",
    "canonId": "c-458",
    "prompt": "Exception nào thường xảy ra khi client không thể thiết lập kết nối mạng tới RMI server (ví dụ server chưa chạy)?",
    "choices": [
      "ConnectException",
      "NotBoundException",
      "ClassCastException",
      "NullPointerException"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-459",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 459",
    "topic": "concurrency-async",
    "canonId": "c-459",
    "prompt": "uvloop là gì?",
    "choices": [
      "Framework web cạnh tranh với Tornado",
      "Event loop thay thế cho asyncio, viết trên libuv, thường nhanh hơn loop mặc định",
      "Thư viện mã hóa cho asyncio",
      "Phiên bản Twisted chạy trên PyPy"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-460",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 460",
    "topic": "reliable-udp",
    "canonId": "c-460",
    "prompt": "Header tự định nghĩa cho reliable UDP nên chứa những trường nào?",
    "choices": [
      "Địa chỉ MAC đích để switch chuyển đúng cổng",
      "Sequence number của gói dữ liệu",
      "TTL để giới hạn số hop gói đi qua",
      "Loại gói như DATA, ACK, FIN"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-461",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 461",
    "topic": "icmp-multicast",
    "canonId": "c-461",
    "prompt": "Ứng dụng muốn nhận mọi nguồn của nhóm 239.5.5.5 ngoại trừ nguồn gây nhiễu 10.0.0.66. Cách làm phù hợp với IGMPv3 là gì?",
    "choices": [
      "Join (10.0.0.66, 239.5.5.5) rồi bỏ qua dữ liệu nhận được",
      "Đặt TTL = 0 cho nguồn 10.0.0.66",
      "Dùng IP_MULTICAST_LOOP để loại nguồn không mong muốn",
      "Join nhóm ở chế độ any-source rồi chặn nguồn (EXCLUDE), vd MembershipKey.block(10.0.0.66)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-462",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 462",
    "topic": "soap-ws",
    "canonId": "c-462",
    "prompt": "Những yếu tố nào sau đây cần cân nhắc khi quyết định có nên áp dụng MTOM cho một SOAP Web Service hay không?",
    "choices": [
      "Khả năng hỗ trợ MTOM/XOP của các client đối tác đang tích hợp với dịch vụ",
      "MTOM luôn là lựa chọn tối ưu duy nhất bất kể đặc điểm dữ liệu truyền tải",
      "Chi phí xử lý CPU và băng thông mạng giữa các phương án Base64 và MTOM",
      "Kích thước và tần suất truyền tải dữ liệu nhị phân trong hệ thống"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-463",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 463",
    "topic": "load-balancing",
    "canonId": "c-463",
    "prompt": "Thuật toán least connections chọn backend nào?",
    "choices": [
      "Backend có ID nhỏ nhất",
      "Backend đang có ít kết nối hoạt động nhất",
      "Backend được thêm vào pool gần nhất",
      "Backend có CPU mạnh nhất"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-464",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 464",
    "topic": "streaming-backpressure",
    "canonId": "c-464",
    "prompt": "Chọn các metric quan trọng để phát hiện backpressure trong hệ thống streaming.",
    "choices": [
      "Độ dài hàng đợi/mức chiếm dụng buffer theo thời gian",
      "Số dòng code của consumer",
      "Phiên bản JVM đang chạy",
      "Consumer lag và độ trễ end-to-end"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-465",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 465",
    "topic": "game-server",
    "canonId": "c-465",
    "prompt": "Chọn các thành phần cốt lõi của một state machine.",
    "choices": [
      "Tập các trạng thái",
      "Port mạng dùng để lắng nghe",
      "Database bắt buộc lưu mọi trạng thái",
      "Các sự kiện và quy tắc chuyển trạng thái"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "bs-466",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 466",
    "topic": "rmi",
    "canonId": "c-466",
    "prompt": "Khi client gọi lookup() trên RMI Registry, những kết quả/tình huống nào có thể xảy ra?",
    "choices": [
      "Tự động tạo mới một remote object trên server nếu tên chưa tồn tại",
      "Trả về một stub tham chiếu tới remote object nếu tên tồn tại",
      "Ném NotBoundException nếu tên chưa được đăng ký",
      "Ném RemoteException nếu không thể kết nối tới registry"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-467",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 467",
    "topic": "icmp-multicast",
    "canonId": "c-467",
    "prompt": "Traceroute mặc định trên Linux (UDP probe) nhận biết đã tới đích khi nhận được gì?",
    "choices": [
      "ICMP Echo Reply (Type 0) từ đích",
      "ICMP Time Exceeded Code 1 từ đích",
      "ICMP Port Unreachable (Type 3, Code 3) vì probe gửi tới port cao không có dịch vụ",
      "TCP SYN-ACK từ port 33434 của đích"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-468",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 468",
    "topic": "streaming-backpressure",
    "canonId": "c-468",
    "prompt": "Cơ chế high/low watermark trong flow control dùng để làm gì?",
    "choices": [
      "Đánh dấu message quan trọng",
      "Dừng nhận khi lượng dữ liệu chờ vượt high, chỉ nhận lại khi xuống dưới low, tránh bật/tắt liên tục",
      "Giới hạn kích thước mỗi message",
      "Đo độ trễ mạng giữa hai node"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-469",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 469",
    "topic": "streaming-backpressure",
    "canonId": "c-469",
    "prompt": "Request chờ trong hàng đợi lâu hơn timeout của client nhưng vẫn được worker xử lý, gây lãng phí khi quá tải. Cách cải thiện là gì?",
    "choices": [
      "Tăng timeout phía client lên 10 phút",
      "Gắn deadline cho mỗi request; worker bỏ qua request đã hết hạn trước khi xử lý",
      "Xử lý request theo thứ tự ngẫu nhiên",
      "Tăng dung lượng hàng đợi gấp đôi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-470",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 470",
    "topic": "reliable-udp",
    "canonId": "c-470",
    "prompt": "Receiver gửi cumulative ACK với giá trị N (theo kiểu TCP: next expected). Ý nghĩa của ACK này là gì?",
    "choices": [
      "Receiver chỉ vừa nhận được đúng gói N",
      "Receiver đã nhận đủ mọi gói có seq nhỏ hơn N và đang chờ gói N",
      "Receiver yêu cầu sender gửi lại toàn bộ từ gói 0 đến N",
      "Receiver còn trống N slot trong bộ đệm nhận"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-471",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 471",
    "topic": "streaming-backpressure",
    "canonId": "c-471",
    "prompt": "Nhiều luồng dữ liệu logic được ghép (multiplex) trên một kết nối TCP; một luồng có consumer chậm làm mọi luồng khác cũng bị chậm. Vì sao và cần gì?",
    "choices": [
      "TCP flow control chỉ có một cửa sổ cho cả kết nối; dữ liệu luồng chậm chiếm cửa sổ nên cần flow control riêng cho từng luồng ở tầng ứng dụng",
      "Vì TCP không có flow control",
      "Vì luồng chậm làm tăng TTL của gói",
      "Vì kernel ưu tiên luồng có ID nhỏ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-472",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 472",
    "topic": "db-pool",
    "canonId": "c-472",
    "prompt": "HikariCP khuyến nghị cấu hình minimumIdle như thế nào để có hiệu năng ổn định?",
    "choices": [
      "Đặt minimumIdle = 0 để tiết kiệm tài nguyên",
      "Đặt minimumIdle lớn hơn maximumPoolSize",
      "Đặt minimumIdle = 1 và để pool tự co giãn",
      "Không đặt (mặc định bằng maximumPoolSize) để có pool kích thước cố định"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-473",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 473",
    "topic": "concurrency-async",
    "canonId": "c-473",
    "prompt": "Nâng cấp demo web server đa luồng để chịu tải production. Chọn các quyết định đúng.",
    "choices": [
      "Dùng ThreadPoolExecutor với hàng đợi có giới hạn và trả 503 khi quá tải",
      "Dùng newCachedThreadPool để luôn đáp ứng mọi burst",
      "Đặt read timeout và idle timeout cho kết nối keep-alive",
      "Theo dõi active threads, queue size và latency để điều chỉnh pool"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-474",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 474",
    "topic": "game-server",
    "canonId": "c-474",
    "prompt": "Vì sao cập nhật vị trí real-time trong game thường dùng giao thức tùy biến trên UDP thay vì TCP?",
    "choices": [
      "UDP luôn đảm bảo thứ tự và không mất gói",
      "TCP không hỗ trợ gói nhỏ",
      "UDP có mã hóa mặc định",
      "Mất một gói trên TCP làm chặn các cập nhật mới hơn do retransmit và head-of-line blocking, trong khi dữ liệu cũ không còn giá trị"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-475",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 475",
    "topic": "db-pool",
    "canonId": "c-475",
    "prompt": "API có SLA 2 giây nhưng pool dùng connectionTimeout mặc định 30 giây. Vấn đề và cách điều chỉnh là gì?",
    "choices": [
      "Không vấn đề gì vì timeout dài giúp ít lỗi hơn",
      "Cần tăng connectionTimeout lên 60 giây cho an toàn",
      "Cần đặt connectionTimeout = 0 để chờ vô hạn",
      "Thread có thể chờ vượt SLA và gây dồn ứ dây chuyền; nên đặt connectionTimeout nhỏ hơn SLA để fail fast"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-476",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 476",
    "topic": "email-protocols",
    "canonId": "c-476",
    "prompt": "Cơ chế XOAUTH2/OAUTHBEARER khi đăng nhập IMAP/SMTP có lợi ích gì?",
    "choices": [
      "Dùng access token OAuth 2.0 thay mật khẩu, có thời hạn, thu hồi được và tương thích MFA",
      "Không cần TLS vì token đã được mã hóa",
      "Cho phép đăng nhập không cần tài khoản",
      "Tăng tốc độ gửi thư"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-477",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 477",
    "topic": "concurrency-async",
    "canonId": "c-477",
    "prompt": "ExecutorCompletionService trong Java giúp gì khi fan-out nhiều task tới backend?",
    "choices": [
      "Đảm bảo task hoàn thành theo đúng thứ tự submit",
      "Tự động retry các task thất bại",
      "Giới hạn số task đồng thời",
      "Cho phép lấy kết quả theo thứ tự task hoàn thành trước, không phải chờ theo thứ tự submit"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-478",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 478",
    "topic": "dht-p2p",
    "canonId": "c-478",
    "prompt": "Trong Chord, key k được lưu tại node nào?",
    "choices": [
      "Node có ID gần k nhất theo XOR",
      "successor(k): node đầu tiên có ID ≥ k theo chiều kim đồng hồ trên vòng",
      "Node có ID nhỏ nhất trong mạng",
      "Node đã chèn key k lần đầu"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-479",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 479",
    "topic": "soap-ws",
    "canonId": "c-479",
    "prompt": "Annotation nào dùng để chỉ định một phương thức cụ thể trong lớp Web Service là một operation có thể được gọi từ xa?",
    "choices": [
      "@WebService",
      "@XmlMimeType",
      "@Endpoint",
      "@WebMethod"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-480",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 480",
    "topic": "tcp-congestion",
    "canonId": "c-480",
    "prompt": "Chọn các nhận định đúng về hạn chế của BBRv1 và hướng cải tiến.",
    "choices": [
      "BBRv1 giảm pacing rate một nửa mỗi khi mất gói giống Reno",
      "ProbeRTT làm throughput sụt định kỳ, ảnh hưởng ứng dụng nhạy độ trễ",
      "BBRv2/v3 bổ sung tín hiệu mất gói và ECN vào mô hình điều khiển",
      "Nhiều luồng BBRv1 chung bottleneck có thể duy trì hàng đợi thường trực do cwnd giới hạn ở 2 × BDP"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "bs-481",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 481",
    "topic": "soap-ws",
    "canonId": "c-481",
    "prompt": "So với việc nhúng dữ liệu nhị phân dưới dạng Base64 trực tiếp trong SOAP Body, MTOM mang lại lợi ích chính nào?",
    "choices": [
      "Tăng gấp đôi độ bảo mật của thông điệp mà không cần cấu hình thêm",
      "Cho phép loại bỏ hoàn toàn nhu cầu sử dụng SOAP Envelope",
      "Giảm kích thước thông điệp truyền tải và giảm chi phí CPU cho việc encode/decode vì dữ liệu nhị phân được gửi ở dạng gốc, tách biệt khỏi phần XML",
      "Chuyển đổi tự động toàn bộ giao thức truyền tải sang UDP để tăng tốc độ"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-482",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 482",
    "topic": "concurrency-async",
    "canonId": "c-482",
    "prompt": "Khi tự cài hàng đợi bằng wait()/notifyAll(), vì sao phải kiểm tra điều kiện trong vòng while thay vì if?",
    "choices": [
      "Vì while chạy nhanh hơn if",
      "Để giảm số lần lấy monitor",
      "Thread có thể thức dậy giả (spurious wakeup) hoặc điều kiện đã bị thread khác thay đổi trước khi nó chạy lại",
      "Vì Java không cho dùng wait() trong khối if"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-483",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 483",
    "topic": "load-balancing",
    "canonId": "c-483",
    "prompt": "Chọn các thuật toán yêu cầu LB theo dõi trạng thái động của backend.",
    "choices": [
      "Round-robin thuần",
      "Least connections",
      "Random",
      "Least response time (vd EWMA latency)"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-484",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 484",
    "topic": "quic-http3",
    "canonId": "c-484",
    "prompt": "RFC 9002 mô tả thuật toán congestion control mặc định nào cho QUIC?",
    "choices": [
      "Không có, QUIC gửi với tốc độ tối đa",
      "BBR là bắt buộc",
      "Thuật toán kiểu NewReno; các implementation có thể dùng CUBIC, BBR",
      "Vegas dựa trên độ trễ"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-485",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 485",
    "topic": "soap-ws",
    "canonId": "c-485",
    "prompt": "Những phát biểu nào sau đây đúng về MTOM trong SOAP Web Service?",
    "choices": [
      "MTOM giúp truyền dữ liệu nhị phân mà không cần mã hóa Base64 toàn bộ trong XML",
      "MTOM là cơ chế bắt buộc phải sử dụng trong mọi thông điệp SOAP dù có hay không có dữ liệu nhị phân",
      "MTOM có thể được cấu hình thông qua annotation hoặc BindingType trong JAX-WS",
      "MTOM giúp giảm chi phí CPU cho việc encode/decode dữ liệu nhị phân lớn"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "bs-486",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung · Câu 486",
    "topic": "streaming-backpressure",
    "canonId": "c-486",
    "prompt": "Poison pill trong mẫu producer-consumer là gì?",
    "choices": [
      "Message bị lỗi cần đưa vào dead-letter queue",
      "Phần tử đặc biệt đưa vào hàng đợi để báo consumer dừng xử lý",
      "Message có độ ưu tiên cao nhất",
      "Gói tin độc hại từ mạng cần lọc bỏ"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-487",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 1",
    "topic": "load-balancing",
    "canonId": "c-487",
    "prompt": "Connection draining khi gỡ một backend có nghĩa là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Ngừng nhận kết nối mới và chờ kết nối cũ hoàn tất",
      "Đóng ngay mọi kết nối đang mở tới backend đó",
      "Xóa toàn bộ cache của backend trước khi gỡ",
      "Chuyển các kết nối hiện tại sang backend khác giữa chừng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-488",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 2",
    "topic": "concurrency-async",
    "canonId": "c-488",
    "prompt": "Server cần giữ 50.000 kết nối WebSocket phần lớn idle. Vì sao mô hình async phù hợp hơn thread-per-connection? (Chọn 1 đáp án đúng)",
    "choices": [
      "Async không cần giữ socket cho các kết nối đang idle",
      "Async tự động nén dữ liệu WebSocket nên tốn ít băng thông hơn",
      "Mỗi kết nối chỉ tốn một coroutine, không cần thread riêng",
      "Thread không hỗ trợ WebSocket nên buộc phải dùng async"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-489",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 3",
    "topic": "concurrency-async",
    "canonId": "c-489",
    "prompt": "Khi so sánh hiệu năng asyncio, Twisted và Tornado, cần cố định những yếu tố nào? (Chọn 2 đáp án đúng)",
    "choices": [
      "Mỗi framework dùng một phiên bản Python khác nhau",
      "Cùng giao thức và cùng logic xử lý trong handler",
      "Cùng số process/worker và cùng loại event loop",
      "Mỗi framework chạy trên một phần cứng khác nhau"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-490",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 4",
    "topic": "ipc-zerocopy",
    "canonId": "c-490",
    "prompt": "Chọn các phát biểu đúng về quyền truy cập UDS dạng pathname trên Linux. (Chọn 2 đáp án đúng)",
    "choices": [
      "Quyền được kiểm tra theo số port giống TCP",
      "Có thể giới hạn truy cập bằng chmod/chown file socket hoặc thư mục chứa nó",
      "Client cần quyền write trên file socket để connect()",
      "Mọi user đều connect được, quyền file không có tác dụng"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-491",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 5",
    "topic": "load-balancing",
    "canonId": "c-177",
    "prompt": "Chọn các tham số cấu hình quan trọng của active health check. (Chọn 2 đáp án đúng)",
    "choices": [
      "Số lần thử lại request của client khi gặp lỗi",
      "Ngưỡng số lần thất bại hoặc thành công liên tiếp",
      "Chu kỳ tính lại trọng số chia tải của backend",
      "Khoảng thời gian giữa các lần kiểm tra"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-492",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 6",
    "topic": "iouring-buffers",
    "canonId": "c-097",
    "prompt": "Ring buffer có dung lượng N là lũy thừa của 2. Cách tính vị trí slot hiệu quả từ chỉ số tăng dần i là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "i >> (N − 1)",
      "i & (N − 1)",
      "i | (N − 1)",
      "i % (N − 1)"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-493",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 7",
    "topic": "concurrency-async",
    "canonId": "c-491",
    "prompt": "Chọn các cách đúng để Twisted tương tác với asyncio. (Chọn 2 đáp án đúng)",
    "choices": [
      "Gọi reactor.run() bên trong mỗi coroutine của asyncio",
      "Dùng Deferred.fromFuture/asFuture để chuyển đổi qua lại",
      "Cài asyncioreactor để Twisted chạy trên event loop của asyncio",
      "Twisted không thể chạy chung với asyncio dưới mọi hình thức"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-494",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 8",
    "topic": "soap-ws",
    "canonId": "c-492",
    "prompt": "Thành phần nào trong WSDL mô tả các phương thức/toán tử (operation) mà dịch vụ cung cấp, cùng thông điệp đầu vào và đầu ra? (Chọn 1 đáp án đúng)",
    "choices": [
      "binding",
      "service",
      "portType",
      "types"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-495",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 9",
    "topic": "load-balancing",
    "canonId": "c-493",
    "prompt": "Dịch vụ gRPC (HTTP/2) đặt sau L4 LB nhưng một backend nhận phần lớn request. Nguyên nhân và cách khắc phục là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "L4 chỉ chia theo kết nối dài; cần L7 LB chia theo request",
      "L4 LB dùng IP hash làm mặc định; cần đổi sang round-robin",
      "Backend đó có CPU mạnh hơn; cần đặt lại trọng số cho đều",
      "gRPC không hỗ trợ cân bằng tải; cần chuyển sang dùng REST"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-496",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 10",
    "topic": "rmi",
    "canonId": "c-494",
    "prompt": "Những phát biểu nào sau đây đúng về kiến trúc RMI? (Chọn 3 đáp án đúng)",
    "choices": [
      "Marshalling là quá trình chuyển tham số thành dạng truyền được qua mạng",
      "Skeleton (ở các phiên bản cũ) nằm ở phía server để nhận và giải mã lời gọi",
      "Stub nằm ở phía client và đại diện cho đối tượng remote",
      "RMI Registry lưu trữ toàn bộ dữ liệu nghiệp vụ của server"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-497",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 11",
    "topic": "icmp-multicast",
    "canonId": "c-495",
    "prompt": "Chọn các phát biểu đúng về ICMP Echo Request/Reply. (Chọn 2 đáp án đúng)",
    "choices": [
      "Echo Request được gửi tới port 7 giống dịch vụ Echo",
      "Echo Reply phải chứa lại nguyên payload của Echo Request",
      "RFC 792 bắt buộc Identifier phải bằng PID tiến trình",
      "Echo Reply có Type = 0"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "bs-498",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 12",
    "topic": "soap-ws",
    "canonId": "c-387",
    "prompt": "Trong JAX-WS, để bật MTOM cho một endpoint, annotation nào thường được sử dụng cùng với thuộc tính kích hoạt tương ứng? (Chọn 1 đáp án đúng)",
    "choices": [
      "@MTOM(enabled=true) trên lớp triển khai endpoint",
      "@WebMethod(mtom=true) trên từng phương thức",
      "@WebService(mtom=true) trên lớp triển khai endpoint",
      "@XmlRootElement(mtom=true) trên lớp dữ liệu"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-499",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 13",
    "topic": "quic-http3",
    "canonId": "c-496",
    "prompt": "Hai bit thấp của Stream ID xác định bên khởi tạo và chiều truyền. Stream ID = 4 là loại stream nào? (Chọn 1 đáp án đúng)",
    "choices": [
      "Server-initiated, bidirectional",
      "Client-initiated, unidirectional",
      "Client-initiated, bidirectional",
      "Server-initiated, unidirectional"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-500",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 14",
    "topic": "iouring-buffers",
    "canonId": "c-497",
    "prompt": "Chọn các phát biểu đúng về chế độ IOPOLL. (Chọn 3 đáp án đúng)",
    "choices": [
      "Giảm độ trễ nhưng tốn CPU do busy polling",
      "Thăm dò completion chủ động thay vì chờ interrupt",
      "Yêu cầu O_DIRECT trên thiết bị hỗ trợ polling",
      "Dùng được cho mọi socket mạng, kể cả TCP và UDP"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-501",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 15",
    "topic": "ipc-zerocopy",
    "canonId": "c-498",
    "prompt": "Lời gọi mmap() làm gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Ánh xạ file vào không gian địa chỉ ảo của tiến trình",
      "Mở file và trả về file descriptor để đọc tuần tự",
      "Nén file lại trước khi nạp nội dung vào RAM",
      "Sao chép toàn bộ nội dung file vào heap của tiến trình"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-502",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 16",
    "topic": "concurrency-async",
    "canonId": "c-443",
    "prompt": "Chọn các mô tả đúng về hành vi của BlockingQueue khi hàng đợi đầy hoặc rỗng. (Chọn 2 đáp án đúng)",
    "choices": [
      "remove() chặn thread khi hàng đợi rỗng",
      "offer(e) trả về false nếu hàng đợi có giới hạn đã đầy",
      "put(e) chặn thread cho đến khi có chỗ trống",
      "add(e) chặn thread cho đến khi có chỗ trống"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-503",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 17",
    "topic": "rmi",
    "canonId": "c-154",
    "prompt": "Cơ chế thu hồi vùng nhớ cho các remote object không còn được client nào tham chiếu tới được gọi là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Distributed Garbage Collection",
      "Lazy Remote Object Loading",
      "Remote Memory Compaction",
      "Remote Stub Recycling Service"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-504",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 18",
    "topic": "tls-security",
    "canonId": "c-215",
    "prompt": "Chọn các cipher suite hợp lệ trong TLS 1.3. (Chọn 2 đáp án đúng)",
    "choices": [
      "TLS_RSA_WITH_AES_128_CBC_SHA",
      "TLS_CHACHA20_POLY1305_SHA256",
      "TLS_AES_128_GCM_SHA256",
      "TLS_ECDHE_RSA_WITH_RC4_128_SHA"
    ],
    "answer": [
      1,
      2
    ]
  },
  {
    "id": "bs-505",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 19",
    "topic": "concurrency-async",
    "canonId": "c-499",
    "prompt": "Reactor trong Twisted là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Bộ phân tích cú pháp cho các giao thức văn bản",
      "Event loop trung tâm điều phối I/O và callback",
      "Công cụ tạo và quản lý các tiến trình con",
      "Một thread pool chuyên xử lý các request HTTP"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-506",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng · Câu 20",
    "topic": "tls-security",
    "canonId": "c-500",
    "prompt": "Cách bật log chi tiết handshake TLS trong ứng dụng Java để debug là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Chạy JVM với -Xss2m -Xlog:ssl=handshake",
      "Chạy JVM với -Djavax.net.debug=ssl:handshake",
      "Đặt biến môi trường JAVA_TLS_LOG=handshake",
      "Gọi SSLSocket.setSoTimeout(0) trước handshake"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-507",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 21",
    "topic": "iouring-buffers",
    "canonId": "c-501",
    "prompt": "Chọn các phát biểu đúng về view tạo bằng slice(). (Chọn 3 đáp án đúng)",
    "choices": [
      "Ghi vào slice làm thay đổi dữ liệu của buffer gốc",
      "Slice nhỏ có thể giữ cả buffer lớn không được giải phóng",
      "Slice của ByteBuf có readerIndex và writerIndex riêng",
      "Slice luôn chậm hơn copy vì phải đồng bộ hai buffer"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "bs-508",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 22",
    "topic": "reliable-udp",
    "canonId": "c-502",
    "prompt": "Reliable UDP đã có retransmission. Vì sao vẫn cần congestion control? (Chọn 1 đáp án đúng)",
    "choices": [
      "Vì gửi hết tốc độ gây nghẽn và làm mất thêm nhiều gói",
      "Để receiver không cần kiểm tra sequence number",
      "Vì UDP header yêu cầu trường congestion window",
      "Vì retransmission chỉ hoạt động khi có congestion window"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-509",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 23",
    "topic": "icmp-multicast",
    "canonId": "c-135",
    "prompt": "Dải địa chỉ IPv4 dành cho multicast là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "169.254.0.0/16",
      "240.0.0.0/4 (240.0.0.0 – 255.255.255.255)",
      "192.168.0.0/16",
      "224.0.0.0/4 (224.0.0.0 – 239.255.255.255)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-510",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 24",
    "topic": "rmi",
    "canonId": "c-059",
    "prompt": "Lớp nào trong RMI chịu trách nhiệm tải động (dynamically load) các lớp bytecode từ codebase khi cần thiết? (Chọn 1 đáp án đúng)",
    "choices": [
      "SecurityManager",
      "Naming",
      "RMIClassLoader",
      "UnicastRemoteObject"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-511",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 25",
    "topic": "soap-ws",
    "canonId": "c-503",
    "prompt": "Công cụ dòng lệnh nào trong JDK dùng để sinh mã client (stub) từ một file WSDL có sẵn? (Chọn 1 đáp án đúng)",
    "choices": [
      "javac",
      "wsgen",
      "wsimport",
      "jarsigner"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-512",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 26",
    "topic": "icmp-multicast",
    "canonId": "c-504",
    "prompt": "Thông điệp ICMP Type 3, Code 4 (Fragmentation Needed and DF set) có ý nghĩa gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Fragment có offset sai; thông điệp mang giá trị offset gây lỗi",
      "Router cần phân mảnh nhưng DF = 1; thông điệp mang Next-Hop MTU",
      "Host đích thiếu bộ nhớ ghép mảnh; thông điệp mang số fragment bị mất",
      "Router yêu cầu nguồn bật DF = 1; thông điệp mang MTU nhỏ nhất của cả đường đi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-513",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 27",
    "topic": "tls-security",
    "canonId": "c-142",
    "prompt": "Full handshake của TLS 1.3 cần bao nhiêu RTT trước khi client gửi được dữ liệu ứng dụng? (Chọn 1 đáp án đúng)",
    "choices": [
      "1-RTT",
      "3-RTT",
      "Luôn là 0-RTT",
      "2-RTT"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-514",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 28",
    "topic": "tls-security",
    "canonId": "c-505",
    "prompt": "RTT client–server là 100 ms. Bỏ qua thời gian xử lý, thời gian từ lúc bắt đầu kết nối đến khi client gửi được byte HTTP đầu tiên với TCP + TLS 1.2 (full) và TCP + TLS 1.3 (full) lần lượt là bao nhiêu? (Chọn 1 đáp án đúng)",
    "choices": [
      "300 ms và 300 ms",
      "400 ms và 300 ms",
      "300 ms và 200 ms",
      "200 ms và 100 ms"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-515",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 29",
    "topic": "soap-ws",
    "canonId": "c-054",
    "prompt": "Những phát biểu nào sau đây đúng về cấu trúc thông điệp SOAP? (Chọn 3 đáp án đúng)",
    "choices": [
      "Body chứa dữ liệu nghiệp vụ chính của thông điệp",
      "Envelope là phần tử gốc bao bọc toàn bộ thông điệp",
      "Header là thành phần bắt buộc phải luôn xuất hiện trong mọi thông điệp SOAP",
      "Fault được dùng để truyền tải thông tin lỗi khi xảy ra sự cố"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "bs-516",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 30",
    "topic": "concurrency-async",
    "canonId": "c-506",
    "prompt": "Server cần I/O non-blocking để giữ nhiều kết nối, nhưng business logic lại gọi thư viện blocking. Mô hình nào phù hợp nhất? (Chọn 1 đáp án đúng)",
    "choices": [
      "Half-Sync/Half-Async: tách tầng I/O và tầng logic bằng hàng đợi",
      "Single-thread event loop chạy toàn bộ logic kể cả phần blocking",
      "Thread-per-connection thuần với platform thread riêng",
      "Fork/Join pool chia nhỏ từng request thành subtask"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-517",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 31",
    "topic": "streaming-backpressure",
    "canonId": "c-507",
    "prompt": "Mẫu Producer-Consumer giải quyết vấn đề gì trong xử lý dữ liệu mạng? (Chọn 1 đáp án đúng)",
    "choices": [
      "Gộp đọc socket và xử lý vào cùng một thread để giảm độ trễ",
      "Tách phần sinh dữ liệu khỏi phần xử lý bằng hàng đợi",
      "Thay thế hoàn toàn nhu cầu đồng bộ hóa giữa các thread",
      "Mã hóa dữ liệu trước khi đưa vào hàng đợi dùng chung"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-518",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 32",
    "topic": "tcp-congestion",
    "canonId": "c-508",
    "prompt": "Lượng dữ liệu tối đa sender được phép gửi mà chưa được ACK được xác định bởi giá trị nào? (Chọn 1 đáp án đúng)",
    "choices": [
      "Chỉ cwnd, còn rwnd chỉ dùng cho flow control",
      "cwnd + rwnd",
      "min(cwnd, rwnd)",
      "max(cwnd, rwnd)"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-519",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 33",
    "topic": "concurrency-async",
    "canonId": "c-025",
    "prompt": "Ứng dụng Java 21 dùng virtual threads, 10.000 virtual thread đồng thời truy vấn DB qua pool 20 kết nối; nhiều request thất bại do connectionTimeout. Hướng xử lý đúng là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Chuyển về platform thread vì virtual thread không dùng được JDBC",
      "Giới hạn số truy vấn đồng thời bằng Semaphore",
      "Tăng pool lên 10.000 kết nối để khớp số virtual thread",
      "Tắt connectionTimeout để các thread chờ vô hạn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-520",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 34",
    "topic": "streaming-backpressure",
    "canonId": "c-509",
    "prompt": "Backpressure trong hệ thống streaming là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Cơ chế để consumer giới hạn tốc độ của producer",
      "Cơ chế mã hóa luồng dữ liệu theo thời gian thực",
      "Kỹ thuật nén dữ liệu trước khi gửi qua mạng",
      "Phương pháp tăng tốc producer bằng nhiều thread"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-521",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 35",
    "topic": "game-server",
    "canonId": "c-474",
    "prompt": "Vì sao cập nhật vị trí real-time trong game thường dùng giao thức tùy biến trên UDP thay vì TCP? (Chọn 1 đáp án đúng)",
    "choices": [
      "TCP không hỗ trợ gửi các gói có kích thước quá nhỏ",
      "Gói bị mất trên TCP chặn các cập nhật đến sau",
      "UDP luôn đảm bảo thứ tự gói tin và không làm mất gói",
      "UDP có sẵn cơ chế mã hóa dữ liệu theo mặc định"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-522",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 36",
    "topic": "rmi",
    "canonId": "c-510",
    "prompt": "Trong cơ chế Distributed Garbage Collection của RMI, client duy trì tham chiếu tới remote object thông qua cơ chế nào? (Chọn 1 đáp án đúng)",
    "choices": [
      "Lease (thuê tham chiếu có thời hạn) được gia hạn (renew) định kỳ",
      "Client tự gửi tín hiệu heartbeat mỗi giây tới server bằng UDP",
      "Server chủ động polling tất cả client mỗi 24 giờ",
      "Không có cơ chế nào, remote object tồn tại vĩnh viễn cho đến khi tắt server"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-523",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 37",
    "topic": "icmp-multicast",
    "canonId": "c-511",
    "prompt": "Theo RFC 1122/1812, trong những trường hợp nào KHÔNG được sinh ICMP error message? (Chọn 2 đáp án đúng)",
    "choices": [
      "Gói gây lỗi bản thân là một ICMP error message",
      "Gói gây lỗi là fragment đầu tiên (offset = 0)",
      "Gói gây lỗi có đích là broadcast hoặc multicast",
      "Gói gây lỗi là ICMP Echo Request từ một host khác"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "bs-524",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 38",
    "topic": "icmp-multicast",
    "canonId": "c-512",
    "prompt": "Trong SSM, một channel được định danh bởi gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Địa chỉ của Rendezvous Point",
      "Địa chỉ nhóm G và giá trị TTL",
      "Cặp địa chỉ nguồn S và nhóm G",
      "Cặp địa chỉ nhóm G và port UDP"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-525",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 39",
    "topic": "ipc-zerocopy",
    "canonId": "c-323",
    "prompt": "Đặc điểm của anonymous pipe tạo bằng pipe() là gì? (Chọn 1 đáp án đúng)",
    "choices": [
      "Bảo toàn ranh giới message và hỗ trợ độ ưu tiên",
      "Hai chiều, dùng được giữa mọi tiến trình qua đường dẫn",
      "Dữ liệu ghi vào được lưu bền vững trên đĩa",
      "Một chiều, thường dùng giữa các tiến trình cha-con"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-526",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung mở rộng (Phần 2) · Câu 40",
    "topic": "rmi",
    "canonId": "c-513",
    "prompt": "Khi lựa chọn công nghệ giao tiếp phân tán cho một hệ thống mới, những tiêu chí nào sau đây nên được cân nhắc? (Chọn 3 đáp án đúng)",
    "choices": [
      "Luôn ưu tiên RMI vì đây là công nghệ duy nhất đảm bảo tính nhất quán dữ liệu",
      "Yêu cầu về tính đồng bộ hay bất đồng bộ trong luồng xử lý nghiệp vụ",
      "Mức độ đa dạng ngôn ngữ lập trình của các thành phần cần giao tiếp với nhau",
      "Khả năng mở rộng, khả năng chịu lỗi và mức độ phổ biến của hệ sinh thái công cụ hỗ trợ"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-001",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 1",
    "topic": "concurrency-async",
    "canonId": "c-514",
    "prompt": "Bài toán C10K đề cập đến thách thức gì?",
    "choices": [
      "Xử lý đồng thời khoảng 10.000 kết nối trên một server",
      "Truyền file lớn hơn 10 KB qua UDP",
      "Giới hạn 10.000 port khả dụng trên mỗi host",
      "Đạt 10.000 request/s trên một CPU core"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-002",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 2",
    "topic": "dht-p2p",
    "canonId": "c-104",
    "prompt": "BEP 42 ràng buộc node ID với địa chỉ IP của node nhằm mục đích gì?",
    "choices": [
      "Tăng tốc lookup bằng cách định tuyến theo IP",
      "Hạn chế kẻ tấn công tự chọn ID tùy ý để chiếm vùng key mục tiêu (Sybil/eclipse)",
      "Cho phép node sau NAT nhận kết nối",
      "Mã hóa ID để bảo vệ quyền riêng tư"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-003",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 3",
    "topic": "streaming-backpressure",
    "canonId": "c-036",
    "prompt": "Trong gRPC Java server streaming, cách tôn trọng backpressure của client là gì?",
    "choices": [
      "Kiểm tra ServerCallStreamObserver.isReady() và dùng setOnReadyHandler để chỉ gửi khi transport sẵn sàng",
      "Gọi onNext() liên tục, gRPC sẽ tự drop phần thừa",
      "Tăng deadline của call lên vô hạn",
      "Chuyển sang unary call cho mọi message"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-004",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 4",
    "topic": "iouring-buffers",
    "canonId": "c-002",
    "prompt": "Vì sao không nên tạo ByteBuffer.allocateDirect() mới cho mỗi message?",
    "choices": [
      "Direct buffer không ghi được ra socket",
      "Direct buffer luôn nhỏ hơn heap buffer",
      "Cấp/giải phóng bộ nhớ native tốn kém (zeroing, giải phóng qua Cleaner/GC), nên cần tái sử dụng hoặc pooling",
      "Direct buffer chỉ được cấp một lần trong vòng đời JVM"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-005",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 5",
    "topic": "db-pool",
    "canonId": "c-515",
    "prompt": "Load test: tăng pool từ 20 lên 100, throughput không tăng, p99 latency tăng gấp đôi, CPU của DB server luôn 100%. Kết luận đúng là gì?",
    "choices": [
      "Pool vẫn quá nhỏ, cần tăng tiếp lên 500",
      "DB là nút cổ chai; pool lớn chỉ đẩy hàng đợi vào DB, nên giảm pool về mức phù hợp và tối ưu query/index",
      "Ứng dụng thiếu thread, cần tăng thread pool của web server",
      "Mạng giữa app và DB bị nghẽn, cần nâng băng thông"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-006",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 6",
    "topic": "streaming-backpressure",
    "canonId": "c-464",
    "prompt": "Chọn các metric quan trọng để phát hiện backpressure trong hệ thống streaming.",
    "choices": [
      "Độ dài hàng đợi/mức chiếm dụng buffer theo thời gian",
      "Consumer lag và độ trễ end-to-end",
      "Số dòng code của consumer",
      "Phiên bản JVM đang chạy"
    ],
    "answer": [
      0,
      1
    ],
    "suggestedAnswer": [
      0,
      1
    ],
    "compareSource": "so với Bổ sung · Câu 464 & Ngân hàng LTM 91 trang · Câu 253"
  },
  {
    "id": "chuan-007",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 7",
    "topic": "icmp-multicast",
    "canonId": "c-202",
    "prompt": "Trên Linux, receiver join channel (S,G) bằng socket option nào?",
    "choices": [
      "IP_ADD_MEMBERSHIP với ip_mreq chứa nhóm và interface",
      "IP_ADD_SOURCE_MEMBERSHIP với ip_mreq_source chứa nhóm, interface và nguồn",
      "IP_MULTICAST_IF với địa chỉ nguồn",
      "SO_BINDTODEVICE với địa chỉ nguồn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-008",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 8",
    "topic": "streaming-backpressure",
    "canonId": "c-516",
    "prompt": "Consumer dùng queue.drainTo(batch, 256) thay vì gọi take() từng phần tử. Lợi ích chính là gì?",
    "choices": [
      "Đảm bảo không bao giờ mất message",
      "Tự động sắp xếp message theo thời gian",
      "Giảm số producer cần thiết",
      "Lấy nhiều phần tử trong một lần, giảm số lần lấy lock và cho phép xử lý theo batch"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-009",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 9",
    "topic": "tcp-congestion",
    "canonId": "c-011",
    "prompt": "Socket option SO_RCVBUF điều khiển gì?",
    "choices": [
      "Kích thước buffer đọc trong ứng dụng Java",
      "Số kết nối tối đa trong hàng đợi accept",
      "Kích thước bộ đệm nhận của socket trong kernel",
      "Thời gian chờ tối đa của lời gọi recv()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-010",
    "deck": "chuan",
    "sourceLabel": "Ngày 1 · Câu 10",
    "topic": "iouring-buffers",
    "canonId": "c-066",
    "prompt": "Chọn các metric quan trọng khi giám sát buffer pool của server.",
    "choices": [
      "Phiên bản hệ điều hành của client",
      "Tổng bộ nhớ pool đã cấp so với đang sử dụng",
      "Số allocation vượt cỡ không đi qua pool (huge allocation)",
      "Số core CPU của máy client"
    ],
    "answer": [
      1,
      2
    ],
    "suggestedAnswer": [
      1,
      2
    ],
    "compareSource": "so với Bổ sung · Câu 66 & Ngân hàng LTM 91 trang · Câu 147"
  },
  {
    "id": "chuan-011",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 1",
    "topic": "ipc-zerocopy",
    "canonId": "c-001",
    "prompt": "So sánh UDS và anonymous pipe. Chọn các phát biểu đúng.",
    "choices": [
      "Một kết nối UDS là hai chiều, còn anonymous pipe là một chiều",
      "Pipe có thể truyền file descriptor bằng SCM_RIGHTS",
      "UDS chỉ dùng được giữa tiến trình cha và con",
      "UDS hỗ trợ nhiều client kết nối tới một server qua listen()/accept()"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-012",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 2",
    "topic": "iouring-buffers",
    "canonId": "c-002",
    "prompt": "Vì sao không nên tạo ByteBuffer.allocateDirect() mới cho mỗi message?",
    "choices": [
      "Direct buffer không ghi được ra socket",
      "Direct buffer luôn nhỏ hơn heap buffer",
      "Cấp/giải phóng bộ nhớ native tốn kém (zeroing, giải phóng qua Cleaner/GC), nên cần tái sử dụng hoặc pooling",
      "Direct buffer chỉ được cấp một lần trong vòng đời JVM"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-013",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 3",
    "topic": "db-pool",
    "canonId": "c-003",
    "prompt": "Sáng thứ Hai, request đầu tiên báo lỗi “Communications link failure”, log cho biết gói cuối từ server nhận cách đây 28.800.000 ms. Nguyên nhân và cách khắc phục là gì?",
    "choices": [
      "DB hết dung lượng đĩa; cần dọn log",
      "MySQL wait_timeout (8 giờ) đã đóng kết nối idle; đặt maxLifetime nhỏ hơn, bật keepalive/validation",
      "Driver JDBC bị rò bộ nhớ; cần khởi động lại JVM hằng ngày",
      "DNS của DB thay đổi; cần đổi sang IP tĩnh"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-014",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 4",
    "topic": "load-balancing",
    "canonId": "c-004",
    "prompt": "Nhược điểm thường gặp của IP hash trong thực tế là gì?",
    "choices": [
      "Không giữ được session của client",
      "Tốn nhiều CPU hơn least connections",
      "Không hoạt động với HTTPS",
      "Nhiều client sau NAT/proxy dùng chung IP dồn vào một backend gây mất cân bằng"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-015",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 5",
    "topic": "quic-http3",
    "canonId": "c-005",
    "prompt": "Chọn các cơ chế đúng để kết thúc một kết nối QUIC.",
    "choices": [
      "Một bên gửi CONNECTION_CLOSE frame để đóng tường minh",
      "Idle timeout: kết nối tự hủy khi không hoạt động quá thời gian thỏa thuận",
      "Stateless reset cho phép endpoint đã mất trạng thái báo cho bên kia rằng kết nối đã kết thúc",
      "Bắt buộc trao đổi FIN/ACK bốn bước như TCP"
    ],
    "answer": [
      0,
      1,
      2
    ]
  },
  {
    "id": "chuan-016",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 6",
    "topic": "quic-http3",
    "canonId": "c-006",
    "prompt": "ACK frame của QUIC có ưu điểm gì so với ACK/SACK của TCP?",
    "choices": [
      "Mang nhiều ACK range (không giới hạn 3–4 block như SACK) và trường ACK Delay giúp tính RTT chính xác",
      "ACK frame không cần mã hóa",
      "Mỗi gói chỉ được ACK đúng một lần theo số byte",
      "ACK frame thay thế cho congestion control"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-017",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 7",
    "topic": "streaming-backpressure",
    "canonId": "c-007",
    "prompt": "Pipeline yêu cầu at-least-once: consumer lấy message khỏi hàng đợi trong bộ nhớ rồi crash giữa chừng, message bị mất. Giải pháp đúng là gì?",
    "choices": [
      "Tăng số consumer để giảm xác suất crash",
      "Gọi queue.peek() thay cho take()",
      "Dùng hàng đợi bền vững và chỉ ack/commit offset sau khi xử lý xong; consumer phải idempotent vì có thể xử lý lặp",
      "Lưu message vào biến static trước khi xử lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-018",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 8",
    "topic": "tcp-congestion",
    "canonId": "c-008",
    "prompt": "Link 100 Mbps, RTT 80 ms, mỗi gói 1250 byte. Window tối thiểu (tính theo số gói) để tận dụng hết băng thông là bao nhiêu?",
    "choices": [
      "80 gói",
      "800 gói",
      "400 gói",
      "8000 gói"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-019",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 9",
    "topic": "streaming-backpressure",
    "canonId": "c-009",
    "prompt": "limitRate(100) trong Reactor mang lại lợi ích gì?",
    "choices": [
      "Giới hạn tốc độ tối đa 100 phần tử mỗi giây",
      "Request ban đầu 100 phần tử và bổ sung theo lô khi đã tiêu thụ phần lớn, giới hạn số phần tử in-flight",
      "Chỉ cho phép 100 subscriber đồng thời",
      "Tự động drop mọi phần tử sau phần tử thứ 100"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-020",
    "deck": "chuan",
    "sourceLabel": "Giữa Ngày 1–2 · Câu 10",
    "topic": "db-pool",
    "canonId": "c-010",
    "prompt": "Vì sao tăng pool từ 50 lên 500 kết nối thường không làm database xử lý nhanh hơn?",
    "choices": [
      "JDBC driver giới hạn tối đa 50 kết nối mỗi JVM",
      "DB bị tranh chấp CPU, disk, lock và context switching nên throughput không tăng, latency tăng",
      "Nhiều kết nối khiến câu SQL bị phân tích sai",
      "Pool lớn tự động tắt chế độ autoCommit"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-021",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 1",
    "topic": "dht-p2p",
    "canonId": "c-037",
    "title": "Kademlia và khoảng cách XOR",
    "prompt": "Demo Kademlia viết bằng Java có lookup luôn hội tụ về cùng vài node bất kể key. Code so sánh khoảng cách bằng cách so từng byte có dấu của mảng XOR. Nguyên nhân và cách sửa là gì?",
    "choices": [
      "byte Java có dấu khiến so sánh sai thứ tự. Cần so sánh không dấu bằng & 0xFF hoặc dùng new BigInteger(1, bytes).",
      "SHA-1 không phù hợp cho Kademlia, cần đổi sang MD5.",
      "Bucket quá nhỏ, cần tăng k lên 100.",
      "UDP mất gói, cần chuyển sang TCP."
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-022",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 2",
    "topic": "concurrency-async",
    "canonId": "c-473",
    "title": "Web server đa luồng chịu tải production",
    "prompt": "Nâng cấp demo web server đa luồng để chịu tải production. Chọn quyết định đúng.",
    "choices": [
      "Dùng ThreadPoolExecutor với hàng đợi có giới hạn và trả HTTP 503 khi quá tải.",
      "Đặt read timeout và idle timeout cho kết nối keep-alive.",
      "Dùng newCachedThreadPool() để luôn đáp ứng mọi đợt tải tăng đột biến.",
      "Theo dõi active threads, queue size và latency để điều chỉnh pool."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "suggestedAnswer": [
      0,
      1,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 473 & Ngân hàng LTM 91 trang · Câu 257"
  },
  {
    "id": "chuan-023",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 3",
    "topic": "icmp-multicast",
    "canonId": "c-517",
    "title": "Multicast làm CPU tăng cao",
    "prompt": "Feed multicast trong data center làm CPU tăng cao trên nhiều server không hề đăng ký nhóm. Chọn nguyên nhân hoặc biện pháp đúng.",
    "choices": [
      "Switch chưa bật IGMP snooping nên multicast bị flood tới mọi port.",
      "VLAN thiếu IGMP querier nên bảng snooping không được duy trì, cần cấu hình querier.",
      "Tăng TTL của sender sẽ giảm hiện tượng flood.",
      "Chọn địa chỉ nhóm tránh trùng MAC (ánh xạ 32:1) với nhóm khác để NIC lọc chính xác."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "suggestedAnswer": [
      0,
      1,
      3
    ],
    "compareSource": "so với kiến thức chuẩn — chưa có trong Bổ sung / Ngân hàng LTM 91 trang"
  },
  {
    "id": "chuan-024",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 4",
    "topic": "streaming-backpressure",
    "canonId": "c-032",
    "title": "Netty khi hàng đợi worker đầy",
    "prompt": "Event loop Netty đọc socket và đóng vai trò producer đưa message vào hàng đợi worker. Khi hàng đợi đầy, cách xử lý đúng là gì?",
    "choices": [
      "Dùng offer(). Nếu đầy, tạm dừng đọc channel bằng setAutoRead(false) để cơ chế TCP window tạo backpressure về phía client.",
      "Gọi put() để event loop chờ đến khi có chỗ trống.",
      "Tăng hàng đợi lên không giới hạn.",
      "Bỏ qua message và tiếp tục đọc với tốc độ tối đa."
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-025",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 5",
    "topic": "streaming-backpressure",
    "canonId": "c-370",
    "title": "Dừng pipeline bằng poison pill",
    "prompt": "Pipeline có 3 producer và 5 consumer dùng chung một hàng đợi, dừng bằng poison pill. Cách làm đúng là gì?",
    "choices": [
      "Chờ cả 3 producer kết thúc, sau đó đưa 5 poison pill vào hàng đợi, mỗi consumer một cái.",
      "Mỗi producer đưa 1 poison pill khi kết thúc, tổng cộng 3.",
      "Đưa 1 poison pill, consumer nhận được sẽ báo cho các consumer khác.",
      "Không cần poison pill vì consumer tự dừng khi hàng đợi rỗng."
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-026",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 6",
    "topic": "tls-security",
    "canonId": "c-518",
    "title": "Sửa lỗi PKIX trong Java",
    "prompt": "Để sửa lỗi PKIX trong demo, một sinh viên cài TrustManager chấp nhận mọi chứng chỉ và HostnameVerifier luôn trả true. Đánh giá và cách làm đúng là gì?",
    "choices": [
      "Chấp nhận được vì dữ liệu vẫn được mã hóa.",
      "Chỉ cần giữ HostnameVerifier luôn trả true là đủ an toàn.",
      "Cách này tạo nguy cơ MITM vì mọi chứng chỉ đều được chấp nhận. Nên đưa CA hoặc chứng chỉ tự ký vào truststore riêng cho demo.",
      "Nên tắt TLS và dùng HTTP trong demo."
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-027",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 7",
    "topic": "rmi",
    "canonId": "c-440",
    "title": "So sánh RMI, gRPC và message queue",
    "prompt": "Phát biểu nào về RMI, gRPC và message queue là chính xác theo đáp án của đề?",
    "choices": [
      "RMI phù hợp nhất khi toàn bộ hệ thống đồng nhất trên nền tảng Java và cần mô hình gọi đối tượng chặt chẽ.",
      "Cả ba công nghệ luôn có thể thay thế lẫn nhau hoàn toàn trong mọi tình huống mà không ảnh hưởng đến kiến trúc hệ thống.",
      "gRPC phù hợp cho giao tiếp hiệu năng cao, đa ngôn ngữ giữa các microservice.",
      "Message queue là lựa chọn tốt hơn khi cần xử lý bất đồng bộ và giảm phụ thuộc về thời gian giữa các dịch vụ."
    ],
    "answer": [
      0,
      2,
      3
    ],
    "suggestedAnswer": [
      0,
      2,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 440 & Ngân hàng LTM 91 trang · Câu 297"
  },
  {
    "id": "chuan-028",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 8",
    "topic": "iouring-buffers",
    "canonId": "c-519",
    "title": "Vì sao một số nền tảng hạn chế io_uring?",
    "prompt": "Một số nền tảng như Android, ChromeOS và một số container runtime hạn chế io_uring. Linux 6.6 thêm sysctl kernel.io_uring_disabled. Lý do chính là gì?",
    "choices": [
      "io_uring chậm hơn epoll trên mọi phần cứng.",
      "io_uring không tương thích với ext4.",
      "io_uring chỉ chạy trên CPU x86.",
      "io_uring có bề mặt tấn công kernel lớn, từng có nhiều lỗ hổng bị khai thác nên được hạn chế ở môi trường nhạy cảm."
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-029",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 9",
    "topic": "reliable-udp",
    "canonId": "c-071",
    "title": "So sánh Go-Back-N và Selective Repeat",
    "prompt": "Phát biểu nào về Go-Back-N và Selective Repeat là đúng theo đáp án của đề?",
    "choices": [
      "Receiver Go-Back-N lưu gói đến sai thứ tự vào bộ đệm rồi ACK từng gói.",
      "Receiver Selective Repeat cần bộ đệm để giữ gói đến sai thứ tự (out-of-order).",
      "Selective Repeat luôn tốn băng thông truyền lại hơn Go-Back-N khi mất gói.",
      "Go-Back-N có thể chỉ cần một timer cho gói cũ nhất chưa được ACK."
    ],
    "answer": [
      1,
      3
    ],
    "suggestedAnswer": [
      1,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 71 & Ngân hàng LTM 91 trang · Câu 35"
  },
  {
    "id": "chuan-030",
    "deck": "chuan",
    "sourceLabel": "Ngày 2 · Câu 10",
    "topic": "soap-ws",
    "canonId": "c-194",
    "prompt": "SOAP viết tắt của thuật ngữ nào?",
    "choices": [
      "Service Oriented Access Protocol",
      "Standard Object Application Protocol",
      "Simple Open Application Protocol",
      "Simple Object Access Protocol"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-031",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 1",
    "topic": "iouring-buffers",
    "canonId": "c-520",
    "prompt": "Trong Java NIO, ByteBuffer.flip() làm gì?",
    "choices": [
      "Đảo ngược thứ tự các byte trong buffer",
      "Xóa toàn bộ dữ liệu và đặt position = 0",
      "Đổi thứ tự byte từ BIG_ENDIAN sang LITTLE_ENDIAN",
      "Đặt limit = position và position = 0 để chuyển từ chế độ ghi sang chế độ đọc"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-032",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 2",
    "topic": "email-protocols",
    "canonId": "c-124",
    "prompt": "Thiết kế email server demo có thể vận hành an toàn. Chọn các quyết định đúng.",
    "choices": [
      "Yêu cầu TLS trước khi cho phép AUTH trên port submission",
      "Lưu mật khẩu người dùng dạng plaintext để dễ đối chiếu",
      "Giới hạn tốc độ và tạm khóa sau nhiều lần đăng nhập sai",
      "Ký DKIM thư gửi đi và công bố bản ghi SPF, DMARC cho domain"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "suggestedAnswer": [
      0,
      2,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 124 & Ngân hàng LTM 91 trang · Câu 485"
  },
  {
    "id": "chuan-033",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 3",
    "topic": "concurrency-async",
    "canonId": "c-350",
    "prompt": "Pattern Leader/Followers trong server đa luồng hoạt động như thế nào?",
    "choices": [
      "Leader nhận mọi sự kiện rồi chuyển qua hàng đợi cho follower xử lý",
      "Mỗi follower giữ một kết nối cố định suốt vòng đời",
      "Leader chỉ ghi log, follower xử lý toàn bộ I/O",
      "Leader chờ sự kiện, khi có sự kiện thì thăng một follower lên làm leader rồi tự xử lý, giảm handoff giữa thread"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-034",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 4",
    "topic": "quic-http3",
    "canonId": "c-342",
    "prompt": "QUIC giải quyết head-of-line blocking ở tầng transport như thế nào?",
    "choices": [
      "Gửi lại mọi gói hai lần để tránh mất",
      "Dùng một hàng đợi duy nhất cho mọi dữ liệu",
      "Mất gói chỉ chặn stream có dữ liệu bị mất, các stream khác vẫn được giao cho ứng dụng",
      "Tắt cơ chế retransmission"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-035",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 5",
    "topic": "concurrency-async",
    "canonId": "c-514",
    "prompt": "Bài toán C10K đề cập đến thách thức gì?",
    "choices": [
      "Xử lý đồng thời khoảng 10.000 kết nối trên một server",
      "Truyền file lớn hơn 10 KB qua UDP",
      "Giới hạn 10.000 port khả dụng trên mỗi host",
      "Đạt 10.000 request/s trên một CPU core"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-036",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 6",
    "topic": "soap-ws",
    "canonId": "c-248",
    "prompt": "WS-Policy thường được sử dụng kết hợp với đặc tả nào để mô tả yêu cầu bảo mật cụ thể mà một dịch vụ đòi hỏi từ phía client?",
    "choices": [
      "WS-SecurityPolicy (một dạng mở rộng của WS-Policy cho WS-Security)",
      "WS-Addressing thuần túy không cần thêm bất kỳ đặc tả nào khác",
      "UDDI Publish API",
      "XML Schema Definition (XSD) độc lập"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-037",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 7",
    "topic": "iouring-buffers",
    "canonId": "c-521",
    "prompt": "Recycler trong Netty dùng để làm gì?",
    "choices": [
      "Thu hồi kết nối TCP idle",
      "Pool đối tượng: tái sử dụng object ngắn hạn qua stack thread-local, giảm tạo object",
      "Gom rác cho direct memory",
      "Tái sử dụng port nguồn cho kết nối mới"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-038",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 8",
    "topic": "ipc-zerocopy",
    "canonId": "c-445",
    "prompt": "Chọn các phát biểu đúng về memfd_create kết hợp SCM_RIGHTS trong IPC.",
    "choices": [
      "memfd_create tạo file thường trên ổ đĩa",
      "memfd_create tạo file ẩn danh trong RAM, có thể mmap để chia sẻ",
      "Bên nhận phải biết pathname của memfd mới mmap được",
      "File sealing (F_SEAL_WRITE, F_SEAL_SHRINK) giúp bên nhận tin nội dung/kích thước không bị thay đổi"
    ],
    "answer": [
      1,
      3
    ],
    "suggestedAnswer": [
      1,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 445 & Ngân hàng LTM 91 trang · Câu 192"
  },
  {
    "id": "chuan-039",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 9",
    "topic": "concurrency-async",
    "canonId": "c-522",
    "prompt": "ThreadPoolExecutor cấu hình corePoolSize = 4, maximumPoolSize = 8, workQueue = ArrayBlockingQueue(100). Khi cả 4 core thread đang bận và queue chưa đầy, task mới được xử lý thế nào?",
    "choices": [
      "Được đưa vào hàng đợi, chưa tạo thêm thread",
      "Tạo ngay thread thứ 5 để xử lý",
      "Bị từ chối bằng RejectedExecutionException",
      "Chạy trên thread đã gọi execute()"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-040",
    "deck": "chuan",
    "sourceLabel": "Ngày 3 · Câu 10",
    "topic": "db-pool",
    "canonId": "c-523",
    "prompt": "Khi pool đã đạt maximumPoolSize và không còn kết nối rảnh, thread yêu cầu kết nối sẽ thế nào (HikariCP)?",
    "choices": [
      "Pool tạo thêm kết nối vượt giới hạn để phục vụ ngay",
      "Thread chờ đến connectionTimeout; quá hạn thì nhận SQLTransientConnectionException",
      "Thread nhận lại kết nối đang được thread khác sử dụng",
      "Request bị bỏ qua mà không báo lỗi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-041",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 1",
    "topic": "iouring-buffers",
    "canonId": "c-524",
    "prompt": "IORING_OP_SEND_ZC (zero-copy send) có đặc điểm gì?",
    "choices": [
      "Bỏ qua TCP checksum để tăng tốc",
      "Tránh sao chép dữ liệu user vào kernel; ứng dụng nhận CQE kết quả và CQE thông báo khi buffer có thể tái sử dụng",
      "Nén dữ liệu trước khi gửi",
      "Chỉ dùng được với UDP broadcast"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-042",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 2",
    "topic": "tcp-congestion",
    "canonId": "c-525",
    "prompt": "Ở trạng thái ổn định, BBR thiết lập pacing rate và cwnd như thế nào?",
    "choices": [
      "pacing = rwnd/RTT, cwnd = ssthresh",
      "pacing = cwnd/SRTT, cwnd tăng 1 MSS mỗi RTT",
      "pacing = line rate của NIC, cwnd = Wmax",
      "pacing = pacing_gain × BtlBw, cwnd ≈ cwnd_gain × BtlBw × RTprop"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-043",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 3",
    "topic": "tls-security",
    "canonId": "c-215",
    "prompt": "Chọn các cipher suite hợp lệ trong TLS 1.3.",
    "choices": [
      "TLS_AES_128_GCM_SHA256",
      "TLS_CHACHA20_POLY1305_SHA256",
      "TLS_RSA_WITH_AES_128_CBC_SHA",
      "TLS_ECDHE_RSA_WITH_RC4_128_SHA"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "chuan-044",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 4",
    "topic": "soap-ws",
    "canonId": "c-526",
    "prompt": "Một công ty muốn xây dựng hệ thống cho phép nhiều đối tác bên ngoài tự động tìm kiếm và tích hợp các dịch vụ SOAP phù hợp mà không cần liên hệ trực tiếp với nhà cung cấp. Thành phần kiến trúc nào đóng vai trò then chốt cho mục tiêu này?",
    "choices": [
      "UDDI registry, nơi các dịch vụ được publish với metadata mô tả, cho phép bên tiêu thụ tìm kiếm (find) và lấy thông tin WSDL để bind tự động",
      "SOAP Header, vì đây là nơi duy nhất chứa thông tin định tuyến giữa các đối tác",
      "SOAP Fault, vì đây là cơ chế giúp các đối tác nhận diện dịch vụ đang gặp lỗi",
      "XML Schema, vì đây là thành phần duy nhất quyết định khả năng tương tác giữa các đối tác"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-045",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 5",
    "topic": "tls-security",
    "canonId": "c-527",
    "prompt": "Trình duyệt truy cập server bình thường, nhưng Java client báo lỗi chuỗi chứng chỉ. Server chỉ cấu hình certificate leaf. Cách sửa đúng là gì?",
    "choices": [
      "Tắt kiểm tra certificate trên Java client",
      "Đổi certificate sang self-signed",
      "Cấu hình server gửi đầy đủ chain (leaf + intermediate)",
      "Thêm certificate leaf vào cacerts của mọi client"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-046",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 6",
    "topic": "streaming-backpressure",
    "canonId": "c-528",
    "prompt": "Màn hình hiển thị giá cổ phiếu chỉ cần giá mới nhất của mỗi mã. Chiến lược backpressure nào phù hợp?",
    "choices": [
      "Buffer không giới hạn để không mất cập nhật nào",
      "Chặn nguồn phát cho đến khi màn hình vẽ xong mọi cập nhật",
      "Conflation: chỉ giữ giá trị mới nhất của mỗi mã, bỏ các giá trị trung gian",
      "Gửi lại toàn bộ lịch sử giá mỗi lần cập nhật"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-047",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 7",
    "topic": "game-server",
    "canonId": "c-318",
    "prompt": "Game server Java bị giật định kỳ; log cho thấy GC pause khoảng 150 ms. Hướng xử lý đúng là gì?",
    "choices": [
      "Tăng tick rate để bù thời gian mất",
      "Gọi System.gc() ở cuối mỗi tick",
      "Giảm cấp phát trong tick (object pool, tránh boxing/tạo object tạm), dùng GC độ trễ thấp và đo phân phối thời gian tick",
      "Chuyển state game sang biến static"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-048",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 8",
    "topic": "rmi",
    "canonId": "c-529",
    "prompt": "Trong RMI Activation Framework, lớp nào cho phép một remote object được khởi tạo (activate) theo yêu cầu thay vì luôn chạy thường trực?",
    "choices": [
      "Activatable",
      "UnicastRemoteObject",
      "RMIClassLoader",
      "NamingContext"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-049",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 9",
    "topic": "tls-security",
    "canonId": "c-530",
    "prompt": "Vì sao TLS 1.3 loại bỏ trao đổi khóa RSA tĩnh?",
    "choices": [
      "RSA quá chậm để mã hóa dữ liệu ứng dụng",
      "Không có forward secrecy: lộ private key là giải mã được mọi phiên đã ghi lại",
      "RSA không hỗ trợ khóa dài hơn 1024 bit",
      "Trình duyệt không còn hỗ trợ certificate RSA"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-050",
    "deck": "chuan",
    "sourceLabel": "Ngày 4 · Câu 10",
    "topic": "load-balancing",
    "canonId": "c-531",
    "prompt": "Nhiều instance LB độc lập cùng phân phối tới một nhóm backend. Chọn các phát biểu đúng.",
    "choices": [
      "Least connections dựa trên số liệu cục bộ có thể khiến các LB cùng dồn vào một backend vừa rảnh (herd)",
      "P2C giảm hiện tượng herd nhờ yếu tố ngẫu nhiên trong lựa chọn",
      "Round-robin ở mỗi LB không cần đồng bộ trạng thái giữa các LB",
      "Least connections toàn cục luôn chính xác tuyệt đối dù có độ trễ cập nhật"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "suggestedAnswer": [
      0,
      1,
      2
    ],
    "compareSource": "so với kiến thức chuẩn — chưa có trong Bổ sung / Ngân hàng LTM 91 trang"
  },
  {
    "id": "chuan-051",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 1",
    "topic": "load-balancing",
    "canonId": "c-152",
    "prompt": "Ring có 3 node, mỗi node một vị trí ngẫu nhiên; một node nhận tới 60% số key. Cách khắc phục phù hợp nhất là gì?",
    "choices": [
      "Đổi hàm băm sang MD5",
      "Gán cho mỗi node nhiều vnode để các đoạn trên vòng nhỏ và đều hơn",
      "Chuyển sang hash(key) mod 3",
      "Tăng replication factor lên 3"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-052",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 2",
    "topic": "iouring-buffers",
    "canonId": "c-375",
    "prompt": "Thư viện user space phổ biến giúp dùng io_uring dễ hơn là gì?",
    "choices": [
      "libevent",
      "libuv",
      "libaio",
      "liburing"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-053",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 3",
    "topic": "rmi",
    "canonId": "c-532",
    "prompt": "Khi thiết kế một hệ thống chấm điểm tự động phân tán bằng RMI, tại sao nên định nghĩa các phương thức nghiệp vụ trong một Remote interface riêng thay vì chỉ viết trực tiếp trong lớp Server?",
    "choices": [
      "Vì Java RMI bắt buộc mọi lớp phải có interface mới biên dịch được, kể cả các lớp không remote",
      "Vì interface tự động tối ưu tốc độ mạng nhanh hơn lớp thường",
      "Interface cho phép client chỉ phụ thuộc vào hợp đồng phương thức, tách biệt với chi tiết triển khai cụ thể trên server, thuận tiện thay đổi/nâng cấp sau này",
      "Vì chỉ có interface mới được phép ném RemoteException, còn lớp thường thì không"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-054",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 4",
    "topic": "concurrency-async",
    "canonId": "c-533",
    "prompt": "Server pool 200 thread, khi tải 5.000 req/s thì p99 latency tăng vọt dù CPU chỉ 30%. Thread dump cho thấy phần lớn worker đang chờ socket read của backend. Hướng xử lý đúng là gì?",
    "choices": [
      "Nâng cấp CPU nhiều core hơn để xử lý request nhanh hơn",
      "Giảm pool xuống 50 thread để giảm context switching",
      "Tải I/O-bound bị giới hạn bởi số thread; dùng virtual threads/async I/O hoặc tăng pool theo tỉ lệ wait/compute",
      "Thêm synchronized cho client backend để tránh tranh chấp"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-055",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 5",
    "topic": "reliable-udp",
    "canonId": "c-534",
    "prompt": "Vai trò chính của sequence number trong một giao thức reliable UDP là gì?",
    "choices": [
      "Phát hiện mất gói, loại bỏ gói trùng và sắp xếp lại đúng thứ tự",
      "Xác định port đích để kernel chuyển datagram tới đúng socket",
      "Phát hiện bit lỗi trong payload thay cho checksum",
      "Giới hạn số hop mà gói tin được phép đi qua"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-056",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 6",
    "topic": "iouring-buffers",
    "canonId": "c-535",
    "prompt": "Benchmark: với file nằm sẵn trong page cache và ít kết nối, server io_uring chỉ nhanh hơn epoll ~10%; với 10.000 kết nối và đọc NVMe không có cache, chênh lệch lớn hơn nhiều. Giải thích đúng là gì?",
    "choices": [
      "io_uring chỉ hoạt động tốt với file lớn",
      "epoll bị lỗi khi có nhiều kết nối",
      "Lợi thế của io_uring nằm ở việc gom syscall và I/O file bất đồng bộ thật sự; khi dữ liệu nóng và tải nhẹ, các chi phí này vốn nhỏ",
      "Page cache làm io_uring chậm đi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-057",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 7",
    "topic": "ipc-zerocopy",
    "canonId": "c-176",
    "prompt": "Kỹ thuật kernel bypass như DPDK hoặc AF_XDP đạt hiệu năng cao chủ yếu nhờ đâu?",
    "choices": [
      "Nén gói tin trước khi gửi qua NIC",
      "Tăng kích thước MTU lên 64 KB",
      "Dùng TCP thay vì UDP cho mọi lưu lượng",
      "NIC DMA trực tiếp vào buffer user space (vd UMEM), bỏ qua network stack và các lần sao chép của kernel"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-058",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 8",
    "topic": "ipc-zerocopy",
    "canonId": "c-427",
    "prompt": "Zero-copy trong truyền file qua mạng có nghĩa là gì?",
    "choices": [
      "Giảm hoặc loại bỏ việc CPU sao chép dữ liệu giữa kernel space và user space",
      "Truyền file mà không cần bộ nhớ",
      "Nén file để kích thước bằng 0",
      "Không cần ACK khi truyền"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-059",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 9",
    "topic": "email-protocols",
    "canonId": "c-243",
    "prompt": "Parser phản hồi IMAP trong demo client hoạt động sai thất thường. Chọn các yêu cầu đúng khi hiện thực.",
    "choices": [
      "Đọc phản hồi bằng readLine() là đủ cho mọi trường hợp",
      "Mọi phản hồi untagged chắc chắn thuộc về lệnh vừa gửi",
      "Phải xử lý literal {n} có thể chứa CRLF bên trong dữ liệu",
      "Server có thể gửi untagged (EXISTS, EXPUNGE) bất kỳ lúc nào, kể cả trước tagged response"
    ],
    "answer": [
      2,
      3
    ],
    "suggestedAnswer": [
      2,
      3
    ],
    "compareSource": "so với Bổ sung · Câu 243 & Ngân hàng LTM 91 trang · Câu 491"
  },
  {
    "id": "chuan-060",
    "deck": "chuan",
    "sourceLabel": "Ngày 5 · Câu 10",
    "topic": "streaming-backpressure",
    "canonId": "c-536",
    "prompt": "Load shedding là gì?",
    "choices": [
      "Chia tải đều giữa các server",
      "Nén dữ liệu để giảm tải mạng",
      "Chủ động từ chối hoặc bỏ bớt request khi quá tải để bảo vệ hệ thống",
      "Tăng số replica khi tải tăng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-061",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 1",
    "topic": "game-server",
    "canonId": "c-537",
    "prompt": "Game server chạy tick rate 20 Hz thì ngân sách thời gian cho mỗi tick là bao nhiêu?",
    "choices": [
      "20 ms",
      "50 ms",
      "100 ms",
      "200 ms"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-062",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 2",
    "topic": "rmi",
    "canonId": "c-154",
    "prompt": "Cơ chế thu hồi vùng nhớ cho các remote object không còn được client nào tham chiếu tới được gọi là gì?",
    "choices": [
      "Local Garbage Collection",
      "Distributed Garbage Collection (DGC)",
      "Manual Deallocation",
      "Reference Swapping"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-063",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 3",
    "topic": "iouring-buffers",
    "canonId": "c-029",
    "prompt": "io_uring được đưa vào Linux kernel từ phiên bản nào?",
    "choices": [
      "2.6",
      "4.4",
      "5.1",
      "6.8"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-064",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 4",
    "topic": "streaming-backpressure",
    "canonId": "c-538",
    "prompt": "WebSocket server push dữ liệu liên tục cho một client có mạng chậm. Chọn các phát biểu đúng.",
    "choices": [
      "WebSocket tự động bỏ tin cũ khi mạng chậm",
      "Nếu server tiếp tục push, buffer gửi phía server tăng dần và có thể cạn bộ nhớ",
      "TCP tự động drop bớt message ứng dụng khi nghẽn",
      "Server cần theo dõi buffer gửi của từng client và áp dụng drop/conflate hoặc ngắt client quá chậm"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "chuan-065",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 5",
    "topic": "load-balancing",
    "canonId": "c-041",
    "prompt": "Hệ thống dùng sticky session và autoscale; mỗi lần scale-in, người dùng trên backend bị gỡ mất phiên đăng nhập. Hướng thiết kế đúng là gì?",
    "choices": [
      "Đưa session ra kho dùng chung (vd Redis) để backend bất kỳ đều phục vụ được; stickiness chỉ là tối ưu",
      "Tắt autoscale để không bao giờ scale-in",
      "Tăng TTL cookie lên 30 ngày",
      "Chuyển load balancer sang IP hash"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-066",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 6",
    "topic": "streaming-backpressure",
    "canonId": "c-007",
    "prompt": "Pipeline yêu cầu at-least-once: consumer lấy message khỏi hàng đợi trong bộ nhớ rồi crash giữa chừng, message bị mất. Giải pháp đúng là gì?",
    "choices": [
      "Tăng số consumer thread",
      "Dùng peek() thay vì poll() trong LinkedList",
      "Dùng hàng đợi bền vững và chỉ ack/commit offset sau khi xử lý xong; consumer phải idempotent vì có thể xử lý lặp",
      "Lưu message vào biến static trên consumer"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-067",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 7",
    "topic": "ipc-zerocopy",
    "canonId": "c-331",
    "prompt": "Zero-copy trong IPC có nghĩa là gì?",
    "choices": [
      "Dữ liệu không phải sao chép qua lại giữa user space và kernel space trên đường truyền",
      "Nén dữ liệu về kích thước bằng 0",
      "Không cần cấp phát buffer ở bên nhận",
      "Bỏ qua kiểm tra quyền truy cập bộ nhớ của hệ điều hành"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-068",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 8",
    "topic": "ipc-zerocopy",
    "canonId": "c-539",
    "prompt": "Thiết kế dịch vụ tải file lớn hiệu năng cao. Chọn các quyết định đúng.",
    "choices": [
      "Đọc toàn bộ file vào byte[] trên heap rồi trả về",
      "Dùng sendfile/transferTo khi không cần biến đổi nội dung",
      "Hỗ trợ HTTP Range để tiếp tục tải và chia đoạn tải song song",
      "Giới hạn số lượt truyền đồng thời và theo dõi page cache/IO để tránh thrashing"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-069",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 9",
    "topic": "iouring-buffers",
    "canonId": "c-457",
    "prompt": "Server giữ 100.000 kết nối, mỗi kết nối cấp sẵn buffer đọc 64 KB cố định nên tốn ~6,4 GB dù phần lớn kết nối idle. Chọn các giải pháp đúng.",
    "choices": [
      "Tăng heap lên 16 GB và giữ nguyên",
      "Chỉ cấp buffer khi có dữ liệu đến và trả về pool ngay sau khi xử lý",
      "Bắt đầu với buffer nhỏ và điều chỉnh theo lượng đọc thực tế (vd AdaptiveRecvByteBufAllocator)",
      "Dùng buffer đọc chung cho mỗi event loop thread hoặc provided buffers của io_uring"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-070",
    "deck": "chuan",
    "sourceLabel": "Ngày 6 · Câu 10",
    "topic": "icmp-multicast",
    "canonId": "c-540",
    "prompt": "GRTT (Group Round-Trip Time) trong NORM được dùng để làm gì?",
    "choices": [
      "Đo băng thông khả dụng của từng receiver",
      "Ước lượng RTT lớn nhất của nhóm để đặt các timer NACK backoff và repair",
      "Xác định TTL cho gói multicast",
      "Đồng bộ đồng hồ giữa sender và receiver"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-071",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 1",
    "topic": "ipc-zerocopy",
    "canonId": "c-541",
    "prompt": "Benchmark đọc tuần tự một lần file 10 GB: mmap không nhanh hơn read() với buffer 1 MB. Giải thích hợp lý nhất là gì?",
    "choices": [
      "mmap không hỗ trợ file lớn hơn 4 GB trên hệ điều hành 64-bit",
      "Với đọc tuần tự một lượt, read() buffer lớn + readahead đã hiệu quả, còn mmap tốn chi phí page fault/TLB; mmap có lợi hơn khi truy cập ngẫu nhiên, lặp lại hoặc chia sẻ",
      "read() bỏ qua hoàn toàn DMA còn mmap thì không",
      "mmap luôn sao chép dữ liệu hai lần trước khi đọc"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-072",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 2",
    "topic": "streaming-backpressure",
    "canonId": "c-542",
    "prompt": "Mô hình pull-based trong streaming có đặc điểm gì?",
    "choices": [
      "Producer đẩy dữ liệu liên tục bất kể consumer",
      "Broker tự quyết định tốc độ cho mọi consumer",
      "Dữ liệu chỉ được gửi theo lịch cố định",
      "Consumer chủ động yêu cầu dữ liệu khi sẵn sàng xử lý"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-073",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 3",
    "topic": "reliable-udp",
    "canonId": "c-543",
    "prompt": "Theo RFC 6298, RTO = SRTT + 4 × RTTVAR. Với SRTT = 100 ms và RTTVAR = 20 ms (bỏ qua giới hạn RTO tối thiểu), RTO bằng bao nhiêu?",
    "choices": [
      "180 ms",
      "120 ms",
      "140 ms",
      "200 ms"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-074",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 4",
    "topic": "dht-p2p",
    "canonId": "c-172",
    "prompt": "Sybil attack trong DHT là gì?",
    "choices": [
      "Chặn toàn bộ lưu lượng UDP",
      "Sửa nội dung chunk",
      "Gửi lượng lớn truy vấn FIND_VALUE tới một node",
      "Kẻ tấn công tạo rất nhiều node ID giả để chiếm tỉ lệ lớn mạng hoặc một vùng ID"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-075",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 5",
    "topic": "soap-ws",
    "canonId": "c-544",
    "prompt": "Vấn đề chính mà MTOM giải quyết khi truyền dữ liệu nhị phân (như ảnh, file) qua SOAP là gì?",
    "choices": [
      "Loại bỏ hoàn toàn thẻ SOAP Envelope khỏi bản tin",
      "Tránh việc phải mã hóa Base64 toàn bộ dữ liệu nhị phân trực tiếp trong XML, giúp giảm kích thước và chi phí xử lý",
      "Chuyển đổi giao thức truyền tải mặc định từ HTTP sang FTP",
      "Tự động mã hóa bảo mật dữ liệu nhị phân bằng thuật toán AES"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-076",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 6",
    "topic": "iouring-buffers",
    "canonId": "c-497",
    "prompt": "Chọn các phát biểu đúng về chế độ IOPOLL.",
    "choices": [
      "Thăm dò completion chủ động thay vì chờ interrupt",
      "Áp dụng cho mọi socket mạng thông thường",
      "Yêu cầu file mở với O_DIRECT trên thiết bị hỗ trợ polling (vd NVMe)",
      "Giảm độ trễ nhưng tốn CPU do busy polling"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-077",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 7",
    "topic": "tls-security",
    "canonId": "c-545",
    "prompt": "Tạo keystore cho demo HTTPS server chạy localhost mà Java client có kiểm tra hostname. Lệnh nào phù hợp?",
    "choices": [
      "keytool -genkeypair -alias server -keyalg EC -keystore server.p12 -storetype PKCS12 -ext SAN=dns:localhost,ip:127.0.0.1",
      "keytool -list -keystore cacerts",
      "keytool -genkeypair -alias server -keyalg RSA -keysize 512 -keystore server.jks -storetype JKS",
      "keytool -importcert -file server.crt -keystore server.p12"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-078",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 8",
    "topic": "email-protocols",
    "canonId": "c-352",
    "prompt": "Vì sao AUTH PLAIN hoặc AUTH LOGIN chỉ nên dùng trên kết nối đã có TLS?",
    "choices": [
      "Vì SMTP server không hiểu Base64 nếu không có TLS",
      "Base64 chỉ là mã hóa định dạng, giải ngược ra mật khẩu dễ dàng nếu bị nghe lén",
      "Vì SMTP cấm dùng lệnh bất kỳ nếu chưa TLS",
      "Vì AUTH PLAIN chỉ chạy trên IPv6"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-079",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 9",
    "topic": "soap-ws",
    "canonId": "c-546",
    "prompt": "JAX-WS là viết tắt của thuật ngữ nào?",
    "choices": [
      "Java API for Extended Web Security",
      "Java API for XML Web Services",
      "Java Architecture for XSLT Web Systems",
      "JSON API for XML Web Services"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-080",
    "deck": "chuan",
    "sourceLabel": "Ngày 7 · Câu 10",
    "topic": "reliable-udp",
    "canonId": "c-547",
    "prompt": "Chọn các cách đảm bảo toàn vẹn dữ liệu file truyền qua reliable UDP.",
    "choices": [
      "So sánh hash SHA-256 của toàn file ở cuối phiên",
      "Dựa hoàn toàn vào checksum 16-bit mặc định của UDP",
      "Dùng sequence number là đủ để phát hiện sai bit trong payload",
      "Thêm CRC32 cho từng chunk, loại bỏ chunk sai để được gửi lại"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-081",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 1",
    "topic": "ipc-zerocopy",
    "canonId": "c-548",
    "prompt": "Process A gửi fd 5 (file đã mở) cho process B qua SCM_RIGHTS; B nhận được fd 7. B đọc 100 byte từ fd 7, sau đó A đọc từ fd 5. Điều gì xảy ra?",
    "choices": [
      "A đọc lại từ đầu file vì mỗi fd luôn có offset độc lập",
      "A đọc tiếp từ sau 100 byte vì hai fd trỏ chung một open file description (chung offset)",
      "A gặp lỗi EBADF ngay khi gửi fd",
      "B chỉ nhận được bản sao snapshot dữ liệu tại thời điểm gửi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-082",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 2",
    "topic": "soap-ws",
    "canonId": "c-549",
    "prompt": "Loại security token nào trong WS-Security dùng để mang thông tin tên đăng nhập và mật khẩu (hoặc mã băm mật khẩu) của người dùng?",
    "choices": [
      "UsernameToken",
      "X.509 Certificate",
      "SAML Assertion",
      "Kerberos Ticket"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-083",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 3",
    "topic": "icmp-multicast",
    "canonId": "c-550",
    "prompt": "Vì sao 8 byte đầu payload gốc trong ICMP error đủ để hệ điều hành xác định socket bị ảnh hưởng?",
    "choices": [
      "Chứa địa chỉ MAC nguồn và đích",
      "Chứa toàn bộ HTTP header",
      "Chứa sequence number và window size đầy đủ",
      "Chứa port nguồn và port đích của TCP/UDP, đủ để khớp 5-tuple"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-084",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 4",
    "topic": "iouring-buffers",
    "canonId": "c-165",
    "prompt": "Một thao tác không thể hoàn thành theo kiểu non-blocking (vd buffered read trên đĩa chậm). Chọn các phát biểu đúng.",
    "choices": [
      "Kernel chuyển thao tác sang worker thread io-wq để thực hiện mà ứng dụng không bị chặn",
      "io_uring treo toàn bộ process cho tới khi đĩa đọc xong",
      "io_uring không hỗ trợ buffered I/O mà chỉ hỗ trợ O_DIRECT",
      "Số worker io-wq có thể được giới hạn qua IORING_REGISTER_IOWQ_MAX_WORKERS"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-085",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 5",
    "topic": "soap-ws",
    "canonId": "c-551",
    "prompt": "REST API thường sử dụng định dạng dữ liệu phổ biến nào để trao đổi thông tin giữa client và server?",
    "choices": [
      "RMI Stub",
      "Java Serialized Object",
      "CORBA IDL",
      "JSON"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-086",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 6",
    "topic": "game-server",
    "canonId": "c-552",
    "prompt": "Chọn các phát biểu đúng về triển khai game server theo khu vực địa lý.",
    "choices": [
      "Đặt server gần người chơi giúp giảm RTT",
      "Một datacenter duy nhất luôn cho độ trễ thấp nhất toàn cầu",
      "CDN thay thế hoàn toàn game server cho mọi logic real-time",
      "Matchmaking nên cân nhắc ping tới từng region khi chọn server"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-087",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 7",
    "topic": "rmi",
    "canonId": "c-553",
    "prompt": "Những lý do nào khiến các công nghệ hiện đại như REST và gRPC dần thay thế RMI trong nhiều hệ thống doanh nghiệp mới?",
    "choices": [
      "Khả năng tương tác đa ngôn ngữ tốt hơn, không bị ràng buộc vào một nền tảng cụ thể",
      "Hiệu năng truyền tải luôn cao hơn RMI trong mọi tình huống",
      "Có hệ sinh thái công cụ, tài liệu và cộng đồng hỗ trợ rộng rãi hơn",
      "Dễ dàng tích hợp với các hệ thống web, mobile và kiến trúc microservices hiện đại"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-088",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 8",
    "topic": "game-server",
    "canonId": "c-474",
    "prompt": "Vì sao cập nhật vị trí real-time trong game thường dùng giao thức tùy biến trên UDP thay vì TCP?",
    "choices": [
      "Vì UDP tự động đảm bảo thứ tự và không bao giờ mất gói",
      "Vì TCP không cho phép gửi gói nhỏ dưới 1 KB",
      "Vì UDP có sẵn mã hóa đầu cuối",
      "Mất một gói trên TCP làm chặn các cập nhật mới hơn do retransmit và head-of-line blocking, trong khi dữ liệu cũ không còn giá trị"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-089",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 9",
    "topic": "icmp-multicast",
    "canonId": "c-554",
    "prompt": "Linux ping in ra dòng 'PING host 56(84) bytes of data'. Giá trị 84 gồm những thành phần nào?",
    "choices": [
      "56 byte payload + 28 byte Ethernet header",
      "56 byte payload + 8 byte UDP header + 20 byte TCP header",
      "84 là MTU tối thiểu của đường truyền",
      "56 byte payload + 8 byte ICMP header + 20 byte IPv4 header"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-090",
    "deck": "chuan",
    "sourceLabel": "Ngày 8 · Câu 10",
    "topic": "rmi",
    "canonId": "c-555",
    "prompt": "Mỗi phương thức khai báo trong Remote interface bắt buộc phải throws exception nào?",
    "choices": [
      "java.lang.Exception",
      "java.io.IOException",
      "java.rmi.NotBoundException",
      "java.rmi.RemoteException"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-091",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 1",
    "topic": "reliable-udp",
    "canonId": "c-556",
    "prompt": "RTO (Retransmission Timeout) là gì?",
    "choices": [
      "Thời gian receiver giữ gói đến sai thứ tự",
      "Tổng thời gian cho toàn bộ phiên truyền",
      "Khoảng thời gian giữa hai gói gửi liên tiếp",
      "Thời gian sender chờ ACK trước khi gửi lại một gói"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-092",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 2",
    "topic": "streaming-backpressure",
    "canonId": "c-286",
    "prompt": "Token bucket có tốc độ nạp 100 token/s và dung lượng 50 token. Sau 2 giây không hoạt động, producer gửi đột ngột 200 message. Bao nhiêu message được gửi ngay lập tức?",
    "choices": [
      "200 message",
      "50 message",
      "100 message",
      "250 message"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-093",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 3",
    "topic": "quic-http3",
    "canonId": "c-496",
    "prompt": "Hai bit thấp của Stream ID xác định bên khởi tạo và chiều truyền. Stream ID = 4 là loại stream nào?",
    "choices": [
      "Client-initiated, bidirectional",
      "Server-initiated, bidirectional",
      "Client-initiated, unidirectional",
      "Server-initiated, unidirectional"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-094",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 4",
    "topic": "icmp-multicast",
    "canonId": "c-557",
    "prompt": "Khác biệt về cách tính checksum giữa ICMPv4 và ICMPv6 là gì?",
    "choices": [
      "ICMPv6 tính cả pseudo-header IPv6, ICMPv4 chỉ tính trên ICMP message",
      "ICMPv6 dùng CRC-32 còn ICMPv4 dùng SHA-1",
      "ICMPv6 bỏ hoàn toàn checksum để giảm tải router",
      "ICMPv4 tính cả IPv4 header còn ICMPv6 thì không"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-095",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 5",
    "topic": "tcp-congestion",
    "canonId": "c-231",
    "prompt": "Receiver TCP ngừng đọc socket trong khi sender tiếp tục gọi write(). Điều gì xảy ra?",
    "choices": [
      "Cửa sổ nhận giảm về 0, sender bị chặn ở write() (hoặc nhận EAGAIN nếu non-blocking) – đây là backpressure tự nhiên của TCP",
      "TCP tự động bỏ gói mới để giảm tải",
      "Kết nối tự đóng ngay khi buffer đầy",
      "TCP tự chuyển sang UDP để tránh nghẽn"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-096",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 6",
    "topic": "rmi",
    "canonId": "c-510",
    "prompt": "Trong cơ chế Distributed Garbage Collection của RMI, client duy trì tham chiếu tới remote object thông qua cơ chế nào?",
    "choices": [
      "Client gửi heartbeat UDP mỗi giây tới server",
      "Server polling tất cả client mỗi 24 giờ",
      "Remote object tồn tại vĩnh viễn và không bao giờ bị thu hồi",
      "Lease (thuê tham chiếu có thời hạn) được gia hạn (renew) định kỳ"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-097",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 7",
    "topic": "streaming-backpressure",
    "canonId": "c-538",
    "prompt": "WebSocket server push dữ liệu liên tục cho một client có mạng chậm. Chọn các phát biểu đúng.",
    "choices": [
      "WebSocket tự có flow control từng message độc lập với TCP",
      "Nếu server tiếp tục push, buffer gửi phía server tăng dần và có thể cạn bộ nhớ",
      "TCP tự xóa message cũ khi buffer đầy",
      "Server cần theo dõi buffer gửi của từng client và áp dụng drop/conflate hoặc ngắt client quá chậm"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "chuan-098",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 8",
    "topic": "streaming-backpressure",
    "canonId": "c-207",
    "prompt": "Chọn các phát biểu đúng về thứ tự và song song trong pipeline nhiều consumer.",
    "choices": [
      "Nhiều consumer cùng đọc một queue FIFO luôn đảm bảo thứ tự toàn cục",
      "Phân vùng theo key giữ thứ tự trong từng key và song song giữa các key",
      "Có thể gắn sequence number rồi sắp xếp lại (resequence) ở stage sau",
      "Key phân bố lệch tạo partition nóng, giới hạn mức song song thực tế"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-099",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 9",
    "topic": "concurrency-async",
    "canonId": "c-149",
    "prompt": "Thread A khóa sessionMap rồi khóa logFile; thread B khóa logFile rồi khóa sessionMap. Server thỉnh thoảng treo. Cách khắc phục đúng bản chất là gì?",
    "choices": [
      "Thống nhất thứ tự lấy khóa cho mọi thread",
      "Tăng số worker thread lên gấp đôi",
      "Dùng volatile cho sessionMap",
      "Gọi Thread.yield() trước khi khóa"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-100",
    "deck": "chuan",
    "sourceLabel": "Ngày 9 · Câu 10",
    "topic": "tcp-congestion",
    "canonId": "c-558",
    "prompt": "Hai luồng TCP Reno chia sẻ cùng bottleneck, luồng A có RTT = 20 ms, luồng B có RTT = 200 ms, cùng tỉ lệ mất gói. Theo mô hình throughput ≈ MSS/(RTT·√p), kết quả dự kiến là gì?",
    "choices": [
      "Hai luồng luôn chia đúng 50%–50% băng thông",
      "Luồng A đạt throughput khoảng gấp 10 lần luồng B",
      "Luồng B đạt throughput cao hơn vì RTT lớn tích lũy nhiều cửa sổ hơn",
      "Luồng A đạt throughput gấp √10 lần luồng B"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-101",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 1",
    "topic": "tls-security",
    "canonId": "c-545",
    "prompt": "Tạo keystore cho demo HTTPS server chạy localhost mà Java client có kiểm tra hostname. Lệnh nào phù hợp?",
    "choices": [
      "keytool -genkeypair -alias server -keyalg EC -keystore server.p12 -storetype PKCS12 -ext SAN=dns:localhost,ip:127.0.0.1",
      "keytool -list -keystore cacerts",
      "keytool -genkeypair -alias server -keyalg RSA -keysize 512 -keystore server.jks",
      "keytool -importcert -file ca.crt -keystore server.p12"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-102",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 2",
    "topic": "tls-security",
    "canonId": "c-505",
    "prompt": "RTT client–server là 100 ms. Bỏ qua thời gian xử lý, thời gian từ lúc bắt đầu kết nối đến khi client gửi được byte HTTP đầu tiên với TCP + TLS 1.2 (full) và TCP + TLS 1.3 (full) lần lượt là bao nhiêu?",
    "choices": [
      "200 ms và 100 ms",
      "400 ms và 300 ms",
      "300 ms và 300 ms",
      "300 ms và 200 ms"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-103",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 3",
    "topic": "icmp-multicast",
    "canonId": "c-512",
    "prompt": "Trong SSM, một channel được định danh bởi gì?",
    "choices": [
      "Chỉ địa chỉ nhóm G",
      "Cặp địa chỉ nhóm và port UDP",
      "Cặp (S, G) gồm địa chỉ nguồn và địa chỉ nhóm",
      "Địa chỉ của Rendezvous Point"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-104",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 4",
    "topic": "tcp-congestion",
    "canonId": "c-365",
    "prompt": "Chọn các phát biểu đúng về pha Startup và Drain của BBR.",
    "choices": [
      "Startup dừng ngay khi phát hiện mất gói đầu tiên",
      "Startup dùng gain ≈ 2/ln2 (~2,89) để tăng tốc độ gửi gần gấp đôi mỗi RTT",
      "Drain tăng tốc độ lên gấp đôi để bù lại mất gói",
      "Drain dùng gain nhỏ hơn 1 để xả hàng đợi đã tạo ra trong Startup"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "chuan-105",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 5",
    "topic": "load-balancing",
    "canonId": "c-100",
    "prompt": "Passive health check là gì?",
    "choices": [
      "LB gửi ping ICMP hoặc HTTP probe định kỳ mỗi giây",
      "Kiểm tra file cấu hình khi khởi động LB",
      "Dựa trên kết quả của lưu lượng thật (lỗi, timeout) để đánh dấu backend không khỏe",
      "Backend tự tắt khi quá tải"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-106",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 6",
    "topic": "db-pool",
    "canonId": "c-043",
    "prompt": "Thiết kế logic borrow cho pool tự viết. Chọn các quyết định đúng.",
    "choices": [
      "Luôn chạy SELECT 1 trên mọi lần mượn bất kể vừa dùng xong",
      "Cho phép tạo kết nối mới vô hạn khi pool hết chỗ",
      "Bỏ qua validation nếu kết nối vừa được dùng gần đây, chỉ validate khi đã idle đủ lâu",
      "Chờ có thời hạn và trả lỗi rõ ràng khi hết thời gian thay vì chờ vô hạn"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "chuan-107",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 7",
    "topic": "concurrency-async",
    "canonId": "c-141",
    "prompt": "await asyncio.gather(a(), b(), c()), mỗi coroutine chỉ await asyncio.sleep(1). Tổng thời gian xấp xỉ bao nhiêu?",
    "choices": [
      "Khoảng 1 giây",
      "Khoảng 3 giây",
      "Gần 0 giây vì không chờ",
      "Khoảng 2 giây"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-108",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 8",
    "topic": "iouring-buffers",
    "canonId": "c-559",
    "prompt": "Chọn các phát biểu đúng về multishot recv.",
    "choices": [
      "Mỗi gói đến phải nộp lại một SQE mới",
      "Cờ IORING_CQE_F_MORE cho biết request vẫn còn hoạt động và sẽ sinh thêm CQE",
      "Không thể dùng kèm provided buffers",
      "Thường kết hợp provided buffers để kernel chọn buffer cho mỗi lần nhận"
    ],
    "answer": [
      1,
      3
    ]
  },
  {
    "id": "chuan-109",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 9",
    "topic": "db-pool",
    "canonId": "c-092",
    "prompt": "Ứng dụng xử lý 1000 req/s, mỗi request giữ kết nối DB trung bình 20 ms. Theo Little's Law, số kết nối active trung bình là bao nhiêu?",
    "choices": [
      "Khoảng 2",
      "Khoảng 50",
      "Khoảng 20",
      "Khoảng 1000"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-110",
    "deck": "chuan",
    "sourceLabel": "Ngày 10 · Câu 10",
    "topic": "concurrency-async",
    "canonId": "c-560",
    "prompt": "Server dùng pool 200 thread, mỗi thread giữ một kết nối HTTP keep-alive tới khi client đóng. Khi 200 client mở trang rồi để yên, client thứ 201 bị treo dù CPU gần như rảnh. Nguyên nhân là gì?",
    "choices": [
      "Kết nối keep-alive idle chiếm giữ toàn bộ worker thread nên không còn thread cho kết nối mới",
      "Backlog của ServerSocket tối đa 200",
      "JVM giới hạn cứng 200 socket",
      "Thuật toán Nagle chặn kết nối thứ 201"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-111",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 1",
    "topic": "reliable-udp",
    "canonId": "c-561",
    "prompt": "Client crash rồi khởi động lại, mở phiên mới tới cùng server với seq bắt đầu từ 0. Một số gói trễ của phiên cũ đến sau và bị ghép nhầm vào file mới. Giải pháp phù hợp nhất là gì?",
    "choices": [
      "Tăng kích thước sequence number lên 32 bit",
      "Giảm RTO xuống còn 10 ms",
      "Thêm session ID ngẫu nhiên (hoặc ISN ngẫu nhiên) vào header và loại gói không khớp phiên",
      "Đổi port server sau mỗi gói tin"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-112",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 2",
    "topic": "quic-http3",
    "canonId": "c-562",
    "prompt": "Flow control trong QUIC được tổ chức như thế nào?",
    "choices": [
      "Chỉ có một cửa sổ như TCP",
      "Không có flow control vì chạy trên UDP",
      "Hai cấp: theo stream (MAX_STREAM_DATA) và theo kết nối (MAX_DATA), kèm MAX_STREAMS giới hạn số stream",
      "Chỉ giới hạn số stream, không giới hạn số byte"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-113",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 3",
    "topic": "tls-security",
    "canonId": "c-563",
    "prompt": "Kẻ tấn công ghi lại traffic TLS 1.2 nhiều năm; sau đó private key của server bị lộ. Những phiên nào có thể bị giải mã?",
    "choices": [
      "Tất cả phiên, bất kể cipher suite",
      "Không phiên nào, vì TLS luôn có forward secrecy",
      "Chỉ các phiên dùng trao đổi khóa RSA tĩnh; phiên ECDHE an toàn nếu khóa tạm đã bị hủy",
      "Chỉ các phiên dùng AES-GCM"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-114",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 4",
    "topic": "rmi",
    "canonId": "c-564",
    "prompt": "Quá trình chuyển đổi tham số và giá trị trả về thành dạng có thể truyền qua mạng trong RMI được gọi là gì?",
    "choices": [
      "Marshalling",
      "Compiling",
      "Binding",
      "Registering"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-115",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 5",
    "topic": "tcp-congestion",
    "canonId": "c-565",
    "prompt": "Kết nối CUBIC 1 Gbps, RTT 150 ms giữa hai data center chỉ đạt ~55 Mbps dù không mất gói; ss -ti cho thấy dữ liệu in-flight dừng ở khoảng 1 MB. Nguyên nhân và cách xử lý là gì?",
    "choices": [
      "Bị giới hạn bởi rwnd/socket buffer; tăng tcp_rmem/tcp_wmem tối đa ≥ BDP (~19 MB) và bật window scaling",
      "Chuyển sang Reno để tăng tốc nhanh hơn",
      "Giảm initial cwnd về 1 MSS",
      "Mở ICMP trên firewall là đủ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-116",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 6",
    "topic": "soap-ws",
    "canonId": "c-305",
    "prompt": "Phần tử nào trong SOAP Envelope chứa dữ liệu nghiệp vụ chính của thông điệp (ví dụ tham số gọi hàm hoặc kết quả trả về)?",
    "choices": [
      "Header",
      "Fault",
      "Body",
      "Envelope"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-117",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 7",
    "topic": "load-balancing",
    "canonId": "c-386",
    "prompt": "Backend mới được thêm vào pool dùng least connections; vì có 0 kết nối nên nhận dồn dập request và quá tải do cache/JIT còn lạnh. Chọn các giải pháp đúng.",
    "choices": [
      "Slow start: tăng dần trọng số của backend mới trong thời gian khởi động",
      "Chuyển toàn bộ pool sang IP hash",
      "Đặt trọng số backend mới gấp 10 lần ngay từ đầu",
      "Dùng P2C hoặc giới hạn tốc độ tăng tải cho backend mới"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-118",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 8",
    "topic": "rmi",
    "canonId": "c-372",
    "prompt": "Cơ chế Distributed Garbage Collection (DGC) trong RMI có những đặc điểm nào sau đây?",
    "choices": [
      "Loại bỏ hoàn toàn nhu cầu garbage collection cục bộ trên JVM của server",
      "Dựa trên cơ chế lease có thời hạn giữa client và server",
      "Client cần gia hạn (renew) tham chiếu trước khi lease hết hạn nếu vẫn còn sử dụng remote object",
      "Giúp server biết khi nào không còn client nào tham chiếu tới một remote object để có thể thu hồi"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-119",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 9",
    "topic": "rmi",
    "canonId": "c-566",
    "prompt": "Trong triển khai RMI với dynamic class loading, thuộc tính hệ thống nào dùng để chỉ định nơi tải các file class cần thiết (URL codebase)?",
    "choices": [
      "java.rmi.registry.port",
      "java.security.policy.path",
      "java.class.remote.url",
      "java.rmi.server.codebase"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-120",
    "deck": "chuan",
    "sourceLabel": "Ngày 11 · Câu 10",
    "topic": "db-pool",
    "canonId": "c-409",
    "prompt": "Đặt leakDetectionThreshold = 60000 trong HikariCP có tác dụng gì?",
    "choices": [
      "Tự động đóng kết nối bị giữ quá 60 giây",
      "Giới hạn mỗi truy vấn chạy tối đa 60 giây",
      "Loại khỏi pool kết nối idle quá 60 giây",
      "Ghi cảnh báo kèm stack trace nơi mượn kết nối nếu kết nối bị giữ quá 60 giây"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-121",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 1",
    "topic": "tcp-congestion",
    "canonId": "c-419",
    "prompt": "Trên Linux, lệnh nào cho biết thuật toán congestion control mặc định đang dùng? (Chọn 1)",
    "choices": [
      "sysctl net.ipv4.tcp_congestion_control",
      "sysctl net.core.default_qdisc",
      "ip link show",
      "tc qdisc show"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-122",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 2",
    "topic": "rmi",
    "canonId": "c-050",
    "prompt": "Trong một hệ thống RMI triển khai qua Internet công cộng, biện pháp nào sau đây giúp giảm thiểu rủi ro bảo mật khi truyền dữ liệu nhạy cảm? (Chọn 1)",
    "choices": [
      "Sử dụng custom RMISocketFactory tích hợp SSL/TLS để mã hóa kênh truyền giữa client và server",
      "Tắt hoàn toàn SecurityManager để tăng tốc độ xử lý",
      "Cho phép codebase trỏ tới bất kỳ URL nào để linh hoạt tải class",
      "Luôn dùng cổng 1099 cố định và mở công khai không giới hạn IP"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-123",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 3",
    "topic": "concurrency-async",
    "canonId": "c-567",
    "prompt": "Server asyncio có p99 latency tăng vọt dưới tải, dù CPU tổng chỉ 30% trên máy 8 core. Chọn các nguyên nhân/biện pháp đúng. (Chọn 3)",
    "choices": [
      "Một process asyncio chỉ dùng một core; core đó có thể đã bão hòa dù CPU tổng thấp",
      "Tăng số thread bên trong mỗi coroutine sẽ khắc phục",
      "Có đoạn blocking hoặc CPU nặng gây event loop lag; bật debug mode và đo loop lag",
      "Chạy nhiều process worker để tận dụng nhiều core"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-124",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 4",
    "topic": "soap-ws",
    "canonId": "c-568",
    "prompt": "Những thành phần nào sau đây thuộc về chuẩn WS-Security để bảo vệ thông điệp SOAP? (Chọn 3)",
    "choices": [
      "UsernameToken để mang thông tin xác thực người dùng",
      "UDDI registry để mã hóa nội dung thông điệp",
      "XML Digital Signature để đảm bảo tính toàn vẹn dữ liệu",
      "XML Encryption để bảo vệ tính bảo mật của dữ liệu"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-125",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 5",
    "topic": "iouring-buffers",
    "canonId": "c-569",
    "prompt": "Khi nào tự viết object pool cho object nhỏ, ngắn hạn trên JVM hiện đại thường không đáng? (Chọn 1)",
    "choices": [
      "Khi object là direct buffer lớn dùng cho I/O mạng",
      "Khi object nhỏ và rẻ: cấp phát qua TLAB và GC thế hệ trẻ đã rất nhanh, pool chỉ thêm phức tạp và lỗi",
      "Khi cần kết nối database hoặc kết nối TCP tốn thời gian thiết lập",
      "Khi object được dùng chung bởi nhiều thread trong thời gian dài"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-126",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 6",
    "topic": "ipc-zerocopy",
    "canonId": "c-117",
    "prompt": "socketpair(AF_UNIX, SOCK_STREAM, 0, sv) tạo ra gì? (Chọn 1)",
    "choices": [
      "Một cặp socket đã kết nối sẵn, giao tiếp hai chiều, thường dùng trước fork()",
      "Một cặp socket lắng nghe trên hai đường dẫn khác nhau",
      "Hai đầu đọc/ghi một chiều giống pipe()",
      "Một socket server và một socket client chưa kết nối"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-127",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 7",
    "topic": "icmp-multicast",
    "canonId": "c-283",
    "prompt": "Giá trị Type của ICMPv4 Echo Request và Echo Reply lần lượt là bao nhiêu? (Chọn 1)",
    "choices": [
      "0 và 8",
      "8 và 0",
      "3 và 11",
      "13 và 14"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-128",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 8",
    "topic": "tcp-congestion",
    "canonId": "c-295",
    "prompt": "Congestion window (cwnd) trong TCP là gì? (Chọn 1)",
    "choices": [
      "Giới hạn phía sender về lượng dữ liệu chưa được ACK, điều chỉnh theo tình trạng mạng",
      "Kích thước bộ đệm nhận do receiver quảng bá trong header",
      "Số lần retransmit tối đa trước khi đóng kết nối",
      "Kích thước segment lớn nhất được thỏa thuận khi handshake"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-129",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 9",
    "topic": "concurrency-async",
    "canonId": "c-141",
    "prompt": "await asyncio.gather(a(), b(), c()), mỗi coroutine chỉ await asyncio.sleep(1). Tổng thời gian xấp xỉ bao nhiêu? (Chọn 1)",
    "choices": [
      "Khoảng 1 giây",
      "Khoảng 3 giây",
      "Gần 0 giây",
      "Khoảng 2 giây"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-130",
    "deck": "chuan",
    "sourceLabel": "Ngày 12 · Câu 10",
    "topic": "dht-p2p",
    "canonId": "c-570",
    "prompt": "Vì sao chính sách ưu tiên giữ node cũ còn sống trong k-bucket của Kademlia là hợp lý? (Chọn 1)",
    "choices": [
      "Node cũ luôn có băng thông cao hơn node mới",
      "Giảm số lần ping vì node mới không cần kiểm tra",
      "Node đã online lâu có xác suất tiếp tục online cao hơn, đồng thời khó bị lấp đầy bởi node mới giả mạo",
      "Node cũ có ID gần với node hiện tại hơn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-131",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 1",
    "topic": "db-pool",
    "canonId": "c-571",
    "prompt": "Mục đích chính của connection pool là gì? (Chọn 1)",
    "choices": [
      "Tái sử dụng kết nối đã mở, tránh chi phí TCP/TLS handshake và xác thực DB ở mỗi request",
      "Mã hóa dữ liệu truyền giữa ứng dụng và database",
      "Tự động tối ưu câu SQL trước khi gửi tới database",
      "Tăng số kết nối tối đa mà database server cho phép"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-132",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 2",
    "topic": "tls-security",
    "canonId": "c-053",
    "prompt": "Vì sao ChaCha20-Poly1305 thường được ưu tiên trên thiết bị di động? (Chọn 1)",
    "choices": [
      "Có khóa dài hơn AES-256",
      "Không cần trao đổi khóa trước khi gửi dữ liệu",
      "Chạy nhanh bằng phần mềm trên CPU không có tăng tốc AES (AES-NI)",
      "Không cần nonce cho mỗi record"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-133",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 3",
    "topic": "tls-security",
    "canonId": "c-321",
    "prompt": "Dù dùng TLS 1.3, thiết bị giám sát mạng vẫn biết người dùng truy cập domain nào. Lý do kỹ thuật chính là gì? (Chọn 1)",
    "choices": [
      "Toàn bộ handshake TLS 1.3 không được mã hóa",
      "SNI trong ClientHello được gửi dạng rõ; cần Encrypted Client Hello (ECH) để che giấu",
      "Certificate của server được gửi dạng rõ trong TLS 1.3",
      "HTTP header Host được gửi ngoài kênh TLS"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-134",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 4",
    "topic": "load-balancing",
    "canonId": "c-572",
    "prompt": "Mục đích chính của thuật toán IP hash là gì? (Chọn 1)",
    "choices": [
      "Phân phối đều tuyệt đối mọi request bất kể tải server",
      "Chọn backend có độ trễ thấp nhất",
      "Mã hóa địa chỉ IP client để bảo mật",
      "Đưa request từ cùng một IP client tới cùng một backend (session affinity)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-135",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 5",
    "topic": "db-pool",
    "canonId": "c-573",
    "prompt": "maxLifetime của pool nên được đặt thế nào so với thời gian giới hạn kết nối của DB/hạ tầng (wait_timeout, idle timeout của firewall/LB)? (Chọn 1)",
    "choices": [
      "Ngắn hơn vài giây đến vài phút để pool chủ động thay kết nối trước khi bị cắt",
      "Dài hơn để kết nối tồn tại lâu nhất có thể",
      "Bằng đúng giá trị đó để đồng bộ",
      "Đặt 0 để kết nối không bao giờ hết hạn"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-136",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 6",
    "topic": "game-server",
    "canonId": "c-371",
    "prompt": "Vì sao autoscale game server stateful khó hơn web server stateless? (Chọn 1)",
    "choices": [
      "Game server không chạy được trong container",
      "Game server không dùng CPU",
      "Không có công cụ giám sát game server",
      "Trận đang chạy giữ state trong bộ nhớ nên không thể di chuyển tùy ý; scale-in phải chờ trận kết thúc và scale-out bằng cách cấp server cho trận mới"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-137",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 7",
    "topic": "rmi",
    "canonId": "c-574",
    "prompt": "Khi client gọi một phương thức remote, thứ tự xử lý nào sau đây là chính xác nhất? (Chọn 1)",
    "choices": [
      "Client gọi stub → stub marshal tham số và gửi qua mạng → skeleton/server nhận và unmarshal → thực thi phương thức thật → trả kết quả ngược lại",
      "Client gọi trực tiếp registry → registry thực thi phương thức → trả kết quả về client",
      "Client gọi skeleton → skeleton gọi stub → trả kết quả qua UDP",
      "Client biên dịch lại mã nguồn server rồi thực thi cục bộ"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-138",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 8",
    "topic": "icmp-multicast",
    "canonId": "c-202",
    "prompt": "Trên Linux, receiver join channel (S,G) bằng socket option nào? (Chọn 1)",
    "choices": [
      "IP_ADD_MEMBERSHIP với ip_mreq",
      "IP_ADD_SOURCE_MEMBERSHIP với ip_mreq_source chứa nhóm, interface và nguồn",
      "IP_MULTICAST_IF",
      "SO_BINDTODEVICE"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-139",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 9",
    "topic": "load-balancing",
    "canonId": "c-493",
    "prompt": "Dịch vụ gRPC (HTTP/2) đặt sau L4 LB nhưng một backend nhận phần lớn request. Nguyên nhân và cách khắc phục là gì? (Chọn 1)",
    "choices": [
      "gRPC không hỗ trợ cân bằng tải; cần chuyển sang REST",
      "HTTP/2 giữ kết nối dài và ghép nhiều request; L4 chỉ cân bằng theo kết nối, cần L7 LB theo request hoặc client-side LB",
      "Backend đó có CPU mạnh hơn nên được ưu tiên",
      "L4 LB dùng IP hash làm mặc định"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-140",
    "deck": "chuan",
    "sourceLabel": "Ngày 13 · Câu 10",
    "topic": "reliable-udp",
    "canonId": "c-204",
    "prompt": "Stop-and-Wait gửi chunk 1250 byte, RTT = 100 ms, bỏ qua thời gian truyền. Throughput tối đa xấp xỉ bao nhiêu? (Chọn 1)",
    "choices": [
      "100 kbps",
      "1 Mbps",
      "10 Mbps",
      "12,5 kbps"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-141",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 1",
    "topic": "iouring-buffers",
    "canonId": "c-375",
    "prompt": "Thư viện user space phổ biến giúp dùng io_uring dễ hơn là gì? (Chọn 1)",
    "choices": [
      "libevent",
      "libuv",
      "libaio",
      "liburing"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-142",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 2",
    "topic": "ipc-zerocopy",
    "canonId": "c-422",
    "prompt": "Demo đếm dòng file 20 GB bằng mmap: lần chạy đầu mất 60 s, lần thứ hai chỉ 8 s dù code không đổi. Giải thích và lưu ý benchmark là gì? (Chọn 1)",
    "choices": [
      "Lần đầu đọc từ đĩa (major page fault), lần hai dữ liệu đã nằm trong page cache; benchmark cần tách rõ cold/warm cache",
      "JIT tối ưu code làm nhanh gấp 7 lần",
      "Lần hai file đã bị nén lại",
      "Lần đầu kernel phải ghi file xuống đĩa"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-143",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 3",
    "topic": "soap-ws",
    "canonId": "c-300",
    "prompt": "Khi thiết kế một hệ thống SOAP doanh nghiệp áp dụng đồng thời nhiều đặc tả WS-*, những trade-off nào cần được cân nhắc? (Chọn 3)",
    "choices": [
      "Luôn miễn phí về hiệu năng và không có overhead",
      "Độ phức tạp cấu hình và bảo trì tăng lên đáng kể khi kết hợp nhiều đặc tả cùng lúc",
      "Cần đánh giá mức độ cần thiết thực tế của từng đặc tả so với yêu cầu nghiệp vụ cụ thể",
      "Khả năng tương thích giữa các thư viện/nền tảng khác nhau khi triển khai đầy đủ bộ WS-* stack"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-144",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 4",
    "topic": "concurrency-async",
    "canonId": "c-575",
    "prompt": "Chọn các nhận định đúng về xu hướng lập trình bất đồng bộ hiện đại trong Python. (Chọn 3)",
    "choices": [
      "Callback lồng nhau thuần là phong cách được khuyến nghị cho code mới",
      "async/await với structured concurrency (TaskGroup) giúp quản lý lỗi và hủy tác vụ rõ ràng",
      "Twisted và Tornado đều hỗ trợ coroutine async def và tương tác với asyncio",
      "Thư viện async-native (asyncpg, aiohttp/httpx) tránh chặn event loop khi truy cập DB/HTTP"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-145",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 5",
    "topic": "soap-ws",
    "canonId": "c-439",
    "prompt": "Những annotation nào sau đây thuộc về JAX-WS và thường được dùng khi xây dựng SOAP Web Service bằng Java? (Chọn 3)",
    "choices": [
      "@WebService",
      "@RequestMapping",
      "@WebMethod",
      "@WebParam"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-146",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 6",
    "topic": "ipc-zerocopy",
    "canonId": "c-114",
    "prompt": "Proxy cục bộ chuyển dữ liệu từ socket A sang socket B. Dùng splice() qua một pipe trung gian mang lại lợi ích gì? (Chọn 1)",
    "choices": [
      "Mã hóa dữ liệu trong kernel trước khi chuyển",
      "Cho phép chuyển dữ liệu giữa hai máy khác nhau",
      "Tự động nén dữ liệu để giảm băng thông",
      "Chuyển dữ liệu ngay trong kernel, tránh sao chép vào buffer ở user space"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-147",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 7",
    "topic": "tls-security",
    "canonId": "c-576",
    "prompt": "Client dùng SSLSocket trực tiếp (không qua HttpsURLConnection). Cần làm gì để kiểm tra hostname? (Chọn 1)",
    "choices": [
      "Không cần, SSLSocket luôn kiểm tra hostname mặc định",
      "Gọi setNeedClientAuth(true)",
      "Nạp thêm certificate vào keystore của client",
      "Gọi SSLParameters.setEndpointIdentificationAlgorithm với giá trị HTTPS trước handshake"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-148",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 8",
    "topic": "soap-ws",
    "canonId": "c-492",
    "prompt": "Thành phần nào trong WSDL mô tả các phương thức/toán tử (operation) mà dịch vụ cung cấp, cùng thông điệp đầu vào và đầu ra? (Chọn 1)",
    "choices": [
      "types",
      "binding",
      "service",
      "portType (hoặc interface trong WSDL 2.0)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-149",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 9",
    "topic": "streaming-backpressure",
    "canonId": "c-035",
    "prompt": "Stage B lấy từ Q1 và put() vào Q2; stage C lấy từ Q2 và có lúc put() phản hồi ngược vào Q1. Cả Q1, Q2 đều có giới hạn; khi tải cao hệ thống treo hoàn toàn. Nguyên nhân và cách sửa là gì? (Chọn 1)",
    "choices": [
      "Q1 và Q2 cần dùng cùng một lock",
      "Cần tăng số thread của B và C",
      "Cần đổi sang PriorityBlockingQueue",
      "Vòng phản hồi giữa hai hàng đợi giới hạn gây deadlock khi cả hai đầy; tránh put() chặn trong vòng, dùng offer có timeout hoặc kênh phản hồi riêng không chặn"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-150",
    "deck": "chuan",
    "sourceLabel": "Ngày 14 · Câu 10",
    "topic": "streaming-backpressure",
    "canonId": "c-577",
    "prompt": "Nhiều consumer xử lý message của nhiều phiên; message của cùng một phiên phải được xử lý đúng thứ tự. Thiết kế phù hợp là gì? (Chọn 1)",
    "choices": [
      "Dùng một hàng đợi chung và để consumer tự sắp xếp lại",
      "Phân vùng theo key: hash(sessionId) chọn hàng đợi/worker cố định cho mỗi phiên",
      "Chỉ dùng một consumer cho toàn hệ thống",
      "Đánh dấu message bằng thời điểm consumer nhận"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-151",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 1",
    "topic": "db-pool",
    "canonId": "c-043",
    "prompt": "Thiết kế logic borrow cho pool tự viết. Chọn các quyết định đúng. (Chọn 2)",
    "choices": [
      "Luôn chạy SELECT 1 trước mọi lần borrow",
      "Khi pool cạn, tạo thêm kết nối không giới hạn",
      "Bỏ qua validation nếu kết nối vừa được dùng gần đây, chỉ validate khi đã idle đủ lâu",
      "Chờ có thời hạn và trả lỗi rõ ràng khi hết thời gian thay vì chờ vô hạn"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "chuan-152",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 2",
    "topic": "email-protocols",
    "canonId": "c-255",
    "prompt": "SPF kiểm tra điều gì? (Chọn 1)",
    "choices": [
      "Chữ ký số trên nội dung thư",
      "Địa chỉ IP gửi thư có được domain của envelope sender ủy quyền qua bản ghi DNS TXT hay không",
      "Độ dài tối đa của tiêu đề thư",
      "Người nhận có tồn tại trên server hay không"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-153",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 3",
    "topic": "quic-http3",
    "canonId": "c-578",
    "prompt": "RTT 150 ms, bỏ qua thời gian xử lý. Thời gian tới byte response đầu tiên (TTFB) cho request đầu tiên với TCP + TLS 1.3 kết nối mới, QUIC kết nối mới, và QUIC 0-RTT lần lượt là bao nhiêu? (Chọn 1)",
    "choices": [
      "450 / 300 / 300 ms",
      "450 / 300 / 150 ms",
      "300 / 150 / 0 ms",
      "600 / 300 / 150 ms"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-154",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 4",
    "topic": "streaming-backpressure",
    "canonId": "c-579",
    "prompt": "Trong Kafka consumer, pause()/resume() được dùng như thế nào để tạo backpressure? (Chọn 1)",
    "choices": [
      "Đóng kết nối tới broker rồi mở lại",
      "Xóa offset đã commit",
      "Yêu cầu producer ngừng gửi",
      "Tạm ngừng fetch từ partition khi xử lý bị dồn, nhưng vẫn gọi poll() để giữ membership; resume khi đã xử lý kịp"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-155",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 5",
    "topic": "game-server",
    "canonId": "c-240",
    "prompt": "Unit trong RTS có các trạng thái IDLE, MOVING, ATTACKING, DEAD. Server nhận lệnh ATTACK cho unit đang DEAD. Xử lý đúng theo thiết kế FSM là gì? (Chọn 1)",
    "choices": [
      "Không có transition hợp lệ từ DEAD với sự kiện ATTACK nên lệnh bị bỏ qua (có thể log)",
      "Hồi sinh unit rồi thực hiện tấn công",
      "Chuyển unit sang IDLE",
      "Ném exception làm dừng game loop"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-156",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 6",
    "topic": "email-protocols",
    "canonId": "c-580",
    "prompt": "DKIM hoạt động như thế nào? (Chọn 1)",
    "choices": [
      "Server gửi ký số các header được chọn và body; public key được công bố tại DNS (selector._domainkey.domain)",
      "Người nhận gửi lại thư để xác nhận",
      "Mã hóa toàn bộ thư bằng TLS end-to-end",
      "Kiểm tra IP gửi có trong danh sách đen hay không"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-157",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 7",
    "topic": "ipc-zerocopy",
    "canonId": "c-173",
    "prompt": "Vấn đề unmapping của MappedByteBuffer là gì? (Chọn 1)",
    "choices": [
      "Mapping bị hủy ngay khi ra khỏi phạm vi biến",
      "Không có API công khai để unmap tức thời; mapping chỉ được giải phóng khi GC thu hồi, gây khó xóa/truncate file (nhất là trên Windows)",
      "Mapping tự hủy sau 60 giây",
      "Mỗi lần gọi get() đều unmap rồi map lại"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-158",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 8",
    "topic": "quic-http3",
    "canonId": "c-581",
    "prompt": "Trình duyệt phát hiện server hỗ trợ HTTP/3 bằng cách nào? (Chọn 1)",
    "choices": [
      "Qua header Alt-Svc trong response HTTP/1.1/2 hoặc bản ghi DNS HTTPS (SVCB)",
      "Thử kết nối TCP tới port 3 của server",
      "Đọc trường version trong certificate TLS",
      "Gửi ICMP Echo tới UDP 443"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-159",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 9",
    "topic": "concurrency-async",
    "canonId": "c-582",
    "prompt": "Demo so sánh ba biến thể server có handler gọi backend blocking mất 50 ms, 10.000 client đồng thời: fixed pool 200 platform thread, thread-per-connection platform thread, virtual thread per task. Biến thể nào thường đạt throughput cao nhất mà vẫn giữ code tuần tự? (Chọn 1)",
    "choices": [
      "Fixed pool 200 platform thread",
      "Thread-per-connection với platform thread",
      "Virtual thread per task",
      "Cả ba tương đương vì bị giới hạn bởi backend"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-160",
    "deck": "chuan",
    "sourceLabel": "Ngày 15 · Câu 10",
    "topic": "quic-http3",
    "canonId": "c-562",
    "prompt": "Flow control trong QUIC được tổ chức như thế nào? (Chọn 1)",
    "choices": [
      "Chỉ có một cửa sổ cho toàn kết nối như TCP",
      "Không có flow control vì UDP không hỗ trợ",
      "Hai cấp: theo stream (MAX_STREAM_DATA) và theo kết nối (MAX_DATA), kèm MAX_STREAMS giới hạn số stream",
      "Chỉ giới hạn số stream, không giới hạn số byte"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-161",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 1",
    "topic": "soap-ws",
    "canonId": "c-183",
    "prompt": "Trong WS-Addressing, thành phần nào dùng để mô tả một tham chiếu đầy đủ tới một endpoint, bao gồm địa chỉ và các tham số bổ sung? (Chọn 1)",
    "choices": [
      "Endpoint Reference (EPR)",
      "SOAP Fault Code",
      "WSDL Binding",
      "UDDI Business Entity"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-162",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 2",
    "topic": "tls-security",
    "canonId": "c-583",
    "prompt": "Extension ALPN trong handshake TLS dùng để làm gì? (Chọn 1)",
    "choices": [
      "Chọn nhóm đường cong elliptic",
      "Xác thực client bằng mật khẩu",
      "Kiểm tra trạng thái thu hồi certificate",
      "Thỏa thuận giao thức tầng ứng dụng (vd h2 hoặc http/1.1) ngay trong handshake"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-163",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 3",
    "topic": "soap-ws",
    "canonId": "c-194",
    "prompt": "SOAP là viết tắt của thuật ngữ nào? (Chọn 1)",
    "choices": [
      "Service Oriented Access Protocol",
      "Standard Object Application Protocol",
      "Simple Open Access Protocol",
      "Simple Object Access Protocol"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-164",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 4",
    "topic": "email-protocols",
    "canonId": "c-584",
    "prompt": "Cơ chế AUTH PLAIN trong SMTP/IMAP gửi thông tin gì? (Chọn 1)",
    "choices": [
      "Chuỗi base64 của \\0username\\0password",
      "Hash SHA-256 của mật khẩu",
      "Chứng chỉ X.509 của client",
      "Mật khẩu được mã hóa bằng khóa công khai của server"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-165",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 5",
    "topic": "concurrency-async",
    "canonId": "c-141",
    "prompt": "await asyncio.gather(a(), b(), c()), mỗi coroutine chỉ await asyncio.sleep(1). Tổng thời gian xấp xỉ bao nhiêu? (Chọn 1)",
    "choices": [
      "Khoảng 1 giây",
      "Khoảng 3 giây",
      "Gần 0 giây",
      "Khoảng 2 giây"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-166",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 6",
    "topic": "db-pool",
    "canonId": "c-179",
    "prompt": "Cách viết nào đảm bảo kết nối luôn được trả về pool kể cả khi có exception? (Chọn 1)",
    "choices": [
      "Gọi close() ở cuối khối try",
      "Dựa vào garbage collector tự trả kết nối",
      "Dùng try-with-resources cho Connection, Statement và ResultSet",
      "Gọi System.exit() khi gặp lỗi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-167",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 7",
    "topic": "iouring-buffers",
    "canonId": "c-279",
    "prompt": "Ứng dụng submit read A rồi read B. Thứ tự CQE nhận được như thế nào? (Chọn 1)",
    "choices": [
      "Luôn A trước B",
      "Luôn B trước A",
      "CQE của B bị bỏ nếu A chưa xong",
      "Có thể theo bất kỳ thứ tự nào; dùng user_data để ghép, trừ khi các SQE được link"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-168",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 8",
    "topic": "tcp-congestion",
    "canonId": "c-040",
    "prompt": "Khác biệt chính giữa TCP Tahoe và TCP Reno khi nhận 3 duplicate ACK là gì? (Chọn 1)",
    "choices": [
      "Tahoe dùng fast recovery, Reno quay về slow start",
      "Reno giảm cwnd còn khoảng một nửa và vào fast recovery, Tahoe đưa cwnd về 1 MSS",
      "Tahoe không có fast retransmit nên phải chờ timeout",
      "Reno giữ nguyên cwnd, Tahoe giảm cwnd còn một nửa"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-169",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 9",
    "topic": "quic-http3",
    "canonId": "c-320",
    "prompt": "Chọn các phát biểu đúng khi so sánh QUIC với TCP + TLS. (Chọn 2 đáp án đúng)",
    "choices": [
      "QUIC thường được hiện thực ở user space nên cập nhật nhanh hơn TCP trong kernel",
      "QUIC dùng sequence numbe theo byte cho toàn kết nối giống TCP",
      "QUIC không có cơ chế kiểm soát nghẽn",
      "Kết nối QUIC mới gộp handshake transport và mật mã trong 1 RTT"
    ],
    "answer": [
      0,
      3
    ]
  },
  {
    "id": "chuan-170",
    "deck": "chuan",
    "sourceLabel": "Ngày 16 · Câu 10",
    "topic": "load-balancing",
    "canonId": "c-301",
    "prompt": "Benchmark so sánh thuật toán trong demo với backend không đồng nhất và thời gian xử lý biến thiên. Chọn các nhận định/phương pháp đúng. (Chọn 3 đáp án đúng)",
    "choices": [
      "Least connections hoặc P2C thường cho tail latency thấp hơn round-robin khi thời gian xử lý biến thiên lớn",
      "Round-robin luôn cho kết quả tốt nhất vì đơn giản",
      "Đo p99 latency và phân bố tải giữa các backend, không chỉ throughput tổng",
      "Mô phỏng một backend đột ngột chậm để kiểm tra khả năng thích ứng của thuật toán và health check"
    ],
    "answer": [
      0,
      2,
      3
    ]
  },
  {
    "id": "chuan-171",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 1",
    "topic": "quic-http3",
    "canonId": "c-186",
    "prompt": "Đặc tả chính của QUIC version 1 được IETF chuẩn hóa trong RFC nào? (Chọn 1)",
    "choices": [
      "RFC 7540",
      "RFC 9000",
      "RFC 8446",
      "RFC 793"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-172",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 2",
    "topic": "load-balancing",
    "canonId": "c-345",
    "prompt": "Weighted least connections chọn backend có tỉ lệ kết nối/trọng số nhỏ nhất. A: weight 3, 30 kết nối; B: weight 1, 8 kết nối; C: weight 2, 18 kết nối. Backend nào được chọn? (Chọn 1)",
    "choices": [
      "Chọn ngẫu nhiên vì các tỉ lệ bằng nhau",
      "Backend B",
      "Backend C",
      "Backend A"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-173",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 3",
    "topic": "iouring-buffers",
    "canonId": "c-520",
    "prompt": "Trong Java NIO, ByteBuffer.flip() làm gì? (Chọn 1)",
    "choices": [
      "Đặt limit = position, rồi đặt position = 0",
      "Đảo ngược thứ tự các byte trong buffer",
      "Đổi thứ tự byte từ BIG_ENDIAN sang LITTLE_ENDIAN",
      "Đặt limit = capacity, rồi đặt position = 0"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-174",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 4",
    "topic": "rmi",
    "canonId": "c-566",
    "prompt": "Trong triển khai RMI với dynamic class loading, thuộc tính hệ thống nào dùng để chỉ định nơi tải các file class cần thiết (URL codebase)? (Chọn 1)",
    "choices": [
      "java.rmi.registry.port",
      "java.class.remote.url",
      "java.rmi.server.codebase",
      "java.security.policy.path"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-175",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 5",
    "topic": "tcp-congestion",
    "canonId": "c-193",
    "prompt": "Bottleneck có buffer rất nông (nhỏ hơn BDP), một luồng BBRv1 và một luồng CUBIC chạy chung. Hiện tượng thường quan sát được là gì? (Chọn 1)",
    "choices": [
      "Hai luồng chia đều băng thông nhờ cùng cơ chế AIMD",
      "BBRv1 chiếm phần lớn băng thông, CUBIC liên tục giảm cwnd",
      "CUBIC chiếm phần lớn băng thông vì BBR giảm rate mỗi khi mất gói",
      "Cả hai liên tục rơi về slow start và throughput gần bằng 0"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-176",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 6",
    "topic": "reliable-udp",
    "canonId": "c-161",
    "prompt": "Cơ chế ARQ nào gửi một gói rồi chờ ACK của gói đó mới gửi gói tiếp theo? (Chọn 1)",
    "choices": [
      "Selective Repeat",
      "Fast Retransmit",
      "Stop-and-Wait",
      "Go-Back-N"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-177",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 7",
    "topic": "load-balancing",
    "canonId": "c-004",
    "prompt": "Nhược điểm thường gặp của IP hash trong thực tế là gì? (Chọn 1)",
    "choices": [
      "Tốn nhiều CPU hơn hẳn so với least connections",
      "Không giữ được session của client khi tải lại trang",
      "Không hoạt động được với lưu lượng HTTPS",
      "Nhiều client sau cùng một NAT dồn vào một backend"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-178",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 8",
    "topic": "rmi",
    "canonId": "c-364",
    "prompt": "Tại sao thiết kế stub/skeleton lại giúp lập trình phân tán RMI trở nên 'trong suốt' (transparent) với lập trình viên? (Chọn 1)",
    "choices": [
      "Loại bỏ hoàn toàn nhu cầu xử lý ngoại lệ",
      "Tự động tối ưu hóa thuật toán nghiệp vụ",
      "Cho phép chạy chương trình Java trên nền tảng không có JVM",
      "Vì gọi phương thức remote gần giống như gọi phương thức cục bộ"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-179",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 9",
    "topic": "rmi",
    "canonId": "c-494",
    "prompt": "Những phát biểu nào sau đây đúng về kiến trúc RMI? (Chọn 3 đáp án đúng)",
    "choices": [
      "Skeleton (ở các phiên bản cũ) nằm ở phía server để nhận và giải mã lời gọi",
      "Stub nằm ở phía client và đại diện cho đối tượng remote",
      "RMI Registry lưu trữ toàn bộ dữ liệu nghiệp vụ của server",
      "Marshalling là quá trình chuyển tham số thành dạng truyền được qua mạng"
    ],
    "answer": [
      0,
      1,
      3
    ]
  },
  {
    "id": "chuan-180",
    "deck": "chuan",
    "sourceLabel": "Ngày 17 · Câu 10",
    "topic": "dht-p2p",
    "canonId": "c-367",
    "prompt": "Cùng mạng Chord m = 4, node {1, 4, 9, 11, 14}. Với finger[i] = successor(n + 2^(i−1)), finger[3] của node 1 là node nào? (Chọn 1)",
    "choices": [
      "Node 11",
      "Node 14",
      "Node 4",
      "Node 9"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-181",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 1",
    "topic": "quic-http3",
    "canonId": "c-581",
    "prompt": "Trình duyệt phát hiện server hỗ trợ HTTP/3 bằng cách nào? (Chọn 1)",
    "choices": [
      "Qua header Alt-Svc hoặc bản ghi DNS HTTPS",
      "Thử kết nối TCP tới port 3",
      "Gửi ICMP Echo tới port UDP 443",
      "Đọc trường version trong certificate TLS"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-182",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 2",
    "topic": "streaming-backpressure",
    "canonId": "c-086",
    "prompt": "Đánh giá demo pipeline nhiều producer/consumer có flow control. Chọn các phương pháp đúng. (Chọn 2 đáp án đúng)",
    "choices": [
      "Chỉ đo khi tải thấp để có được kết quả ổn định",
      "Bỏ qua số message bị drop vì không ảnh hưởng kết quả",
      "Tăng dần số producer để tìm điểm bão hòa của pipeline",
      "Theo dõi queueing delay của từng stage theo thời gian"
    ],
    "answer": [
      2,
      3
    ]
  },
  {
    "id": "chuan-183",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 3",
    "topic": "soap-ws",
    "canonId": "c-413",
    "prompt": "Khi một SOAP request gặp lỗi xử lý ở phía server (ví dụ tham số không hợp lệ), phản hồi trả về cho client thường chứa thành phần nào để mô tả lỗi? (Chọn 1)",
    "choices": [
      "SOAP Fault",
      "UDDI entry lỗi",
      "XML Schema rỗng",
      "WSDL binding mới"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-184",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 4",
    "topic": "tcp-congestion",
    "canonId": "c-395",
    "prompt": "Ứng dụng cần dùng BBR cho một kết nối cụ thể trong khi hệ thống mặc định là CUBIC. Cách làm đúng là gì? (Chọn 1)",
    "choices": [
      "Gọi TCP_NODELAY",
      "Đổi sysctl tcp_congestion_control",
      "Gọi setsockopt() với tùy chọn TCP_CONGESTION trên socket đó",
      "Gọi SO_PRIORITY với chuỗi 'bbr'"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-185",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 5",
    "topic": "tcp-congestion",
    "canonId": "c-508",
    "prompt": "Lượng dữ liệu tối đa sender được phép gửi mà chưa được ACK được xác định bởi giá trị nào? (Chọn 1)",
    "choices": [
      "Chỉ cwnd, còn rwnd chỉ dùng cho flow control",
      "min(cwnd, rwnd)",
      "max(cwnd, rwnd)",
      "cwnd + rwnd"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-186",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 6",
    "topic": "game-server",
    "canonId": "c-175",
    "prompt": "Mô hình phân chia theo phòng/trận (room-based) trong game server là gì? (Chọn 1)",
    "choices": [
      "Mọi trận dùng chung một state toàn cục",
      "Mỗi trận có state và game loop riêng",
      "Mỗi loại unit chạy trên một server riêng",
      "Mỗi người chơi có một server riêng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-187",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 7",
    "topic": "reliable-udp",
    "canonId": "c-227",
    "prompt": "Sender gửi các gói 1, 2, 3, 4, 5; gói 3 bị mất. Receiver dùng cumulative ACK (next expected) sẽ phản hồi gì khi nhận gói 4 và 5? (Chọn 1)",
    "choices": [
      "ACK 3 lặp lại hai lần (duplicate ACK)",
      "Không gửi ACK nào cho đến khi nhận được gói 3",
      "ACK 4 rồi ACK 5",
      "ACK 5 rồi ACK 6"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-188",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 8",
    "topic": "iouring-buffers",
    "canonId": "c-519",
    "prompt": "Một số nền tảng (Android, ChromeOS, một số container runtime) hạn chế io_uring và Linux 6.6 thêm sysctl kernel.io_uring_disabled. Lý do chính là gì? (Chọn 1)",
    "choices": [
      "Chỉ chạy được trên CPU x86, không hỗ trợ CPU ARM",
      "Không tương thích với ext4 và một số hệ thống file",
      "Bề mặt tấn công kernel lớn, từng có nhiều lỗ hổng",
      "Tốc độ chậm hơn epoll trên hầu hết mọi phần cứng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-189",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 9",
    "topic": "icmp-multicast",
    "canonId": "c-156",
    "prompt": "Client gửi UDP datagram tới port 9999 của server nhưng không có tiến trình nào bind port này. Server phản hồi thông điệp ICMP nào? (Chọn 1)",
    "choices": [
      "Type 3, Code 3 (Port Unreachable)",
      "Type 12, Code 0",
      "Type 3, Code 1",
      "Type 11, Code 0"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-190",
    "deck": "chuan",
    "sourceLabel": "Ngày 18 · Câu 10",
    "topic": "streaming-backpressure",
    "canonId": "c-579",
    "prompt": "Trong Kafka consumer, pause()/resume() được dùng như thế nào để tạo backpressure? (Chọn 1)",
    "choices": [
      "Tạm ngừng fetch nhưng vẫn gọi poll() đều đặn",
      "Đóng kết nối tới broker rồi mở lại khi xử lý kịp",
      "Xóa offset đã commit của partition đang bị dồn",
      "Yêu cầu producer ngừng gửi tới partition đó"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-527",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 1",
    "topic": "iouring-buffers",
    "canonId": "c-585",
    "prompt": "Slab allocator với các size class cố định có đặc điểm gì?",
    "choices": [
      "Loại bỏ hoàn toàn cả phân mảnh trong và phân mảnh ngoài",
      "Chỉ phục vụ được một kích thước duy nhất cho mọi yêu cầu",
      "Giảm phân mảnh ngoài nhưng vẫn có phân mảnh trong",
      "Cấp đúng số byte yêu cầu nên không có phân mảnh trong"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "bs-528",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 2",
    "topic": "soap-ws",
    "canonId": "c-586",
    "prompt": "Thành phần nào trong WSDL định nghĩa các kiểu dữ liệu được sử dụng trong thông điệp trao đổi?",
    "choices": [
      "types",
      "portType",
      "message",
      "binding"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-529",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 3",
    "topic": "ipc-zerocopy",
    "canonId": "c-587",
    "prompt": "Trong Java, cách tạo memory-mapped file là gì?",
    "choices": [
      "ByteBuffer.allocate(size).map(path)",
      "Files.readAllBytes(path).asMapped()",
      "new MappedFile(path, mode, size)",
      "FileChannel.map(mode, position, size)"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-530",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 4",
    "topic": "icmp-multicast",
    "canonId": "c-588",
    "prompt": "Trên Linux, tạo socket(AF_INET, SOCK_RAW, IPPROTO_ICMP) yêu cầu điều kiện gì?",
    "choices": [
      "Capability CAP_NET_RAW",
      "Capability CAP_NET_ADMIN",
      "Capability CAP_NET_BIND_SERVICE",
      "Capability CAP_SYS_RAWIO"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-531",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 5",
    "topic": "load-balancing",
    "canonId": "c-589",
    "prompt": "Vì sao dùng ngưỡng fall/rise thay vì đổi trạng thái backend ngay sau một lần kiểm tra?",
    "choices": [
      "Tránh đổi trạng thái liên tục vì lỗi thoáng qua",
      "Tăng tốc độ phát hiện một backend đã chết",
      "Đảm bảo mọi backend trong pool có cùng trọng số",
      "Giảm số kết nối TCP phải mở tới mỗi backend"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-532",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 6",
    "topic": "load-balancing",
    "canonId": "c-590",
    "prompt": "Load balancer tầng 7 (L7) có thể làm điều gì mà L4 không làm được?",
    "choices": [
      "Hoạt động mà không cần biết địa chỉ IP của backend",
      "Chuyển tiếp gói TCP với độ trễ thấp hơn hẳn",
      "Giảm số RTT của TCP handshake",
      "Định tuyến theo URL path, header hoặc cookie"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-533",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 7",
    "topic": "concurrency-async",
    "canonId": "c-514",
    "prompt": "Bài toán C10K đề cập đến thách thức gì?",
    "choices": [
      "Giữ 10.000 kết nối đồng thời trên một server",
      "Truyền các file lớn hơn 10 KB qua giao thức UDP",
      "Đạt 10.000 request/s trên một CPU core duy nhất",
      "Dùng hết 10.000 port khả dụng trên mỗi host"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-534",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 8",
    "topic": "streaming-backpressure",
    "canonId": "c-542",
    "prompt": "Mô hình pull-based trong streaming có đặc điểm gì?",
    "choices": [
      "Consumer chủ động yêu cầu dữ liệu khi sẵn sàng xử lý",
      "Dữ liệu chỉ được gửi theo lịch cố định",
      "Broker tự quyết định tốc độ cho mọi consumer",
      "Producer đẩy dữ liệu liên tục bất kể consumer"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-535",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 9",
    "topic": "icmp-multicast",
    "canonId": "c-591",
    "prompt": "Ứng dụng chỉ gửi dữ liệu multicast tới nhóm 239.1.1.1 có cần join nhóm đó không?",
    "choices": [
      "Có, nếu không join thì kernel từ chối sendto()",
      "Không, vì sendto() tự động join nhóm cho sender",
      "Có, vì router chỉ chấp nhận gói từ thành viên nhóm",
      "Không, chỉ phía nhận mới cần join nhóm"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "bs-536",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 10",
    "topic": "db-pool",
    "canonId": "c-592",
    "prompt": "Với HikariCP và driver hỗ trợ JDBC4, khuyến nghị về connectionTestQuery là gì?",
    "choices": [
      "Không đặt, để pool tự gọi Connection.isValid()",
      "Đặt bằng câu truy vấn đầu tiên của ứng dụng",
      "Luôn đặt SELECT 1 để chắc chắn kết nối hợp lệ",
      "Đặt câu truy vấn nặng để kiểm tra hiệu năng DB"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "bs-537",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 11",
    "topic": "game-server",
    "canonId": "c-593",
    "prompt": "Client prediction kết hợp server reconciliation hoạt động thế nào?",
    "choices": [
      "Server dự đoán input của client để gửi trước",
      "Client áp input ngay, rồi chỉnh lại theo state từ server",
      "Client chờ server xác nhận rồi mới hiển thị mọi input",
      "Client gửi state đã tính, server chấp nhận nguyên vẹn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "bs-538",
    "deck": "bo-sung",
    "sourceLabel": "Bổ sung (Ngân hàng LTM) · Câu 12",
    "topic": "email-protocols",
    "canonId": "c-594",
    "prompt": "Lệnh IDLE trong IMAP mang lại lợi ích gì?",
    "choices": [
      "Cho phép gửi thư đi trực tiếp qua IMAP",
      "Giảm kích thước của thư khi tải về",
      "Server chủ động báo khi có thư mới",
      "Tự động xóa các thư đã đọc trên server"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-191",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 1",
    "topic": "soap-ws",
    "canonId": "c-595",
    "prompt": "Kỹ thuật nào được dùng trong WS-Security để đảm bảo tính toàn vẹn (integrity) của thông điệp, giúp phát hiện nếu nội dung bị thay đổi trong quá trình truyền? (Chọn 1)",
    "choices": [
      "HTTP Basic Auth",
      "SOAP Header rỗng",
      "XML Signature",
      "XML Encryption"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-192",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 2",
    "topic": "db-pool",
    "canonId": "c-596",
    "prompt": "keepaliveTime trong pool (vd HikariCP) dùng để làm gì? (Chọn 1)",
    "choices": [
      "Giữ cho kết nối idle không bị NAT hoặc firewall cắt",
      "Giữ transaction mở lâu hơn để tránh rollback",
      "Gửi heartbeat từ DB về ứng dụng để báo trạng thái",
      "Kéo dài maxLifetime của kết nối đang được sử dụng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-193",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 3",
    "topic": "ipc-zerocopy",
    "canonId": "c-597",
    "prompt": "Tiến trình cha ghi dữ liệu vào pipe, tiến trình con đọc đến EOF; nhưng con không bao giờ nhận EOF và bị treo. Chọn các nhận định đúng. (Chọn 3 đáp án đúng)",
    "choices": [
      "Tăng dung lượng pipe bằng F_SETPIPE_SZ sẽ giải quyết tình trạng treo",
      "Mỗi tiến trình nên close() đầu pipe không dùng ngay sau fork()",
      "Con vẫn giữ đầu ghi của pipe (kế thừa sau fork) nên read() không trả về 0",
      "Cha phải close() đầu ghi khi gửi xong để con nhận EOF"
    ],
    "answer": [
      1,
      2,
      3
    ]
  },
  {
    "id": "chuan-194",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 4",
    "topic": "tls-security",
    "canonId": "c-598",
    "prompt": "Client TLS 1.3 gửi key_share cho X25519 nhưng server chỉ hỗ trợ P-256. Điều gì xảy ra? (Chọn 1)",
    "choices": [
      "Server gửi HelloRetryRequest nếu client hỗ trợ P-256",
      "Server vẫn dùng X25519 nhưng giảm độ dài khóa xuống",
      "Server tự chuyển kết nối xuống dùng TLS 1.2",
      "Server dùng trao đổi khóa RSA tĩnh để thay thế"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-195",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 5",
    "topic": "reliable-udp",
    "canonId": "c-599",
    "prompt": "Gói FIN kết thúc phiên cũng có thể bị mất. Thiết kế kết thúc phiên an toàn là gì? (Chọn 1)",
    "choices": [
      "Sender gửi lại FIN, receiver chờ thêm để ACK lại FIN trùng",
      "Receiver đóng phiên ngay khi nhận chunk có seq lớn nhất",
      "Hai bên tự đóng sau một khoảng thời gian cố định, không cần FIN",
      "Sender gửi FIN một lần rồi đóng socket ngay"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-196",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 6",
    "topic": "tcp-congestion",
    "canonId": "c-600",
    "prompt": "Log cwnd (MSS) theo từng RTT của TCP Reno: 1, 2, 4, 8, 16, 17, 18, 19, 20, 10, 11, 12. Nhận định nào đúng? (Chọn 1)",
    "choices": [
      "ssthresh ban đầu của kết nối này bằng 8 MSS",
      "Slow start kết thúc do có một gói bị mất tại cwnd = 16",
      "Tại cwnd = 20 xảy ra timeout nên cwnd giảm còn 10",
      "Tại cwnd = 20 có 3 duplicate ACK nên cwnd giảm còn 10"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-197",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 7",
    "topic": "rmi",
    "canonId": "c-601",
    "prompt": "Exception nào được ném ra khi client cố gắng lookup() một tên chưa từng được bind trên Registry? (Chọn 1)",
    "choices": [
      "ClassNotFoundException",
      "AccessException",
      "UnmarshalException",
      "NotBoundException"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": "chuan-198",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 8",
    "topic": "rmi",
    "canonId": "c-602",
    "prompt": "Trong mô hình RMI, đối tượng phía client dùng để đại diện cho đối tượng từ xa và chuyển tiếp lời gọi qua mạng được gọi là gì? (Chọn 1)",
    "choices": [
      "Proxy Registry",
      "Stub",
      "Skeleton",
      "Remote Loader"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": "chuan-199",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 9",
    "topic": "reliable-udp",
    "canonId": "c-603",
    "prompt": "RTO đặt quá nhỏ so với RTT thực tế gây ra những hệ quả nào? (Chọn 2 đáp án đúng)",
    "choices": [
      "Retransmit giả (spurious retransmission), lãng phí băng thông",
      "Giảm độ trễ đầu cuối mà không có tác dụng phụ",
      "Receiver nhận nhiều gói trùng lặp hơn",
      "Phục hồi chậm khi gói bị mất thật"
    ],
    "answer": [
      0,
      2
    ]
  },
  {
    "id": "chuan-200",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 10",
    "topic": "tcp-congestion",
    "canonId": "c-604",
    "prompt": "ECN giúp TCP xử lý nghẽn như thế nào? (Chọn 1)",
    "choices": [
      "Router tăng TTL của gói để báo hiệu nghẽn",
      "Router gửi ICMP Source Quench để sender giảm tốc",
      "Router đánh dấu CE vào gói thay vì drop gói",
      "Receiver tự giảm rwnd khi thấy RTT tăng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-201",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 11",
    "topic": "dht-p2p",
    "canonId": "c-605",
    "prompt": "Trong Mainline DHT, vì sao announce_peer phải kèm token nhận được từ get_peers?",
    "choices": [
      "Để node tự động republish dữ liệu theo định kỳ",
      "Để mã hóa danh sách peer trả về cho người hỏi",
      "Để xác nhận bên announce thật sự ở địa chỉ IP đó",
      "Để tính khoảng cách XOR giữa hai node chính xác hơn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": "chuan-202",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 12",
    "topic": "streaming-backpressure",
    "canonId": "c-606",
    "prompt": "Trong pipeline socket → parse → ghi DB, thành phần nào đóng vai trò producer?",
    "choices": [
      "Thread đọc socket đưa message vào hàng đợi đầu tiên",
      "Worker parse đưa kết quả vào hàng đợi ghi DB",
      "Hàng đợi tự sinh dữ liệu cho stage sau",
      "Thread ghi DB là producer duy nhất của hệ thống"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": "chuan-203",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 13",
    "topic": "icmp-multicast",
    "canonId": "c-607",
    "prompt": "Paris traceroute được thiết kế để khắc phục vấn đề nào của traceroute cổ điển?",
    "choices": [
      "Load balancer đưa các probe đi đường khác nhau, tạo ra link giả",
      "Traceroute cổ điển không hỗ trợ IPv6 nên cần thêm probe ICMPv6",
      "Traceroute cổ điển không đo được RTT nên cần bổ sung timestamp vào probe",
      "Router không trả Time Exceeded khi TTL = 0 nên cần Record Route để thay thế"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": "chuan-204",
    "deck": "chuan",
    "sourceLabel": "Bộ Chuẩn (Cập nhật) · Câu 14",
    "topic": "rmi",
    "canonId": "c-608",
    "prompt": "Lợi ích chính của RMI Activation Framework so với việc luôn giữ mọi remote object chạy thường trực là gì?",
    "choices": [
      "Tiết kiệm tài nguyên vì đối tượng chỉ được tạo khi có yêu cầu",
      "Giúp RMI hoạt động được trên các ngôn ngữ lập trình khác ngoài Java",
      "Giúp loại bỏ hoàn toàn nhu cầu định nghĩa Remote interface",
      "Tăng gấp đôi tốc độ mạng giữa client và server một cách mặc định"
    ],
    "answer": [
      0
    ]
  }
];
