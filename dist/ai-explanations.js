window.AI_EXPLANATIONS = {
  "c-001": {
    "choices": [
      "UDS hướng kết nối truyền full-duplex hai chiều, còn anonymous pipe chỉ truyền một chiều.",
      "SCM_RIGHTS dùng gửi file descriptor qua sendmsg/recvmsg của UDS, pipe không hỗ trợ.",
      "Mọi tiến trình có quyền truy cập file socket đều nối được UDS, không giới hạn cha–con.",
      "Server UDS dùng listen()/accept() tiếp nhận nhiều client kết nối đồng thời như TCP."
    ],
    "tip": "Pipe: 1 chiều cha–con; UDS: 2 chiều, nhiều client, truyền FD qua SCM_RIGHTS."
  },
  "c-002": {
    "choices": [
      "Direct buffer lại ưu tiên ghi thẳng ra socket nhờ tránh copy qua mảng tạm trên heap.",
      "Kích thước direct buffer do capacity quyết định, không cố định nhỏ hơn heap buffer.",
      "Cấp phát native tốn chi phí zeroing và chờ Cleaner/GC thu hồi, nên cần pooling tái dùng.",
      "Direct buffer cấp phát được nhiều lần, nhưng tạo liên tục dễ gây OOM native memory."
    ],
    "tip": "Direct buffer I/O nhanh nhưng cấp/hủy đắt đỏ → luôn tái dùng hoặc pool như Netty."
  },
  "c-003": {
    "choices": [
      "28.800.000 ms là đúng 8 giờ idle timeout, không phải dấu hiệu hết dung lượng đĩa.",
      "28.800.000 ms = 8 giờ (wait_timeout MySQL); đặt maxLifetime ngắn hơn và bật keepalive.",
      "Lỗi xảy ra do socket bị DB đóng sau 8 giờ rảnh, không phải rò bộ nhớ driver JDBC.",
      "Sự cố sau cuối tuần rảnh khớp với idle timeout, không liên quan đổi IP hay DNS DB."
    ],
    "tip": "28.800.000 ms = 8 giờ = wait_timeout MySQL → đặt maxLifetime nhỏ hơn 8h."
  },
  "c-004": {
    "choices": [
      "IP hash vốn dùng để giữ sticky session theo IP nguồn chứ không làm mất session.",
      "Phép băm IP chạy O(1) rất nhẹ, không tốn CPU hơn thuật toán least connections.",
      "IP hash làm việc ở tầng L4 trên IP header nên chạy bình thường với cả HTTPS.",
      "Nhiều client sau NAT/proxy/CGNAT dùng chung một IP công cộng bị dồn vào một backend."
    ],
    "tip": "IP hash dính bẫy NAT/proxy: nghìn user chung 1 IP công cộng dồn hết vào 1 server."
  },
  "c-005": {
    "choices": [
      "Gửi CONNECTION_CLOSE frame là cơ chế đóng kết nối tường minh chuẩn RFC 9000.",
      "Kết nối QUIC tự hủy khi không có lưu lượng qua lại quá thời gian idle timeout.",
      "Stateless reset giúp endpoint mất trạng thái báo cho đầu kia biết kết nối đã chết.",
      "QUIC chạy trên UDP và không dùng cờ FIN 4 bước mức kết nối như giao thức TCP."
    ],
    "tip": "3 cách đóng QUIC: CONNECTION_CLOSE (chủ động), Idle timeout (rảnh), Stateless reset."
  },
  "c-006": {
    "choices": [
      "ACK frame QUIC chứa nhiều ACK range hơn SACK và có ACK Delay giúp tính RTT chuẩn.",
      "ACK frame của QUIC vẫn được mã hóa bảo vệ cùng phần payload của gói tin QUIC.",
      "QUIC xác nhận theo packet number tăng đơn điệu chứ không đếm theo byte như TCP.",
      "ACK frame chỉ phản hồi mất gói và RTT, không thay thế bộ điều khiển tắc nghẽn."
    ],
    "tip": "QUIC ACK: không giới hạn 3–4 block SACK, thêm ACK Delay trừ trễ tính RTT."
  },
  "c-007": {
    "choices": [
      "Tăng số consumer không cứu được message nằm trong RAM khi tiến trình bị crash.",
      "Gọi peek() trên queue trong RAM vẫn mất sạch dữ liệu nếu node sập giữa chừng.",
      "Queue bền vững giữ message khi crash, commit sau khi xong và idempotent tránh lặp.",
      "Biến static nằm trong RAM tiến trình nên cũng mất hoàn toàn khi ứng dụng crash."
    ],
    "tip": "At-least-once: Queue bền vững + Ack sau khi xử lý + Consumer idempotent."
  },
  "c-008": {
    "choices": [
      "80 gói bị hụt 10 lần (BDP = 100 Mbps × 0,08 s = 8 Mbit; mỗi gói 10 kbit → 800).",
      "BDP = (100×10^6 × 0,08) ÷ (1250 × 8) = 800 gói để lấp đầy đường truyền.",
      "400 gói chỉ tận dụng được một nửa băng thông do mới bằng một nửa giá trị BDP.",
      "8000 gói vượt gấp 10 lần BDP thực tế do nhầm đơn vị băng thông hoặc mili-giây."
    ],
    "tip": "Window = BDP ÷ kích thước gói = (100M × 0,08) ÷ (1250 × 8) = 800 gói."
  },
  "c-009": {
    "choices": [
      "limitRate giới hạn theo số lượng phần tử in-flight, không giới hạn tốc độ theo giây.",
      "limitRate(100) yêu cầu 100 phần tử đầu rồi nạp thêm theo lô (mặc định 75%) khi tiêu thụ.",
      "Toán tử này điều tiết backpressure cho subscriber, không giới hạn số subscriber.",
      "limitRate dùng cơ chế request(n) điều tiết nguồn phát chứ không drop phần tử."
    ],
    "tip": "limitRate(100) = giới hạn số phần tử đang chờ (count), nạp tiếp khi tiêu thụ ~75%."
  },
  "c-010": {
    "choices": [
      "JDBC driver không áp đặt giới hạn cứng 50 kết nối cho mỗi tiến trình JVM.",
      "Quá nhiều kết nối gây tranh chấp CPU, disk, lock và context switch làm latency tăng.",
      "Số kết nối cao không làm bộ phân tích cú pháp SQL phân tích sai câu truy vấn.",
      "Kích thước connection pool không tự động tắt hay thay đổi chế độ autoCommit."
    ],
    "tip": "Pool quá to không làm DB nhanh hơn: CPU/disk/lock bão hòa, context switch tăng vọt."
  },
  "c-011": {
    "choices": [
      "Buffer đọc trong Java do mảng byte[] hoặc ByteBuffer ứng dụng tự cấp phát riêng.",
      "Số kết nối chờ accept tối đa do tham số backlog của hàm listen() quyết định.",
      "SO_RCVBUF quy định kích thước bộ đệm nhận của socket trong nhân hệ điều hành.",
      "Thời gian chờ tối đa của lệnh recv() được điều khiển bởi tùy chọn SO_RCVTIMEO."
    ],
    "tip": "SO_RCVBUF = kích thước Receive Buffer trong kernel (quyết định rwnd TCP)."
  },
  "c-012": {
    "choices": [
      "QUIC DATAGRAM (RFC 9221) gửi dữ liệu vị trí không cần tin cậy và không truyền lại.",
      "Dùng stream riêng cho chat giúp mất gói ở luồng này không chặn dữ liệu luồng khác.",
      "Mở kết nối QUIC mới cho từng tin chat gây lãng phí handshake và tài nguyên mạng.",
      "Dồn tất cả vào một stream gây head-of-line blocking: mất gói vị trí làm nghẽn chat."
    ],
    "tip": "QUIC trong game: vị trí dùng DATAGRAM (không retransmit), chat dùng stream riêng."
  },
  "c-013": {
    "choices": [
      "Tải tuần tự từ một peer biến P2P thành client-server, chậm và dễ đứt gãy nguồn.",
      "Tải song song và ưu tiên chunk hiếm (rarest-first) giúp tối ưu băng thông toàn mạng.",
      "Kiểm tra hash từng chunk ngay khi nhận giúp phát hiện và chặn peer gửi dữ liệu hỏng.",
      "Announce sau khi có chunk giúp peer chia sẻ ngược lại cho người khác tăng tốc tải."
    ],
    "tip": "BitTorrent chuẩn: song song + rarest-first + verify hash từng mảnh + announce."
  },
  "c-014": {
    "choices": [
      "Bỏ trống 1 slot hoặc dùng chỉ số tăng liên tục để phân biệt đầy (tail−head=N) và rỗng.",
      "Kiểm tra null tại head dễ lỗi nếu buffer lưu kiểu primitive hoặc không xóa slot cũ.",
      "Nếu coi head == tail là đầy thì không còn điều kiện biểu diễn trạng thái buffer rỗng.",
      "Thêm khóa đồng bộ chỉ tránh race condition chứ không phân biệt được đầy với rỗng."
    ],
    "tip": "Ring buffer không count: chừa 1 slot trống hoặc giữ index tăng liên tục không modulo."
  },
  "c-015": {
    "choices": [
      "Báo giảm tốc vì đầy bộ đệm là chức năng của flow control (rwnd), không phải NACK.",
      "Đóng phiên truyền sau gói cuối dùng cơ chế FIN/CLOSE chứ không dùng gói NACK.",
      "NACK cho phép receiver báo ngay số seq bị thiếu để sender truyền lại không cần đợi RTO.",
      "NACK do receiver gửi báo mất gói, không phải sender dùng để hủy gói đã gửi."
    ],
    "tip": "NACK = Negative ACK: bên nhận báo thiếu seq nào → bên gửi bù ngay khỏi chờ timeout."
  },
  "c-016": {
    "choices": [
      "Kết hợp retry budget, backoff + jitter, load shedding và circuit breaker cắt bão retry.",
      "Giảm timeout xuống 10 ms khiến request bình thường cũng timeout và kích hoạt retry.",
      "Tăng số lần retry khi hệ thống đang chậm càng nhân rộng lưu lượng gây sập dây chuyền.",
      "Tắt hẳn timeout làm client treo vĩnh viễn, nhanh chóng cạn kiệt thread và kết nối."
    ],
    "tip": "Chống bão retry: backoff + jitter, giới hạn retry budget, load shedding, circuit breaker."
  },
  "c-017": {
    "choices": [
      "IMAP mới là giao thức hỗ trợ quản lý cây thư mục trên server, POP3 chỉ tải hộp thư.",
      "Cả IMAP và POP3 đều dùng để nhận/đọc thư; gửi thư là nhiệm vụ của giao thức SMTP.",
      "IMAP đồng bộ mailbox/trạng thái trên server; POP3 thường tải thư về cục bộ rồi xóa.",
      "Cả POP3 và IMAP gốc đều không mã hóa mặc định, phải bật thêm SSL/TLS hoặc STARTTLS."
    ],
    "tip": "IMAP: đồng bộ nhiều thiết bị trên server; POP3: kéo thư về một máy."
  },
  "c-018": {
    "choices": [
      "TCP checksum chỉ phát hiện lỗi bit vật lý và dễ bị kẻ MITM tính lại sau khi sửa gói.",
      "Chứng chỉ server không tự động bị thu hồi chỉ vì gói ClientHello bị chỉnh sửa.",
      "Finished ký toàn bộ transcript và TLS 1.3 gắn sentinel vào ServerHello.random chống hạ cấp.",
      "Thời gian handshake thay đổi tự nhiên theo mạng, không dùng để phát hiện MITM hạ cấp."
    ],
    "tip": "Chống hạ cấp TLS 1.3: Finished check transcript + sentinel trong ServerHello.random."
  },
  "c-019": {
    "choices": [
      "JIT chỉ cache biến đọc trong thanh ghi chứ không xóa vòng lặp; System.gc() vô tác dụng.",
      "Thiếu happens-before khiến worker đọc giá trị cache cũ; dùng volatile để thấy cập nhật.",
      "AtomicBoolean đảm bảo memory visibility tương đương volatile cho cờ điều khiển dừng.",
      "Worker đang block ở accept()/read() không kiểm tra cờ; phải đóng socket để đánh thức."
    ],
    "tip": "Dừng worker: cờ volatile/AtomicBoolean để thấy giá trị + đóng socket để thoát blocking."
  },
  "c-020": {
    "choices": [
      "UDDI chỉ là danh bạ đăng ký và tra cứu dịch vụ, không tự kiểm tra hay sửa lỗi WSDL.",
      "Client sinh stub từ WSDL cũ sẽ đóng gói sai cấu trúc dữ liệu gây lỗi lúc chạy.",
      "Server kiểm tra XML không khớp schema trong WSDL cũ sẽ trả về lỗi SOAP Fault.",
      "Đối tác tích hợp theo bản hợp đồng WSDL lỗi thời sẽ gặp lỗi tương thích giao diện."
    ],
    "tip": "WSDL lệch code: client sai stub, server bắn SOAP Fault, đối tác gãy; UDDI không tự sửa."
  },
  "c-021": {
    "choices": [
      "TLS 1.3 mã hóa phần lớn handshake sau ServerHello, bao gồm cả Certificate của server.",
      "TLS 1.3 đã loại bỏ hoàn toàn trao đổi khóa RSA tĩnh để bắt buộc Forward Secrecy.",
      "Phiên bản thật của TLS 1.3 được thỏa thuận qua extension supported_versions mới.",
      "TLS 1.3 bỏ ChangeCipherSpec khỏi quy trình chuyển khóa (chỉ giữ tùy chọn tương thích)."
    ],
    "tip": "TLS 1.3: mã hóa Certificate, chọn version qua supported_versions, bỏ RSA tĩnh & CCS."
  },
  "c-022": {
    "choices": [
      "TreeMap không thread-safe, nhiều worker đọc/ghi đồng thời dễ gây lỗi hoặc hỏng cấu trúc.",
      "LinkedHashMap không an toàn đa luồng khi nhiều thread cùng cập nhật bảng session.",
      "Khóa String bất biến không bảo vệ được cấu trúc nội bộ HashMap khi ghi song song.",
      "ConcurrentHashMap hỗ trợ đọc/ghi đồng thời an toàn và hiệu năng cao bằng khóa phân đoạn."
    ],
    "tip": "Đọc/ghi session đa luồng trong Java → luôn chọn ConcurrentHashMap."
  },
  "c-023": {
    "choices": [
      "ICMPv4 nằm trực tiếp trong phần dữ liệu của IP datagram với trường Protocol = 1.",
      "ICMP không đóng gói qua UDP; port 7 là dịch vụ Echo Protocol riêng trên TCP/UDP.",
      "Giá trị Protocol = 6 trong IPv4 header là giao thức TCP, không phải ICMPv4.",
      "ICMP là giao thức điều khiển tầng mạng, không chạy bên trong TCP segment."
    ],
    "tip": "ICMPv4 chạy thẳng trên IP với Protocol = 1 (TCP là 6, UDP là 17)."
  },
  "c-024": {
    "choices": [
      "UDS cục bộ trên Linux không dựa vào chứng chỉ TLS để định danh tiến trình qua SO_PEERCRED.",
      "Đường dẫn file socket đầu kia lấy bằng getpeername(), không phải tùy chọn SO_PEERCRED.",
      "SO_PEERCRED trả về thông tin định danh tiến trình chứ không đếm số byte truyền nhận.",
      "SO_PEERCRED trên Linux trả về struct ucred gồm PID, UID và GID được kernel xác thực."
    ],
    "tip": "SO_PEERCRED = Peer Credentials (PID, UID, GID của tiến trình đầu kia trên UDS)."
  },
  "c-025": {
    "choices": [
      "Tăng pool DB lên 10.000 sẽ làm quá tải CPU, lock và bộ nhớ khiến database sập ngay.",
      "Virtual thread chạy được JDBC bình thường, điểm nghẽn nằm ở giới hạn DB pool.",
      "Tắt connectionTimeout làm 10.000 thread treo vô hạn gây tràn bộ nhớ ứng dụng.",
      "Dùng Semaphore/backpressure giới hạn đồng thời theo sức chứa pool và đặt timeout hợp lý."
    ],
    "tip": "Virtual thread nhiều nhưng DB pool nhỏ → dùng Semaphore giới hạn concurrency theo pool."
  },
  "c-026": {
    "choices": [
      "QUIC gộp bắt tay giao vận và TLS 1.3 nên tốn 1 RTT; TCP + TLS 1.3 tốn tuần tự 2 RTT.",
      "QUIC nhanh hơn TCP + TLS 1.3 một vòng RTT khi thiết lập kết nối mới hoàn toàn.",
      "TCP + TLS 1.3 cần 1 RTT cho TCP SYN/ACK rồi thêm 1 RTT cho TLS, tổng là 2 RTT.",
      "0-RTT của QUIC chỉ dùng khi nối lại phiên cũ (PSK), kết nối mới hoàn toàn vẫn mất 1 RTT."
    ],
    "tip": "Kết nối mới: QUIC = 1 RTT (gộp), TCP + TLS 1.3 = 2 RTT (1 TCP + 1 TLS)."
  },
  "c-027": {
    "choices": [
      "Unprivileged ICMP socket chỉ cho gửi Echo Request/Reply, không cho tự tạo Time Exceeded.",
      "Khác SOCK_RAW, recv() trên SOCK_DGRAM IPPROTO_ICMP được kernel bóc bỏ IPv4 header.",
      "Chỉ mở được nếu GID thuộc net.ipv4.ping_group_range và kernel tự quản lý ICMP Identifier.",
      "Kernel tự động tính toán và điền trường ICMP checksum cho gói tin gửi đi."
    ],
    "tip": "Ping không cần root: thuộc net.ipv4.ping_group_range + kernel tự gán Identifier."
  },
  "c-028": {
    "choices": [
      "Kafka hoặc broker bền vững giúp đệm đợt burst gấp 5 lần an toàn mà không mất log.",
      "Giới hạn dung lượng buffer trong RAM từng service để tránh bị OOM khi tải tăng vọt.",
      "Thiết bị retry kèm exponential backoff và jitter tránh dội bom lưu lượng đồng loạt.",
      "Buffer bộ nhớ không giới hạn sẽ ngốn sạch RAM gây sập OOM gateway khi burst kéo dài."
    ],
    "tip": "Hấp thụ burst IoT: Broker bền vững + Bound buffer RAM + Backoff có jitter."
  },
  "c-029": {
    "choices": [
      "Nhân Linux 2.6 là thời kỳ xuất hiện epoll và Linux AIO cũ, chưa có io_uring.",
      "Nhân Linux 4.4 là bản LTS cũ phát hành trước khi giao diện io_uring ra đời.",
      "io_uring chính thức được hợp nhất vào nhân Linux từ phiên bản 5.1 (năm 2019).",
      "Nhân Linux 6.8 mới hơn rất nhiều so với cột mốc ra mắt lần đầu của io_uring."
    ],
    "tip": "io_uring = Linux kernel 5.1 (2019), dùng chung 2 ring SQ/CQ."
  },
  "c-030": {
    "choices": [
      "Validation giúp pool phát hiện ngay kết nối trỏ tới node cũ đã chết để tạo kết nối mới.",
      "Đặt maxLifetime hợp lý giúp xoay vòng kết nối định kỳ thay thế các socket cũ.",
      "Giảm networkaddress.cache.ttl giúp JVM sớm phân giải được IP của node primary mới.",
      "Tăng connectionTimeout lên 10 phút chỉ làm ứng dụng treo dài vì node cũ đã failover."
    ],
    "tip": "Failover DB nhanh: Validation loại socket chết + maxLifetime xoay vòng + giảm DNS TTL."
  },
  "c-031": {
    "choices": [
      "Client nội suy chỉ che lấp trễ mạng nhỏ chứ không bù được việc server tụt nhịp tick.",
      "Tick 80 ms vượt ngân sách 50 ms (20 Hz) gây trễ dồn; cần đo phân phối và chia nhỏ việc.",
      "Server không tự động ngắt bớt người chơi khi một tick xử lý bị quá ngân sách 50 ms.",
      "Tăng lên 60 Hz giảm ngân sách còn 16,7 ms khiến tình trạng nghẽn 80 ms càng tệ hơn."
    ],
    "tip": "Tick 20 Hz = 50 ms/tick; lố 80 ms gây catch-up → profile p95/p99 & time-slicing."
  },
  "c-032": {
    "choices": [
      "Dùng offer() không chặn và setAutoRead(false) để TCP window đẩy backpressure về client.",
      "Gọi put() làm đứng hẳn I/O event loop, đóng băng toàn bộ các kết nối chung thread.",
      "Tăng hàng đợi không giới hạn khiến RAM phình to và gây sập OOM khi worker chậm.",
      "Bỏ qua message gây mất dữ liệu âm thầm khi hàng đợi worker đang quá tải."
    ],
    "tip": "Event loop không được block: queue đầy → offer() + setAutoRead(false)."
  },
  "c-033": {
    "choices": [
      "SOAP không tự động mã hóa toàn bộ thông điệp bằng AES-256 làm tăng gấp đôi kích thước.",
      "SOAP chỉ tham chiếu file WSDL khi thiết kế/sinh mã, không nhúng cả WSDL vào mỗi gói.",
      "Thẻ XML đóng mở (Envelope, Header, Body) và namespace làm SOAP nặng hơn JSON nhiều.",
      "REST API truyền dữ liệu có cấu trúc bình thường bằng JSON, XML hoặc Protobuf."
    ],
    "tip": "SOAP nặng hơn REST/JSON chủ yếu vì overhead thẻ XML lồng nhau và namespace."
  },
  "c-034": {
    "choices": [
      "RMI Registry chỉ dùng để tra cứu stub, không tự động khóa lời gọi hàm trên server.",
      "Nhiều luồng RMI chạy song song trên cùng remote object sẽ gây race condition lệch dữ liệu.",
      "Mặc định các client dùng chung một remote object trên server, không tạo bản sao riêng.",
      "RMI Activation không tự sinh activation group mới cho từng client kết nối tới."
    ],
    "tip": "RMI xử lý đa luồng trên cùng 1 remote object → trạng thái chung phải synchronized."
  },
  "c-035": {
    "choices": [
      "Dùng chung một lock không giải quyết được queue đầy mà còn tăng nguy cơ deadlock.",
      "Tăng số thread B và C vẫn bị kẹt cứng một khi cả Q1 và Q2 đều đã đầy chỗ.",
      "PriorityBlockingQueue không giới hạn dung lượng (dễ OOM) và không sửa vòng deadlock.",
      "Vòng phản hồi bounded queue + put() gây deadlock khi đầy; dùng offer hoặc kênh riêng."
    ],
    "tip": "Vòng phản hồi giữa 2 bounded queue + put() = deadlock → tránh put() chặn trong vòng."
  },
  "c-036": {
    "choices": [
      "Kiểm tra isReady() và gắn setOnReadyHandler để chỉ gọi onNext() khi transport sẵn sàng.",
      "Gọi onNext() liên tục không tự drop mà dồn vào buffer nội bộ dẫn tới tràn RAM.",
      "Tăng deadline chỉ kéo dài thời gian chờ timeout, không điều tiết được luồng gửi.",
      "Chuyển sang unary call phá vỡ kiến trúc server streaming của bài toán."
    ],
    "tip": "gRPC streaming backpressure: check isReady() + đăng ký setOnReadyHandler()."
  },
  "c-037": {
    "choices": [
      "Byte Java có dấu (-128..127) làm sai thứ tự XOR; cần ép unsigned (& 0xFF hoặc BigInteger).",
      "SHA-1 vẫn là hàm băm chuẩn trong Kademlia (như Mainline DHT), lỗi nằm ở chỗ so sánh.",
      "Tăng kích thước k-bucket lên 100 không sửa được lỗi sai logic so sánh khoảng cách XOR.",
      "Lỗi hội tụ sai bất kể key là bug so sánh byte có dấu cục bộ, không phải do UDP mất gói."
    ],
    "tip": "Khoảng cách XOR Kademlia bằng byte[] Java → luôn dùng & 0xFF hoặc BigInteger(1, b)."
  },
  "c-038": {
    "choices": [
      "MAP_PRIVATE dùng copy-on-write và không ghi thay đổi ra file gốc; MAP_SHARED mới ghi file.",
      "Tăng RAM không giúp dữ liệu trong page cache an toàn khi xảy ra mất điện.",
      "Kernel ghi dirty page xuống đĩa lười; phải gọi msync(MS_SYNC) hoặc force() khi commit.",
      "munmap() chỉ hủy ánh xạ địa chỉ ảo, không đảm bảo đồng bộ dữ liệu xuống đĩa ngay."
    ],
    "tip": "mmap MAP_SHARED chỉ ghi vào page cache → mất điện bay mất nếu thiếu msync(MS_SYNC)."
  },
  "c-039": {
    "choices": [
      "Thứ tự các dòng header trong email là tự do, Content-Type không cố định ở dòng đầu.",
      "Tên header MIME không phân biệt hoa thường và phải unfold dòng gập trước khi phân tích.",
      "Cấu trúc multipart thường lồng nhau (alternative trong mixed) nên cần parser đệ quy.",
      "Mỗi phần text có thể dùng charset riêng ngoài UTF-8 nên phải đọc tham số charset."
    ],
    "tip": "MIME parser: header không phân biệt hoa thường + unfold + đệ quy multipart + charset."
  },
  "c-040": {
    "choices": [
      "Ngược lại: Reno mới vào fast recovery, còn Tahoe hạ cwnd về 1 MSS chạy lại slow start.",
      "Khi nhận 3 dup ACK, Reno hạ cwnd một nửa vào fast recovery; Tahoe đặt cwnd về 1 MSS.",
      "Tahoe vẫn có cơ chế fast retransmit khi gặp 3 dup ACK, nó chỉ thiếu fast recovery.",
      "Reno giảm cwnd xuống một nửa (bằng ssthresh) chứ không giữ nguyên cwnd khi gặp 3 dup ACK."
    ],
    "tip": "3 dup ACK: Tahoe tụt thẳng về 1 MSS; Reno giảm nửa cwnd rồi chạy Fast Recovery."
  },
  "c-041": {
    "choices": [
      "Lưu session vào kho dùng chung (Redis) để mọi backend đều xử lý được khi scale-in.",
      "Tắt autoscale làm hệ thống mất khả năng tự co giãn theo tải thực tế.",
      "Kéo dài tuổi thọ cookie sticky không cứu được session lưu trong RAM của node đã bị xóa.",
      "IP hash vẫn làm rớt session của client nếu backend đích bị gỡ bỏ lúc scale-in."
    ],
    "tip": "Muốn autoscale không rớt phiên → tách session ra Redis/kho chung thay vì giữ ở RAM."
  },
  "c-042": {
    "choices": [
      "MAIL FROM và header From không bắt buộc giống hệt nhau (thường khác ở mail hệ thống).",
      "Ngược lại: MAIL FROM mới dùng cho bounce/SPF, còn header From hiển thị cho người đọc.",
      "MAIL FROM là lệnh của giao thức gửi thư SMTP, không thuộc về giao thức nhận thư IMAP.",
      "MAIL FROM là phong bì SMTP (cho bounce, SPF); header From nằm trong thư để hiển thị."
    ],
    "tip": "MAIL FROM = phong bì ngoài (bounce, SPF); From = tiêu đề trong thư (người dùng đọc)."
  },
  "c-043": {
    "choices": [
      "Chạy SELECT 1 trước mọi lần borrow kể cả vừa dùng vài ms trước gây lãng phí RTT tới DB.",
      "Tạo kết nối không giới hạn khi pool cạn sẽ làm quá tải và đánh sập database.",
      "Chỉ validate kết nối khi đã idle đủ lâu để tiết kiệm RTT, bỏ qua nếu vừa dùng gần đây.",
      "Đặt thời hạn chờ (connectionTimeout) và báo lỗi rõ ràng thay vì để thread treo vô hạn."
    ],
    "tip": "Borrow từ pool: chỉ validate khi idle đủ lâu + luôn có timeout để fail-fast."
  },
  "c-044": {
    "choices": [
      "Spin loop tốn rất nhiều CPU chứ không tiết kiệm CPU, đổi lại cho latency cực thấp.",
      "Busy-wait cho độ trễ thấp nhất nhưng ngốn 100% một CPU core ngay cả khi không có dữ liệu.",
      "Spin có độ trễ thấp hơn hẳn so với ngủ chờ futex vì không tốn context switch kernel.",
      "Spin kiểm tra tail không tự chống mất dữ liệu nếu producer ghi đè ring buffer quá tốc độ."
    ],
    "tip": "Spin loop (busy-wait): latency siêu thấp ↔ đốt 100% một CPU core kể cả lúc rảnh."
  },
  "c-045": {
    "choices": [
      "Hàng đợi giới hạn giữa các stage giúp chặn phình RAM và truyền tín hiệu nghẽn ngược dòng.",
      "Hàng đợi không giới hạn tại decode cắt đứt backpressure và gây tràn RAM khi enrich chậm.",
      "Ngừng đọc socket khi queue đầu đầy giúp TCP flow control hãm tốc độ gửi của client.",
      "Dùng Semaphore giới hạn số call API đồng thời ở enrich để tránh sập dịch vụ ngoài."
    ],
    "tip": "Pipeline backpressure: Bounded queue + ngừng đọc socket + Semaphore tại stage chậm."
  },
  "c-046": {
    "choices": [
      "Một L7 proxy trung tâm thành nút cổ chai, SPOF và bắt traffic toàn cầu đi vòng.",
      "DNS GSLB trả IP theo vị trí địa lý và health check của từng region.",
      "Anycast quảng bá cùng 1 IP ở nhiều nơi để BGP tự định tuyến client tới điểm gần nhất.",
      "DNS TTL càng dài càng khiến client cache IP chết lâu hơn, làm failover chậm đi."
    ],
    "tip": "Cân bằng tải toàn cầu: DNS GSLB + Anycast/BGP; tránh SPOF proxy đơn & TTL quá dài."
  },
  "c-047": {
    "choices": [
      "copy() mới tạo bản sao dữ liệu độc lập; slice() không cấp phát và copy mảng byte mới.",
      "slice() giữ nguyên dữ liệu trong khoảng cắt của buffer gốc chứ không tạo buffer rỗng.",
      "slice() không giải phóng buffer khỏi pool; trên Netty ByteBuf còn dùng chung refCount.",
      "slice() tạo một view dùng chung vùng nhớ nền (zero-copy) với bộ con trỏ vị trí riêng."
    ],
    "tip": "slice() = view zero-copy (chung bộ nhớ, riêng con trỏ); copy() mới nhân bản vùng nhớ."
  },
  "c-048": {
    "choices": [
      "Pool bọc connection bằng proxy nên close() không ngắt kết nối TCP vật lý tới DB.",
      "close() trên HikariCP trả kết nối về trạng thái idle trong pool để tái sử dụng.",
      "Gọi close() chỉ trả một kết nối đang mượn về pool chứ không hủy cả connection pool.",
      "Kết nối vẫn khỏe sau khi reset trạng thái sẽ được giữ lại dùng tiếp, không bị loại bỏ."
    ],
    "tip": "connection.close() trên pool = trả lại vào kho (return), không phải đóng TCP thật."
  },
  "c-049": {
    "choices": [
      "Pacing chỉ giãn thời điểm gửi gói tin, không làm thay đổi kích thước header của gói TCP.",
      "Giãn đều gói theo cwnd/RTT tránh micro-burst làm tràn buffer router/receiver và mất gói.",
      "Pacing không loại bỏ cơ chế ACK; receiver vẫn phản hồi ACK theo chuẩn TCP.",
      "Pacing điều tiết tốc độ phát gói, không liên quan độ dài trường sequence number."
    ],
    "tip": "TCP pacing = chia đều gói theo cwnd/RTT → tránh micro-burst tràn buffer router."
  },
  "c-050": {
    "choices": [
      "Dùng custom RMISocketFactory với SSL/TLS để mã hóa toàn bộ lưu lượng RMI qua Internet.",
      "Tắt SecurityManager không mã hóa được dữ liệu mà còn làm giảm an toàn thực thi.",
      "Mở codebase trỏ tới mọi URL tạo lỗ hổng nạp mã độc từ xa (remote code execution).",
      "Mở công khai cổng 1099 không giới hạn IP làm tăng bề mặt tấn công qua Internet."
    ],
    "tip": "Bảo mật RMI qua Internet → custom RMISocketFactory bọc SSL/TLS."
  },
  "c-051": {
    "choices": [
      "Tăng CPU/RAM cho một LB đơn lẻ vẫn chết toàn hệ thống nếu máy chủ đó hỏng phần cứng.",
      "Dùng cặp active-passive (VRRP/VIP trôi) hoặc nhiều LB sau DNS/Anycast/ECMP để dự phòng.",
      "Sticky session chỉ giữ phiên tới cùng backend, không tạo dự phòng cho chính LB.",
      "Giảm số backend không giúp LB tránh được lỗi phần cứng hay sự cố mạng đơn điểm."
    ],
    "tip": "Chống SPOF cho LB: cặp Active-Passive (VRRP/keepalived) hoặc nhiều LB (Anycast/ECMP)."
  },
  "c-052": {
    "choices": [
      "Truststore thiếu Root/Intermediate CA hoặc server gửi thiếu chuỗi → không dựng được path.",
      "Lỗi không khớp cipher suite báo handshake_failure, không phải lỗi PKIX path building.",
      "Không khớp phiên bản TLS báo protocol_version, không gây lỗi dựng chuỗi chứng chỉ.",
      "Firewall chặn port 443 gây timeout hoặc connection refused trước khi trao đổi cert."
    ],
    "tip": "PKIX path building failed = thiếu mắt xích CA hoặc Root CA trong truststore."
  },
  "c-053": {
    "choices": [
      "ChaCha20 dùng khóa 256-bit ngang AES-256, không dài hơn.",
      "Là mã hóa đối xứng AEAD nên vẫn phải trao đổi khóa (như ECDHE) khi handshake.",
      "Dùng phép toán ARX đơn giản, chạy nhanh bằng phần mềm khi CPU thiếu tăng tốc AES-NI.",
      "ChaCha20-Poly1305 vẫn bắt buộc mỗi record có một nonce duy nhất để đảm bảo an toàn."
    ],
    "tip": "Mobile thiếu AES-NI → ưu tiên ChaCha20-Poly1305 vì nhẹ CPU và tiết kiệm pin."
  },
  "c-054": {
    "choices": [
      "Envelope là thẻ gốc bắt buộc bao bọc toàn bộ thông điệp XML của SOAP.",
      "Body là phần tử bắt buộc chứa payload nghiệp vụ chính của request hoặc response.",
      "Fault nằm trong Body, chuyên dùng mang mã lỗi và mô tả sự cố khi xử lý SOAP.",
      "Header trong SOAP chỉ là tùy chọn (optional), không bắt buộc phải luôn có mặt."
    ],
    "tip": "SOAP = Envelope bọc ngoài, Header tùy chọn, Body bắt buộc, lỗi nhét vào Fault."
  },
  "c-055": {
    "choices": [
      "FTP dùng để truyền tải tệp tin, không phải giao thức vận chuyển phổ biến của SOAP.",
      "Telnet dùng cho phiên dòng lệnh từ xa, không dùng để gọi dịch vụ SOAP.",
      "HTTP/HTTPS phổ biến nhất cho SOAP vì qua firewall cổng 80/443 dễ và hợp request-response.",
      "SNMP dùng để giám sát thiết bị mạng, không dùng để truyền thông điệp SOAP."
    ],
    "tip": "SOAP chạy trên nền HTTP POST (cổng 80/443) để đi xuyên firewall dễ dàng."
  },
  "c-056": {
    "choices": [
      "Năng lực CPU core và I/O đĩa của DB quyết định mức đồng thời tối ưu trước khi nghẽn.",
      "Tổng maxPoolSize các instance cộng lại không được vượt giới hạn kết nối của DB.",
      "Số user đã đăng ký không truy vấn đồng thời cùng lúc nên không quyết định cỡ pool.",
      "Thời gian giữ kết nối càng lâu thì cùng tải req/s cần nhiều slot hơn theo Little's Law."
    ],
    "tip": "Cỡ DB pool phụ thuộc CPU/I/O DB, số app instance nhân lên và thời gian giữ kết nối."
  },
  "c-057": {
    "choices": [
      "Khi thêm/bớt node, chỉ khoảng K/N key lân cận trên vòng hash phải di chuyển.",
      "Client chỉ cần danh sách node trên vòng hash là tự tính được node phụ trách key.",
      "Consistent hashing thuần dễ lệch tải khi ít node, thực tế vẫn cần thêm vnode.",
      "Consistent hashing chỉ giải quyết phân vùng/định tuyến, không thay thế replication."
    ],
    "tip": "Vòng consistent hashing: đổi node chỉ xê dịch key kế cận, không cần bảng trung tâm."
  },
  "c-058": {
    "choices": [
      "Server cấp PSK qua NewSessionTicket sau phiên đầu, lần sau gửi lại để rút gọn handshake.",
      "Server không bao giờ gửi hay lưu private key của mình lên phía client.",
      "Gửi lại toàn bộ certificate chain là full handshake, không phải session resumption.",
      "Dùng chung khóa cho mọi client sẽ phá vỡ hoàn toàn tính bí mật giữa các phiên."
    ],
    "tip": "TLS 1.3 gộp session ID & ticket thành PSK trong NewSessionTicket (1-RTT/0-RTT)."
  },
  "c-059": {
    "choices": [
      "SecurityManager chỉ kiểm tra và cấp quyền bảo mật cho mã chạy từ xa, không nạp class.",
      "RMIClassLoader chuyên tải động bytecode từ URL khai báo trong thuộc tính codebase.",
      "UnicastRemoteObject dùng để export remote object nhận lời gọi qua TCP, không tải class.",
      "Naming chỉ cung cấp bind/lookup để tra cứu tên dịch vụ trên RMI Registry."
    ],
    "tip": "Nạp động class từ codebase trong RMI là việc của RMIClassLoader."
  },
  "c-060": {
    "choices": [
      "Submit không link không ràng buộc thứ tự, kernel có thể chạy fsync trước write.",
      "Kernel có thể xử lý các SQE bất đồng bộ ngoài thứ tự submit (out-of-order).",
      "Cờ IOSQE_IO_LINK buộc kernel chỉ chạy SQE kế tiếp (fsync) sau khi write thành công.",
      "Chờ CQE của write xong ở user space rồi mới submit fsync đảm bảo đúng tuần tự."
    ],
    "tip": "io_uring thứ tự write→fsync: dùng IOSQE_IO_LINK hoặc đợi CQE write xong mới submit."
  },
  "c-061": {
    "choices": [
      "Phải dựng chuỗi tin cậy tới trust anchor hợp lệ và xác minh chữ ký từng cấp.",
      "Chỉ cần khóa đạt chuẩn tối thiểu (như RSA ≥ 2048 bit), không cần kích thước lớn nhất.",
      "Phải kiểm tra hạn dùng (notBefore/notAfter) và trạng thái thu hồi qua CRL/OCSP.",
      "Tên miền kết nối phải khớp SAN và EKU phải cho phép mục đích serverAuth."
    ],
    "tip": "Kiểm tra cert server: Chuỗi tin cậy + Hạn/Thu hồi + Khớp SAN & EKU serverAuth."
  },
  "c-062": {
    "choices": [
      "Chạy truy vấn nặng liên tục trên /health sẽ làm sập DB và gây timeout hàng loạt.",
      "Health check gọi tần suất cao nên cần phản hồi cực nhanh, nhẹ và có timeout ngắn.",
      "Phải phản ánh đúng readiness thực tế (đang boot hay drain phải báo not ready).",
      "Nên giới hạn truy cập nội bộ và ẩn chi tiết nhạy cảm để tránh lộ cấu trúc hệ thống."
    ],
    "tip": "/health phải nhanh, nhẹ, báo đúng trạng thái drain/ready và kín thông tin nội bộ."
  },
  "c-063": {
    "choices": [
      "Chord luôn đảm bảo lookup đúng chỉ cần con trỏ successor chính xác, không phụ thuộc finger.",
      "Finger table cũ chỉ làm bước nhảy kém tối ưu chứ không dẫn tới sai node đích.",
      "Con trỏ successor đúng đảm bảo tiến về phía trước theo vòng định danh, không lặp vô hạn.",
      "Lookup vẫn tới đúng node nhờ successor, chỉ tốn thêm hop tới khi fix_fingers chạy xong."
    ],
    "tip": "Chord: successor giữ ĐÚNG ĐẮN, finger table chỉ để NHANH (cũ thì tốn thêm hop)."
  },
  "c-064": {
    "choices": [
      "WS-Policy chỉ khai báo chính sách, không tự đảm bảo truyền tin hay mã hóa.",
      "UDDI và WSDL chỉ phục vụ đăng ký và mô tả giao diện dịch vụ, không xử lý bảo mật/tin cậy.",
      "HTTPS chỉ bảo mật kênh hop-by-hop, không đảm bảo thứ tự hay chữ ký ở tầng message.",
      "WS-ReliableMessaging lo tin cậy/thứ tự, WS-Addressing định tuyến, WS-Security ký/mã hóa."
    ],
    "tip": "Bộ 3 SOAP: Tin cậy=ReliableMessaging, Định tuyến=Addressing, Ký/Mã=Security."
  },
  "c-065": {
    "choices": [
      "Ring buffer là mảng kích thước cố định, chỉ số đọc/ghi quay vòng từ cuối về đầu.",
      "Danh sách liên kết cấp phát node rời rạc theo từng phần tử, không phải ring buffer.",
      "Mảng tự nhân đôi kích thước khi đầy là dynamic array (ArrayList/vector), không cố định.",
      "Bảng băm lưu cặp key-value theo hàm hash, không phải bộ đệm vòng FIFO cố định."
    ],
    "tip": "Ring buffer = bộ đệm cố định quay vòng con trỏ head/tail, tránh cấp phát mới."
  },
  "c-066": {
    "choices": [
      "Phiên bản OS phía client không phản ánh tình trạng cấp phát bộ nhớ của server.",
      "Theo dõi lượng bộ nhớ đã cấp so với đang dùng giúp đo hiệu suất và phát hiện rò rỉ pool.",
      "Số huge allocation vượt cỡ cho thấy buffer lọt ra ngoài pool, dễ gây tăng RAM/GC.",
      "Số core CPU của client không liên quan đến bộ nhớ buffer pool trên server."
    ],
    "tip": "Giám sát buffer pool server: đo tỷ lệ đang dùng/đã cấp và số ca huge allocation lọt ngoài."
  },
  "c-067": {
    "choices": [
      "Gom nhiều I/O nhỏ qua ring chia sẻ giúp giảm mạnh chi phí syscall và context switch.",
      "Tận dụng hàng đợi sâu song song của NVMe cho I/O file bất đồng bộ hiệu năng cao.",
      "Đọc 1 file nhỏ lúc khởi động thì chi phí dựng ring không đáng so với read() thường.",
      "Cho phép xử lý đồng nhất cả network socket lẫn file I/O trong một event loop chung."
    ],
    "tip": "io_uring tỏa sáng khi: nhiều I/O nhỏ giảm syscall, NVMe queue sâu, gộp file + socket."
  },
  "c-068": {
    "choices": [
      "wsimport/wsdl2java chỉ sinh mã nguồn tĩnh lúc build, không mã hóa gói tin lúc chạy.",
      "Các công cụ này đọc file WSDL để sinh tự động stub client và skeleton server.",
      "Chúng không tự động đăng ký dịch vụ lên UDDI registry.",
      "Chúng sinh code (như Java) từ WSDL chứ không chuyển WSDL sang JSON Schema."
    ],
    "tip": "wsimport / wsdl2java = đọc hợp đồng WSDL → đẻ code stub/skeleton tự động."
  },
  "c-069": {
    "choices": [
      "Thoát ngay khi nhận SIGTERM sẽ làm đứt ngang các request đang xử lý dở.",
      "Nhận SIGTERM → báo not ready để LB rút khỏi pool → xử lý nốt request dở rồi mới thoát.",
      "Tắt health check mà vẫn mở nhận request mới dễ gây lỗi hoặc mất gói trong lúc dừng.",
      "Tự khởi động lại không phải cách tắt an toàn khi deploy hoặc thu hẹp backend."
    ],
    "tip": "Graceful shutdown: SIGTERM → báo not-ready → đợi LB rút + drain xong → mới exit."
  },
  "c-070": {
    "choices": [
      "CoDel đo thời gian gói nằm trong queue (sojourn time) vượt target suốt một interval.",
      "Đếm số gói cố định là cách của tail-drop cũ, không đo được độ trễ thực theo băng thông.",
      "CoDel chạy cục bộ ngay tại queue của router/NIC, không dựa vào báo cáo mất gói từ sender.",
      "Kích thước gói vượt MTU là vấn đề phân mảnh IP, không phải tiêu chí drop của CoDel."
    ],
    "tip": "CoDel chống bufferbloat bằng thời gian chờ trong queue (sojourn time > target suốt interval)."
  },
  "c-071": {
    "choices": [
      "Receiver Go-Back-N thường hủy gói out-of-order và chỉ gửi ACK tích lũy, không buffer.",
      "Receiver Selective Repeat cần bộ đệm giữ các gói đến sớm (out-of-order) chờ gói mất.",
      "Selective Repeat chỉ gửi lại đúng gói mất nên tốn ÍT băng thông hơn Go-Back-N.",
      "Go-Back-N chỉ cần một timer cho gói chưa ACK cũ nhất, timeout là gửi lại cả cửa sổ."
    ],
    "tip": "GBN: receiver không buffer, 1 timer gói cũ nhất; SR: receiver có buffer, retransmit ít."
  },
  "c-072": {
    "choices": [
      "Đối tượng coroutine Python không có phương thức .run() để tự khởi chạy.",
      "Event loop chỉ có run_until_complete/run_forever, không có phương thức .forever(main).",
      "Từ Python 3.7+, asyncio.run(main()) là cách chuẩn chạy coroutine gốc và tự dọn loop.",
      "Truyền coroutine vào Thread chỉ tạo object coroutine chứ không chạy trên event loop."
    ],
    "tip": "Chạy entrypoint Python asyncio từ Python 3.7+ luôn dùng asyncio.run(main())."
  },
  "c-073": {
    "choices": [
      "Major fault phải đọc dữ liệu từ đĩa; minor fault trang đã có sẵn trong page cache RAM.",
      "Major và minor page fault là cơ chế phân cấp theo I/O đĩa, không phân theo 32/64-bit.",
      "Minor page fault xảy ra bình thường rất nhanh để map page cache, không làm crash tiến trình.",
      "Chi phí chênh lệch rất lớn vì major fault tốn I/O đĩa chậm gấp hàng nghìn lần minor fault."
    ],
    "tip": "Major fault = mất công đọc ĐĨA; Minor fault = có sẵn trong RAM, chỉ map lại page table."
  },
  "c-074": {
    "choices": [
      "Đóng mở socket liên tục sau mỗi lần gửi làm mất port/trạng thái chứ không tạo timeout.",
      "receive() chỉ trả về độ dài gói nhận được khi có dữ liệu, không trả về 0 khi hết giờ.",
      "Tạo DatagramPacket kích thước 0 vẫn bị receive() chặn chờ gói đến chứ không thoát ngay.",
      "Gọi setSoTimeout(ms) giới hạn thời gian chặn và bắt SocketTimeoutException để gửi lại."
    ],
    "tip": "Reliable UDP trong Java: dùng socket.setSoTimeout(ms) + catch SocketTimeoutException."
  },
  "c-075": {
    "choices": [
      "Nhận 3 dupACK: ssthresh = cwnd ÷ 2 = 10, cwnd = ssthresh + 3 = 13, vào fast recovery.",
      "Đặt cwnd = 1 và vào slow start là phản ứng khi xảy ra RTO timeout, không phải 3 dupACK.",
      "ssthresh phải giảm còn nửa cwnd (10), không giữ nguyên 20 hay nhảy thẳng sang avoidance.",
      "Khi nhận 3 dupACK, TCP Reno cộng thêm 3 MSS (cwnd = 13) và vào fast recovery, không slow start."
    ],
    "tip": "Reno gặp 3 dupACK: ssthresh = cwnd÷2, cwnd = ssthresh + 3, vào Fast Recovery."
  },
  "c-076": {
    "choices": [
      "Có kết nối idle là trạng thái bình thường và khỏe mạnh của pool khi lưu lượng chưa đầy.",
      "Tạo kết nối mới diễn ra bình thường lúc mở app hoặc khi xoay vòng maxLifetime.",
      "Active nhỏ hơn maximumPoolSize nghĩa là pool vẫn còn dư slot, hoàn toàn không có sự cố.",
      "Pending > 0 kéo dài hoặc connection timeout tăng báo hiệu pool đã cạn và gây nghẽn."
    ],
    "tip": "Cảnh báo DB pool khi có thread phải chờ (pending > 0 lâu) hoặc tăng connection timeout."
  },
  "c-077": {
    "choices": [
      "Ghi thẳng vào file gốc và chia sẻ cho tiến trình khác là hành vi của cờ MAP_SHARED.",
      "Cơ chế copy-on-write tạo trang bản sao riêng, không ghi về file và tiến trình khác không thấy.",
      "MAP_PRIVATE vẫn cho ghi bình thường nếu vùng ánh xạ có PROT_WRITE, không báo EPERM.",
      "Dữ liệu thay đổi trên vùng MAP_PRIVATE bị hủy khi munmap(), không bao giờ ghi xuống file."
    ],
    "tip": "MAP_PRIVATE = Copy-on-Write (sửa riêng mình thấy, file gốc trên đĩa vẫn nguyên vẹn)."
  },
  "c-078": {
    "choices": [
      "Web Service Data Layer là tên sai, WSDL là ngôn ngữ mô tả dịch vụ chứ không phải tầng dữ liệu.",
      "WSDL viết tắt của Web Services Description Language, chuẩn XML mô tả hợp đồng dịch vụ.",
      "Web Standard Definition Language là tên bịa đặt, không phải chuẩn của SOAP Web Service.",
      "Danh bạ dịch vụ là chức năng của UDDI, không phải tên mở rộng của từ khóa WSDL."
    ],
    "tip": "WSDL = Web Services Description Language (ngôn ngữ XML mô tả hợp đồng SOAP)."
  },
  "c-079": {
    "choices": [
      "Driver JDBC được nạp và JIT tối ưu theo vòng đời ứng dụng, không biên dịch lại mỗi kết nối.",
      "Mỗi kết nối mới tốn RTT thiết lập TCP handshake và có thể thêm các lượt TLS handshake.",
      "DB phải xác thực tài khoản và cấp tài nguyên session (như PostgreSQL fork backend process).",
      "Kết nối tới DB chỉ mở phiên làm việc, tuyệt đối không tạo lại cấu trúc bảng schema."
    ],
    "tip": "Mở DB connection tốn: TCP/TLS handshake + xác thực & cấp phát session/process ở DB."
  },
  "c-080": {
    "choices": [
      "Server cần nạp keystore chứa chứng chỉ/khóa riêng vào KeyManagerFactory cho SSLContext.",
      "Cần giới hạn giao thức bằng setEnabledProtocols chỉ giữ TLSv1.3 và TLSv1.2 để an toàn.",
      "setNeedClientAuth(true) là bật mTLS bắt client nộp cert, không bắt buộc cho HTTPS thường.",
      "SSLServerSocket dùng I/O blocking nên phải giao mỗi kết nối cho thread/pool riêng xử lý."
    ],
    "tip": "SSLServerSocket chuẩn: KeyManagerFactory + chỉ bật TLS 1.2/1.3 + mỗi client 1 thread."
  },
  "c-081": {
    "choices": [
      "143 và 110 là port mặc định dạng thuần (hoặc nâng cấp STARTTLS) của IMAP và POP3.",
      "IMAPS dùng cổng 993 và POP3S dùng cổng 995 cho chế độ TLS ngầm định ngay từ đầu.",
      "465 và 587 là các cổng chuẩn dành cho giao thức gửi mail SMTP (SMTPS/Submission).",
      "443 và 8443 là các cổng gắn với giao thức web HTTPS, không phải giao thức nhận thư."
    ],
    "tip": "Nhận thư TLS ngầm: IMAPS = 993, POP3S = 995 (còn thuần/STARTTLS là 143 và 110)."
  },
  "c-082": {
    "choices": [
      "Round-robin ngẫu nhiên khiến cùng một user nhảy qua lại giữa bản cũ và mới mỗi request.",
      "Least connections chia tải theo kết nối rảnh, không gắn cố định user vào một phiên bản.",
      "DNS TTL ngắn thiếu chính xác tỷ lệ 5% và bị ISP/client cache làm user đổi bản bất ngờ.",
      "Hash user ID hoặc cookie chia đúng 5% và giữ cố định người dùng luôn ở một phiên bản."
    ],
    "tip": "Canary giữ ổn định cho từng user: định tuyến theo hash user ID hoặc cookie."
  },
  "c-083": {
    "choices": [
      "RMI tiên phong mô hình đối tượng phân tán trên Java, mở đường cho EJB, Web Services, RPC.",
      "RMI ra đời từ JDK 1.1 rất lâu trước REST và gRPC hiện đại, không phải ra đời sau.",
      "Ngày nay RMI đã phần lớn bị thay thế bởi REST/gRPC, không phải chưa từng bị thay thế.",
      "RMI là giao tiếp gọi phương thức từ xa qua mạng giữa các JVM, không chỉ chạy cục bộ."
    ],
    "tip": "RMI là middleware hướng đối tượng tiên phong từ JDK 1.1, đặt nền móng cho EJB và RPC."
  },
  "c-084": {
    "choices": [
      "Tăng tuyến tính đều trước và sau điểm mất gói là đặc trưng của AIMD/TCP Reno, không phải CUBIC.",
      "CUBIC dùng hàm bậc ba: tăng chậm dần gần Wmax (concave) rồi tăng nhanh dần vượt Wmax (convex).",
      "Nếu giữ nguyên vĩnh viễn ở Wmax, TCP sẽ không bao giờ dò được băng thông mới tăng thêm.",
      "Sau Wmax, CUBIC chủ động tăng tốc độ mở cửa sổ để thăm dò băng thông chứ không tự giảm dần."
    ],
    "tip": "Đồ thị CUBIC hình chữ S quanh Wmax: gần Wmax tăng chậm (lõm), vượt Wmax tăng nhanh (lồi)."
  },
  "c-085": {
    "choices": [
      "DMARC chỉ kiểm tra xác thực nguồn gửi và khai báo chính sách, không mã hóa nội dung thư.",
      "DMARC không thay thế mà dựa trên kết quả kiểm tra có sẵn của SPF và DKIM.",
      "DMARC không liên quan đến kiểm tra dung lượng hay kích thước bức thư gửi đi.",
      "DMARC đòi hỏi SPF/DKIM khớp domain header From (alignment), kèm chính sách và báo cáo."
    ],
    "tip": "DMARC = Alignment domain From với SPF/DKIM + chính sách (none/quarantine/reject) + report."
  },
  "c-086": {
    "choices": [
      "Theo dõi độ dài queue và queueing delay cho thấy hàng đợi có bị phình hay ổn định dưới tải.",
      "Tăng dần producer giúp tìm điểm bão hòa và kiểm chứng backpressure kích hoạt đúng lúc.",
      "Chỉ đo khi tải thấp sẽ không bao giờ chạm ngưỡng để kiểm tra cơ chế flow control.",
      "Bỏ qua số lượng message bị drop sẽ làm sai lệch hoàn toàn đánh giá độ tin cậy pipeline."
    ],
    "tip": "Test pipeline flow control: tăng tải tới ngưỡng bão hòa + soi độ dài queue/delay theo thời gian."
  },
  "c-087": {
    "choices": [
      "Mọi thread đều kẹt ở future.get() chờ subtask nằm trong chính pool đang cạn thread.",
      "Tăng queue vô hạn không giúp ích vì không còn thread rảnh nào để lấy subtask ra chạy.",
      "Tách pool riêng cho subtask hoặc dùng CompletableFuture bất đồng bộ sẽ hết khóa thread cha.",
      "Thêm synchronized chỉ tăng tranh chấp khóa, không giải phóng thread đang bị block chờ."
    ],
    "tip": "Cùng pool gọi task lồng nhau + .get() = thread starvation deadlock (tách pool hoặc async)."
  },
  "c-088": {
    "choices": [
      "time.sleep(1) chặn cứng toàn bộ OS thread của event loop khiến mọi coroutine bị treo theo.",
      "Gọi asyncio.sleep(1) thiếu await chỉ tạo object coroutine chưa chạy nên không hề ngủ.",
      "threading.Event().wait(1) là lệnh block thread đồng bộ, làm đứng cả event loop asyncio.",
      "await asyncio.sleep(1) tạm dừng coroutine hiện tại và trả quyền điều khiển về event loop."
    ],
    "tip": "Ngủ không chặn trong asyncio bắt buộc viết: await asyncio.sleep(...)."
  },
  "c-089": {
    "choices": [
      "Gom batch thường làm tăng độ trễ các message đầu lô vì phải đợi gom đủ trước khi ghi.",
      "Không giới hạn thời gian chờ khiến message đến lúc tải thấp bị ngâm quá lâu trong bộ đệm.",
      "Batch tăng throughput rõ rệt nhờ chia đều chi phí network RTT, SQL và fsync cho cả lô.",
      "Phải kết hợp flush theo cả ngưỡng kích thước lô lẫn thời gian chờ tối đa (batch size + linger)."
    ],
    "tip": "Batch DB = tăng throughput, nhớ đặt 2 van xả: đủ kích thước HOẶC hết giờ chờ."
  },
  "c-090": {
    "choices": [
      "Buffer và vẽ hết 1.000 msg/s sẽ làm nghẽn RAM và giật lag trình duyệt vô ích.",
      "Trình duyệt thường chạy ở 60–120 Hz, không thể render có nghĩa ở mức 1.000 fps.",
      "Chặn cảm biến làm hỏng luồng dữ liệu thời gian thực hoặc làm treo thiết bị thu thập.",
      "Lấy mẫu/throttle mỗi 100 ms khớp tần suất 10 lần/s, giảm tải 100 lần mà vẫn cập nhật đều."
    ],
    "tip": "Nguồn 1000/s, UI cần 10/s → sample/throttle mỗi 100 ms (1000 ÷ 10)."
  },
  "c-091": {
    "choices": [
      "Các response ngắn kết thúc trước khi BBR kịp thăm dò hết băng thông nên ít khác biệt.",
      "Dữ liệu chỉ vài chục KB nên tcp_rmem 64 MB không bao giờ dùng tới, chỉ gây tốn RAM.",
      "IW10 cho phép gửi ngay ~14,6 KB trong RTT đầu tiên sau handshake, giảm số vòng đợi.",
      "Keep-alive và HTTP/2 tái sử dụng kết nối, tránh lặp lại handshake và slow start."
    ],
    "tip": "Response ngắn phụ thuộc số RTT → dùng IW10 + giữ kết nối (Keep-Alive / HTTP/2)."
  },
  "c-092": {
    "choices": [
      "2 là kết quả tính sai đơn vị thời gian (nhầm 20 ms thành 0,002 s).",
      "50 là kết quả chia ngược 1000 ÷ 20 thay vì áp dụng phép nhân của định luật Little.",
      "Theo Little's Law: L = λ × W = 1000 req/s × 0,02 s = 20 kết nối active trung bình.",
      "1000 là tốc độ req/s (λ), chưa nhân với thời gian giữ kết nối W = 0,02 s."
    ],
    "tip": "Little's Law: L = λ × W (đổi ms sang giây: 1000 × 0,02 = 20)."
  },
  "c-093": {
    "choices": [
      "RMIClassLoader chỉ tải bytecode từ codebase, không dùng để mã hóa kênh truyền socket.",
      "ObjectOutputStream chỉ tuần tự hóa dữ liệu thành byte, không tạo kênh bảo mật TLS.",
      "NamingContext là thành phần tra cứu tên của JNDI/CORBA, không phụ trách socket vận chuyển.",
      "Thay RMISocketFactory (như SslRMIClientSocketFactory) cho phép RMI chạy qua SSL/TLS."
    ],
    "tip": "Đổi socket thường thành TLS trong RMI → thay bằng SslRMIClient/ServerSocketFactory."
  },
  "c-094": {
    "choices": [
      "Shared-memory ring buffer SPSC kèm sequence number cho IPC lock-free nhanh nhất cùng host.",
      "TCP loopback vẫn đi qua kernel network stack và copy buffer, trễ hơn nhiều lần shared memory.",
      "Căn chỉnh theo cache line tránh false sharing làm vô hiệu hóa cache L1/L2 giữa hai core.",
      "Cần heartbeat và check gap sequence để phát hiện consumer chết hoặc bị ghi đè dữ liệu."
    ],
    "tip": "IPC siêu nhanh cùng host: Shared memory SPSC + né false sharing + heartbeat/check gap."
  },
  "c-095": {
    "choices": [
      "Mail server không dùng một IP cố định chung, phải tra động theo từng domain người nhận.",
      "MTA tra bản ghi DNS MX theo độ ưu tiên nhỏ nhất trước, không có mới fallback sang A/AAAA.",
      "WHOIS chỉ lưu thông tin chủ sở hữu tên miền, không dùng để định tuyến chuyển tiếp email.",
      "Email liên miền chạy qua TCP/IP unicast trên Internet, không phát broadcast nội bộ."
    ],
    "tip": "Tìm server nhận mail: Tra DNS bản ghi MX ưu tiên trước → không có mới fallback A/AAAA."
  },
  "c-096": {
    "choices": [
      "Tạo mới ring buffer io_uring là nhiệm vụ của syscall io_uring_setup().",
      "Đăng ký sẵn file descriptor và buffer cố định là nhiệm vụ của io_uring_register().",
      "io_uring_enter() vừa báo kernel xử lý SQE đã nạp, vừa có thể chờ tối thiểu CQE trả về.",
      "Đóng instance io_uring được thực hiện bằng syscall close() thông thường trên fd của ring."
    ],
    "tip": "Setup=tạo ring, Register=đăng ký fd/buffer, Enter=đẩy SQE & chờ CQE."
  },
  "c-097": {
    "choices": [
      "i / N tính ra số vòng đã quay chứ không phải vị trí chỉ số slot trong bộ đệm.",
      "Khi N = 2^k, phép bitwise i & (N − 1) thay thế nhanh cho i % N chỉ trong 1 chu kỳ CPU.",
      "i × N làm chỉ số vượt hẳn ra ngoài phạm vi [0, N − 1] của ring buffer.",
      "Dịch phải i >> N làm mất các bit thấp, không trả về vị trí slot quay vòng hợp lệ."
    ],
    "tip": "Ring cỡ lũy thừa 2: thay phép chia dư i % N chậm chạp bằng bitwise i & (N − 1)."
  },
  "c-098": {
    "choices": [
      "Cần nén hay sửa nội dung buộc user space phải đọc byte nên không đi đường tắt kernel được.",
      "Gửi file tĩnh lớn HTTP không mã hóa là kịch bản chuẩn phát huy tối đa zero-copy sendfile.",
      "Mã hóa TLS ở user space (không dùng kTLS) buộc phải copy dữ liệu lên user space để mã hóa.",
      "File quá nhỏ khiến chi phí syscall/thiết lập lấn át lợi ích tiết kiệm copy của sendfile."
    ],
    "tip": "sendfile thuần bó tay khi user space phải chạm vào byte (nén, TLS thường) hoặc file tí hon."
  },
  "c-099": {
    "choices": [
      "Gom batch giúp tăng throughput lên rõ rệt chứ không làm giảm throughput.",
      "Độ bền chống mất dữ liệu phụ thuộc vào acks và retries, không phải do gom batch.",
      "Số partition phụ thuộc thiết kế song song của topic/consumer, không giảm nhờ linger/batch.",
      "Tăng batch.size và linger.ms gom nhiều tin giúp tăng throughput nhưng tăng độ trễ từng tin."
    ],
    "tip": "Kafka tăng batch.size + linger.ms = đổi Latency cao hơn lấy Throughput to hơn."
  },
  "c-100": {
    "choices": [
      "Gửi ping ICMP định kỳ là active health check (chủ động thăm dò), không phải passive.",
      "Kiểm tra cấu hình lúc khởi động LB chỉ là bước validate config một lần lúc start.",
      "Passive health check dựa vào lỗi/timeout của chính traffic thật để tạm rút backend hỏng.",
      "Backend tự tắt khi quá tải là cơ chế tự vệ của server, không phải health check từ LB."
    ],
    "tip": "Passive health check = LB soi lỗi ngay trên traffic thật của user, không ping dò thêm."
  },
  "c-101": {
    "choices": [
      "NORM là NACK-Oriented Reliable Multicast (RFC 5740), dùng NACK + FEC truyền multicast tin cậy.",
      "NORM là giao thức truyền dữ liệu tin cậy đầu-cuối, không phải giao thức định tuyến liên AS.",
      "TCP (IP protocol 6) chỉ chạy unicast 1-1, không có phiên bản TCP cho multicast.",
      "Quản lý thành viên nhóm multicast trên IPv6 là nhiệm vụ của giao thức MLD, không phải NORM."
    ],
    "tip": "NORM = NACK-Oriented Reliable Multicast (dùng NACK tránh bão ACK + mã sửa lỗi FEC)."
  },
  "c-102": {
    "choices": [
      "SSH luôn chạy ổn định trên giao thức TCP, không tự chuyển sang UDP khi gửi file lớn.",
      "TTL giảm đúng 1 đơn vị mỗi hop đi qua, hoàn toàn không phụ thuộc kích thước gói tin lớn/nhỏ.",
      "Gói DF=1 vượt MTU bị drop, firewall chặn ICMP Fragmentation Needed gây PMTUD black hole.",
      "Gói TCP bật cờ DF=1 nên router trung gian không được phân mảnh, không thể ghép sai offset."
    ],
    "tip": "Lệnh ngắn OK, scp lớn treo = PMTUD black hole (firewall chặn ICMP Fragmentation Needed)."
  },
  "c-103": {
    "choices": [
      "UDS chạy trong bộ nhớ kernel nên không mất gói, đúng thứ tự và giữ ranh giới message.",
      "Không mất gói hay đảo thứ tự như UDP qua IP vì dữ liệu truyền nội bộ trong kernel.",
      "Không bảo toàn ranh giới là đặc tính của SOCK_STREAM, không phải SOCK_DGRAM.",
      "SOCK_DGRAM vẫn gửi trực tiếp bằng sendto() tới đích mà không cần gọi connect()."
    ],
    "tip": "UDS SOCK_DGRAM chạy trong kernel: giữ ranh giới datagram, tin cậy như pipe."
  },
  "c-104": {
    "choices": [
      "Định tuyến DHT vẫn dựa theo khoảng cách XOR trên không gian khóa, không theo IP.",
      "Gắn node ID từ hash IP công cộng giúp chặn kẻ xấu tự chọn ID vây key mục tiêu.",
      "Vượt NAT là việc của hole punching hay UPnP, không phải mục đích của BEP 42.",
      "Node ID luôn công khai để các peer khác kiểm chứng tính hợp lệ theo IP nguồn."
    ],
    "tip": "BEP 42 = băm IP ra node ID để chống tấn công Sybil/Eclipse vây khóa DHT."
  },
  "c-105": {
    "choices": [
      "Tác vụ CPU-bound không nhả CPU để unmount nên 8 core vẫn chỉ chạy song song 8 luồng.",
      "Tạo thêm virtual thread không đẻ thêm core vật lý để tăng năng lực tính toán.",
      "Virtual thread vẫn cần carrier thread và lập lịch CPU, không giảm thời gian tính.",
      "Virtual thread vẫn chạy tác vụ CPU-bound bình thường, chỉ là không giúp tăng tốc."
    ],
    "tip": "Virtual thread chỉ mạnh khi chờ I/O; CPU-bound vẫn bị trần số core khóa chặt."
  },
  "c-106": {
    "choices": [
      "Telnet không bảo mật, không có cấu trúc dịch vụ và không thay được SOAP.",
      "SOAP Header chỉ chứa metadata điều khiển, không hết phình ~33% do Base64.",
      "Nén ZIP cả Envelope vẫn tốn chi phí Base64 encode/decode trước và sau khi nén.",
      "MTOM/XOP tách dữ liệu nhị phân thô sang phần MIME đính kèm, tránh phình Base64."
    ],
    "tip": "SOAP truyền file nhị phân lớn hãy dùng MTOM/XOP để bỏ gánh nặng Base64."
  },
  "c-107": {
    "choices": [
      "Chứng chỉ X.509 gắn public key với tên miền và chữ ký CA để client xác thực.",
      "Private key của server luôn giữ bí mật tuyệt đối, không bao giờ nằm trong cert.",
      "Khóa phiên đối xứng được thỏa thuận động khi handshake, không lưu sẵn trong cert.",
      "Danh sách cipher suite được trao đổi trong bản tin ClientHello và ServerHello."
    ],
    "tip": "X.509 là căn cước server: Tên miền + Public Key + Chữ ký của CA."
  },
  "c-108": {
    "choices": [
      "Server giữ stub trỏ về client chết gây RemoteException khi callback và rò rỉ RAM.",
      "RMI server không tự động xóa dữ liệu nghiệp vụ chỉ vì một client bị crash.",
      "Một client chết không làm RMI Registry từ chối kết nối từ các client khác.",
      "Java RMI chạy cố định theo giao thức riêng, không tự chuyển sang REST khi lỗi."
    ],
    "tip": "Client callback chết đột ngột để lại stub mồ côi gây lỗi và rò rỉ trên server."
  },
  "c-109": {
    "choices": [
      "Node lưu trữ DHT không đáng tin nên cần mã hóa ở client trước khi đưa lên mạng.",
      "Nhân bản tới k node gần nhất và republish định kỳ giúp dữ liệu sống qua churn.",
      "Dùng content hash làm key cho phép người đọc tự kiểm tra tính toàn vẹn dữ liệu.",
      "Cho phép ghi đè không chữ ký sẽ khiến kẻ xấu tự ý sửa hoặc phá dữ liệu."
    ],
    "tip": "Lưu trên DHT mở: Mã hóa ở client, hash làm key, nhân bản k node + republish."
  },
  "c-110": {
    "choices": [
      "SPSC ring buffer thiết kế lock-free bằng atomic/barrier, không dùng mutex.",
      "Tăng dung lượng buffer không tách được head và tail đang chung một cache line.",
      "Huge page chỉ giảm TLB miss, không sửa được tranh chấp cache line 64 byte.",
      "Head và tail chung cache line 64 byte gây false sharing; cần padding tách riêng."
    ],
    "tip": "Hai core ghi hai biến cạnh nhau → False Sharing; đệm alignas(64) tách dòng."
  },
  "c-111": {
    "choices": [
      "Hết RTO một lần đã kích hoạt gửi lại theo timeout rồi, không cần đợi hai lần.",
      "Gói FIN chỉ báo hiệu một đầu muốn đóng chiều truyền dữ liệu của kết nối TCP.",
      "RTT lớn hơn SRTT chỉ là dao động trễ mạng, không đồng nghĩa gói tin bị mất.",
      "Nhận 3 duplicate ACK cùng seq cho thấy các gói sau đã tới, suy ra gói đó rơi."
    ],
    "tip": "Fast Retransmit = 3 duplicate ACK (tổng 4 ACK giống nhau) → gửi lại ngay."
  },
  "c-112": {
    "choices": [
      "Bottom-up viết class Java gắn @WebService trước rồi sinh tự động WSDL.",
      "Top-down đi chiều ngược lại: viết hợp đồng WSDL trước rồi mới sinh mã Java.",
      "Middle-out không phải tên phương pháp phát triển chuẩn trong đặc tả JAX-WS.",
      "Cả hai hướng Java-first và WSDL-first đều khả thi và dùng rộng rãi."
    ],
    "tip": "Java-first = từ code dưới lên WSDL (Bottom-up); WSDL-first = Top-down."
  },
  "c-113": {
    "choices": [
      "Đặt file socket trong thư mục giới hạn group giúp OS chặn user thường truy cập.",
      "SO_PEERCRED giúp daemon hỏi kernel lấy UID/PID thật của client để phân quyền.",
      "Abstract namespace không tạo file trên đĩa nên không thể phân quyền bằng chmod.",
      "Thử connect trước; chỉ khi ECONNREFUSED mới unlink để tránh xóa socket đang chạy."
    ],
    "tip": "UDS an toàn: quyền thư mục + SO_PEERCRED kiểm UID + connect rồi mới unlink."
  },
  "c-114": {
    "choices": [
      "splice() chỉ di chuyển dữ liệu thô, không thực hiện mã hóa trong kernel.",
      "splice() nối hai file descriptor nội bộ trên cùng máy, không tự nối máy khác.",
      "splice() vận chuyển nguyên trạng byte dữ liệu, không tự động nén băng thông.",
      "splice() chuyển con trỏ trang nhớ ngay trong kernel, tránh copy qua user space."
    ],
    "tip": "splice() = zero-copy trong kernel qua pipe, bỏ bước copy lên user space."
  },
  "c-115": {
    "choices": [
      "Tăng interval chỉ giảm tần suất kiểm tra, vẫn bỏ lọt lỗi HTTP 500 của app.",
      "Giảm timeout TCP vẫn chỉ kiểm cổng mở chứ không thấy lỗi tầng ứng dụng.",
      "HTTP health check gọi endpoint thực và kiểm mã 200 mới phát hiện lỗi HTTP 500.",
      "Đổi sang round-robin vẫn đẩy một phần traffic vào backend đang trả lỗi 500."
    ],
    "tip": "TCP check chỉ biết cổng mở; muốn biết app khỏe phải check HTTP tầng 7."
  },
  "c-116": {
    "choices": [
      "Stop-and-Wait làm tụt thông lượng nặng nề và gửi thừa dữ liệu khi mất ACK.",
      "Cumulative ACK giúp ACK đến sau xác nhận bù cho các ACK trước đó bị rơi.",
      "Lặp lại khối SACK trong nhiều ACK giúp mất một ACK vẫn giữ đủ thông tin nhận.",
      "Gửi ACK trạng thái định kỳ khi rảnh tránh sender treo chờ nếu ACK cuối mất."
    ],
    "tip": "Đường ACK hay mất: Cumulative ACK + lặp lại SACK + ACK định kỳ khi rảnh."
  },
  "c-117": {
    "choices": [
      "socketpair tạo cặp UDS ẩn danh nối sẵn 2 chiều, hay dùng liên lạc cha-con khi fork().",
      "Hai socket này ẩn danh và đã nối sẵn vào nhau, không lắng nghe trên đường dẫn file.",
      "pipe() chỉ truyền một chiều, còn socketpair() hỗ trợ truyền hai chiều song công.",
      "Cả hai đầu sv[0] và sv[1] đều ở trạng thái đã kết nối ngay khi hàm trả về."
    ],
    "tip": "socketpair() = pipe 2 chiều full-duplex, tạo cặp nối sẵn ngay trước fork()."
  },
  "c-118": {
    "choices": [
      "isWritable() false không nghĩa channel đóng mà là bộ đệm gửi đang đầy tạm thời.",
      "Lỗi checksum thuộc tầng mạng/giao vận thấp hơn, không liên quan isWritable().",
      "Channel vẫn ghi lại được khi buffer xả xuống, không phải chuyển sang đọc hay UDP.",
      "Buffer ghi vượt high water mark; cần ngừng ghi và chờ channelWritabilityChanged."
    ],
    "tip": "Netty isWritable() == false → vượt High Water Mark → ngừng ghi kẻo OOM."
  },
  "c-119": {
    "choices": [
      "RMI truyền được kiểu phức tạp miễn lớp đó triển khai Serializable hoặc Remote.",
      "Java RMI chạy bình thường trên Linux nhờ hoạt động trên nền JVM đa nền tảng.",
      "RMI gắn chặt với Java Serialization/JRMP nên khó giao tiếp với ngôn ngữ khác.",
      "RMI sinh ra để gọi phương thức từ xa qua mạng giữa nhiều máy khác nhau."
    ],
    "tip": "Điểm yếu cố hữu của RMI: thuần Java Serialization nên hệ đa ngôn ngữ bó tay."
  },
  "c-120": {
    "choices": [
      "tbf/htb bóp băng thông kết hợp netem delay tạo bottleneck có BDP xác định.",
      "Cờ iperf3 -C cho phép chỉ định thuật toán reno, cubic hoặc bbr cho từng lần đo.",
      "Không giới hạn băng thông thì hàng đợi nghẽn không hình thành để so sánh.",
      "Chạy ping song song đo RTT tăng vọt khi hàng đợi đầy, thấy rõ bufferbloat."
    ],
    "tip": "Thí nghiệm TCP: tbf/htb bóp tốc độ + netem delay + iperf3 -C + ping đo RTT."
  },
  "c-121": {
    "choices": [
      "Message queue kết nối phân tán nhiều dịch vụ qua mạng, không gói gọn 1 tiến trình.",
      "Message queue giao tiếp bất đồng bộ qua hàng đợi, còn RMI gọi-chờ đồng bộ.",
      "RMI mặc định chạy RPC đồng bộ, không thay thế được hàng đợi bất đồng bộ.",
      "Message queue sinh ra để tách rời và giao tiếp giữa các dịch vụ phân tán."
    ],
    "tip": "RMI như gọi điện thoại (đợi trả lời); Message Queue như gửi thư (bất đồng bộ)."
  },
  "c-122": {
    "choices": [
      "Viết lại toàn bộ dịch vụ Python/Node.js sang Java quá tốn kém và mất lợi thế.",
      "Bọc hoặc chuyển dần sang REST/gRPC giữ lõi Java ổn định mà vẫn mở đa ngôn ngữ.",
      "Tự cài lại giao thức JRMP ở Python, Node.js cực kỳ phức tạp và dễ phát sinh lỗi.",
      "Bỏ hẳn giao tiếp giữa các dịch vụ sẽ khiến hệ thống không thể phối hợp chạy."
    ],
    "tip": "Tích hợp lõi RMI với đa ngôn ngữ: bọc lớp trung gian REST hoặc gRPC bên ngoài."
  },
  "c-123": {
    "choices": [
      "Reno là thuật toán cũ, tăng tuyến tính chậm nên đã bị thay thế trên kernel mới.",
      "CUBIC là thuật toán congestion control mặc định trên hầu hết Linux hiện đại.",
      "BBR có sẵn trong kernel mới nhưng phải bật thủ công qua sysctl, không mặc định.",
      "Vegas dựa vào biến động RTT và không phải thuật toán mặc định trên Linux."
    ],
    "tip": "Linux hiện đại mặc định chạy CUBIC (hàm bậc ba hợp mạng tốc độ cao)."
  },
  "c-124": {
    "choices": [
      "Bắt buộc TLS trước AUTH giúp mật khẩu không đi dạng văn bản thuần trên mạng.",
      "Lưu mật khẩu plaintext là lỗ hổng nặng; phải băm bằng Argon2/bcrypt kèm salt.",
      "Giới hạn tốc độ và khóa tạm khi sai nhiều lần giúp chống dò mật khẩu tự động.",
      "Ký DKIM kèm bản ghi SPF, DMARC giúp xác thực nguồn gửi, chống giả mạo và spam."
    ],
    "tip": "Mail server an toàn: TLS trước AUTH + rate-limit login + bộ ba SPF, DKIM, DMARC."
  },
  "c-125": {
    "choices": [
      "Bỏ dữ liệu trùng để tránh lặp, nhưng vẫn gửi lại ACK phòng ACK trước bị mất.",
      "Im lặng không gửi ACK khiến sender timeout và phát lại gói 5 liên tục.",
      "Giao lại dữ liệu trùng cho tầng ứng dụng sẽ làm hỏng hoặc nhân đôi dữ liệu.",
      "Gửi NACK báo lỗi khiến sender hiểu nhầm gói mất và lại tiếp tục gửi lại."
    ],
    "tip": "Nhận gói trùng seq → đừng đưa app, nhưng VẪN gửi lại ACK để sender đi tiếp."
  },
  "c-126": {
    "choices": [
      "Phải tạo UDP socket và bind vào port 5000 để OS chuyển đúng gói tới ứng dụng.",
      "Gửi một gói đi không giúp tham gia nhóm; router chỉ nghe bản tin IGMP từ kernel.",
      "Gọi setsockopt IP_ADD_MEMBERSHIP để kernel gửi IGMP vào nhóm trên card mạng.",
      "IP_MULTICAST_TTL chỉ dùng cho phía gửi để giới hạn số hop, bên nhận không cần."
    ],
    "tip": "Nhận multicast UDP: bind port đích + setsockopt IP_ADD_MEMBERSHIP kích IGMP."
  },
  "c-127": {
    "choices": [
      "CUBIC tăng theo hàm bậc ba theo thời gian, không tăng tuyến tính như Reno.",
      "Số duplicate ACK kích hoạt fast retransmit là 3, không phải tham số K.",
      "Trong W(t) = C(t - K)³ + Wmax, tại t = K thì cwnd chạm lại ngưỡng Wmax.",
      "Kích thước cwnd ngay sau mất gói là (1 - β)×Wmax (~0,7 Wmax), không phải K."
    ],
    "tip": "Nhìn C(t - K)³ + Wmax: thay t = K ra ngay Wmax → K là thời gian hồi lại đỉnh."
  },
  "c-128": {
    "choices": [
      "eventfd chỉ giữ đúng 1 bộ đếm 64 bit nên không dùng để truyền khối dữ liệu lớn.",
      "eventfd là bộ đếm 64 bit nhẹ trong kernel, chờ được qua epoll để báo thức IPC.",
      "Tạo vùng nhớ chia sẻ ẩn danh là việc của memfd_create hoặc mmap, không phải eventfd.",
      "eventfd dùng để báo hiệu sự kiện giữa tiến trình/thread, không dùng ghi log kernel."
    ],
    "tip": "eventfd = chuông báo thức 8 byte tích hợp sẵn vào epoll, siêu nhẹ cho IPC."
  },
  "c-129": {
    "choices": [
      "TCP hỗ trợ cửa sổ tới 1 GB nhờ Window Scaling, không hề bị giới hạn ở 1 MB.",
      "Nagle chỉ gộp gói gửi nhỏ, không liên quan việc kẹp bộ đệm nhận SO_RCVBUF.",
      "BDP = 1,25 GB/s × 0,05 s = 62,5 MB nhưng rmem_max kẹp 208 KB; cần nâng hoặc autotune.",
      "Bật jumbo frame không bù được việc cửa sổ nhận bị kẹp nhỏ hơn BDP hàng trăm lần."
    ],
    "tip": "BDP = tốc độ × RTT (10 Gbps × 50 ms = 62,5 MB); rmem_max nhỏ bóp nghẹt TCP."
  },
  "c-130": {
    "choices": [
      "Firewall thường chặn ICMP Echo của ping trong khi vẫn mở cổng TCP 443 cho HTTPS.",
      "Nếu host thực sự sập thì curl mới cũng lỗi trừ trường hợp proxy cache đặc biệt.",
      "TTL mặc định của ping trên Linux thường là 64, đủ tới đích giống gói TCP.",
      "Gói ping Echo Request chỉ dài vài chục byte, nhỏ hơn rất nhiều MTU Ethernet 1500."
    ],
    "tip": "Ping mất 100% chưa chắc server chết — tường lửa rất hay chặn riêng ICMP."
  },
  "c-131": {
    "choices": [
      "Mỗi OS thread tốn ~1 MB stack kèm chi phí context switch nặng khi giữ 10.000 kết nối.",
      "Checksum TCP rất nhẹ và thường được card mạng phần cứng xử lý hộ (offload).",
      "Server không phân giải DNS cho từng client kết nối và không giữ chi phí này lâu.",
      "Cấp phát port nguồn chỉ diễn ra khi mở kết nối đi ra, chi phí không đáng kể."
    ],
    "tip": "C10K với thread-per-connection: nghẽn vì RAM stack (1 MB/thread) + context switch."
  },
  "c-132": {
    "choices": [
      "Với file nhỏ hoặc đọc 1 lần, chi phí lập bảng trang và page fault có thể chậm hơn read().",
      "mmap ánh xạ trực tiếp page cache vào tiến trình, bỏ bước copy sang user buffer.",
      "Nhiều tiến trình cùng mmap một file dùng chung các trang vật lý trong page cache.",
      "Truy cập lần đầu vào vùng mmap vẫn phát sinh page fault để nạp ánh xạ bảng trang."
    ],
    "tip": "mmap: bỏ copy page cache → user buffer và dùng chung trang RAM giữa các tiến trình."
  },
  "c-133": {
    "choices": [
      "RMI thiết kế riêng cho hệ sinh thái thuần Java, không hỗ trợ trực tiếp ngôn ngữ khác.",
      "RMI dùng Java Serialization đặc thù nên rất khó liên thông với hệ thống ngoài JVM.",
      "RMI vẫn chạy trên TCP/IP qua Internet được nếu mở cổng, chỉ hay vướng firewall/NAT.",
      "Client và server đều phải dùng chung Remote interface gây gắn kết mã nguồn chặt."
    ],
    "tip": "Hạn chế RMI: thuần Java + Java Serialization + chung Remote interface."
  },
  "c-134": {
    "choices": [
      "RTT là thời gian khứ hồi từ lúc ping gửi Echo Request tới khi nhận lại Echo Reply.",
      "Không đo được truyền một chiều từ một máy gửi vì đồng hồ hai đầu không đồng bộ.",
      "Thời gian xử lý của router cuối chỉ là một phần nhỏ, không phải toàn bộ RTT.",
      "Phân giải DNS diễn ra trước vòng lặp ping nên không tính vào RTT của mỗi gói."
    ],
    "tip": "RTT = thời gian 1 vòng đi-về: từ lúc gửi Echo Request đến khi nhận Echo Reply."
  },
  "c-135": {
    "choices": [
      "Lớp D có 4 bit đầu là 1110, tương ứng dải 224.0.0.0/4 (224.0.0.0 – 239.255.255.255).",
      "Dải 240.0.0.0/4 là lớp E dành cho nghiên cứu/dự phòng, không dùng cho multicast.",
      "192.168.0.0/16 là dải IP riêng tư (private IP) dùng nội bộ theo chuẩn RFC 1918.",
      "169.254.0.0/16 là dải link-local (APIPA) tự cấp khi thiết bị không có DHCP."
    ],
    "tip": "Lớp D multicast: 4 bit đầu 1110 → octet đầu từ 224 đến 239 (224.0.0.0/4)."
  },
  "c-136": {
    "choices": [
      "Drop giao dịch mới nhất gây mất giao dịch thanh toán, vi phạm toàn vẹn dữ liệu.",
      "Sampling bỏ 9/10 sự kiện chỉ hợp thống kê metrics, cấm kỵ với giao dịch tiền tệ.",
      "Chặn/làm chậm producer hoặc đệm bền vững (như Kafka) để giữ đủ 100% giao dịch.",
      "Conflation chỉ giữ bản ghi mới nhất nên làm mất sạch lịch sử các giao dịch trước."
    ],
    "tip": "Thanh toán không được mất gói: dùng backpressure làm chậm hoặc đệm bền vững."
  },
  "c-137": {
    "choices": [
      "Chế độ READ_WRITE tự động mở rộng file chứ không ném IOException chỉ vì file rỗng.",
      "Theo đặc tả FileChannel.map(READ_WRITE), file được tự động mở rộng lên đủ 1 GB.",
      "File được kéo giãn khớp kích thước yêu cầu chứ không bị giới hạn map 0 byte.",
      "MappedByteBuffer ánh xạ trực tiếp tới file ngoài heap, không cấp 1 GB trên JVM heap."
    ],
    "tip": "map(READ_WRITE, 0, 1GB) trên file rỗng → Java NIO tự mở rộng file lên đúng 1 GB."
  },
  "c-138": {
    "choices": [
      "netem hoạt động ở tầng qdisc Linux nên áp dụng cho mọi gói IP gồm cả TCP và UDP.",
      "Loss 1% hoàn toàn đủ lớn khiến Reno và CUBIC giảm mạnh cwnd khi mất gói.",
      "Không bóp băng thông (tbf/htb) và giới hạn hàng đợi thì không có nghẽn hay bufferbloat.",
      "Delay cố định 50 ms chính là RTprop ổn định để BBR đo, không làm BBR lỗi."
    ],
    "tip": "Muốn thấy bufferbloat phải tạo nút cổ chai băng thông (tbf/htb) + hàng đợi hữu hạn."
  },
  "c-139": {
    "choices": [
      "HRW tính hash(key, node) cho mọi node rồi chọn node đạt giá trị lớn nhất.",
      "Chọn node có ID gần key nhất theo khoảng cách XOR là thuật toán của Kademlia DHT.",
      "Chọn node kế tiếp theo chiều kim đồng hồ là Consistent Hashing dạng vòng (Chord).",
      "Chọn node tải thấp nhất là thuật toán động Least Load/Connections, không phải HRW."
    ],
    "tip": "Rendezvous = Highest Random Weight: băm hash(key, node), điểm cao nhất thắng."
  },
  "c-140": {
    "choices": [
      "Transaction ID ghép đúng gói trả lời, còn timeout + retry có giới hạn xử lý mất gói.",
      "Dùng chung 1 port nguồn cho nhiều RPC song song vẫn bị lẫn gói nếu thiếu ID.",
      "UDP không đảm bảo thứ tự nên phản hồi có thể về đảo lộn so với lúc gửi đi.",
      "Mở TCP riêng cho từng RPC mất thiết kế nhẹ trên UDP và tốn chi phí handshake."
    ],
    "tip": "RPC trên UDP sống nhờ bộ ba: Transaction ID + Timeout + Retry có giới hạn."
  },
  "c-141": {
    "choices": [
      "asyncio.gather chạy cả 3 coroutine đồng thời trên event loop nên chỉ tốn khoảng 1 s.",
      "Chỉ mất 3 giây nếu gọi tuần tự từng await nối tiếp nhau thay vì dùng gather().",
      "Event loop vẫn phải chờ đủ 1 giây cho các lệnh asyncio.sleep(1) hoàn tất.",
      "Ba tác vụ đều ngủ đúng 1 giây song song nên không thể cho ra kết quả 2 giây."
    ],
    "tip": "asyncio.gather(1s, 1s, 1s) chạy đồng thời → tổng thời gian ≈ max(1s) = 1 giây."
  },
  "c-142": {
    "choices": [
      "2-RTT là full handshake của TLS 1.2 cũ, chưa gửi kèm key_share ở lượt đầu.",
      "TLS 1.3 gửi sẵn key_share trong ClientHello nên full handshake chỉ tốn 1-RTT.",
      "3-RTT là nhầm lẫn khi cộng gộp cả bắt tay 3 bước TCP vào TLS 1.2 cũ.",
      "0-RTT chỉ dùng khi nối lại phiên cũ (PSK resumption), không phải full handshake."
    ],
    "tip": "Full handshake TLS 1.2 = 2-RTT; TLS 1.3 = 1-RTT (nối phiên PSK mới 0-RTT)."
  },
  "c-143": {
    "choices": [
      "TLS bảo đảm bí mật (mã hóa), toàn vẹn (MAC/AEAD) và xác thực đầu cuối (X.509).",
      "Cân bằng tải, cache là việc của proxy; TLS 1.3 cũng bỏ nén vì lỗ hổng CRIME.",
      "Chống mất gói, xếp thứ tự và kiểm soát nghẽn là việc của TCP/QUIC, không phải TLS.",
      "Gói tin qua mạng vẫn dùng IP header công khai nên TLS không ẩn được địa chỉ IP."
    ],
    "tip": "Ba trụ cột TLS: Bí mật (Encrypt) + Toàn vẹn (AEAD/MAC) + Xác thực (Cert X.509)."
  },
  "c-144": {
    "choices": [
      "Giảm interval xuống 100 ms làm tăng tải check và khiến trạng thái nhấp nháy nhanh hơn.",
      "Đổi sang IP hash chỉ đổi cách chọn backend, không ngăn được node bị gắn unhealthy.",
      "Gỡ hẳn backend làm hụt năng lực phục vụ mà không sửa lỗi GC pause gây flapping.",
      "Tăng timeout vượt GC pause, tăng fall/rise chống nhấp nháy và tối ưu GC backend."
    ],
    "tip": "Health check nhấp nháy do GC pause → tăng timeout + fall/rise + tối ưu GC."
  },
  "c-145": {
    "choices": [
      "Client gửi dữ liệu trước là cơ chế 0-RTT, không phải định nghĩa Forward Secrecy.",
      "Dùng lại khóa phiên cho phiên sau lại làm giảm cô lập khóa, trái với PFS.",
      "Gia hạn chứng chỉ tự động là tác vụ vận hành PKI/ACME, không phải Forward Secrecy.",
      "Nhờ khóa phiên tạm thời (ECDHE), lộ private key dài hạn không giải mã được quá khứ."
    ],
    "tip": "Forward Secrecy (ECDHE): lộ key hôm nay cũng không giải mã được traffic hôm qua."
  },
  "c-146": {
    "choices": [
      "Tick rate là số lần mỗi giây server chạy vòng lặp cập nhật mô phỏng thế giới game.",
      "Số gói tin client gửi lên mỗi giây là send rate của client, khác tick rate server.",
      "Số người chơi tối đa trong một trận là giới hạn sức chứa phòng (max players).",
      "Tần số làm mới màn hình phía người chơi là refresh rate (Hz) hoặc FPS client."
    ],
    "tip": "Tick rate = nhịp tim mô phỏng game server (vd 60 Hz = cập nhật 60 lần/giây)."
  },
  "c-147": {
    "choices": [
      "Hai cơ chế khác hẳn mô hình: giao thức SOAP điểm-điểm vs hạ tầng broker trung gian.",
      "Message queue hiện đại đảm bảo rất tốt độ tin cậy và thứ tự theo queue/partition.",
      "WS-RM chỉ lo tin cậy giữa 2 endpoint SOAP, còn MQ tách rời pub/sub linh hoạt hơn.",
      "WS-RM mang XML/SOAP header nặng nề nên hiệu năng không vượt nổi Kafka/RabbitMQ."
    ],
    "tip": "WS-RM = tin cậy nối thẳng 2 đầu SOAP; MQ = broker tách rời + pub/sub linh hoạt."
  },
  "c-148": {
    "choices": [
      "io_uring vẫn nhờ kernel làm I/O qua cặp vòng đệm chia sẻ SQ/CQ, không bỏ kernel.",
      "io_uring chạy bất đồng bộ nhiều I/O bằng rất ít thread, giảm context switch và stack.",
      "io_uring không tự động nạp toàn bộ file lên RAM ngoài cơ chế page cache chuẩn.",
      "Ứng dụng vẫn phải đọc mã kết quả từ Completion Queue để kiểm tra và xử lý lỗi I/O."
    ],
    "tip": "io_uring: ít thread gánh nhiều I/O qua SQ/CQ → giảm RAM stack và context switch."
  },
  "c-149": {
    "choices": [
      "Thống nhất một thứ tự lấy khóa chung cho mọi thread sẽ triệt tiêu chờ vòng tròn.",
      "Tăng thêm worker thread không gỡ được deadlock mà còn làm nhiều luồng kẹt thêm.",
      "volatile chỉ đảm bảo tính nhìn thấy giữa các luồng, không thay được khóa loại trừ.",
      "Thread.yield() chỉ gợi ý nhường CPU tạm, vẫn dễ xảy ra khóa chéo gây treo."
    ],
    "tip": "Khóa A→B vs B→A dễ dính deadlock; ép mọi luồng lấy khóa theo đúng 1 chiều."
  },
  "c-150": {
    "choices": [
      "Tăng lifetime lên 24 giờ chỉ giãn đợt nghẽn, toàn bộ kết nối vẫn hết hạn cùng lúc.",
      "Tắt hẳn hết hạn dễ gây lỗi kết nối treo do firewall hoặc DB tự ngắt ngầm trước.",
      "Giảm pool còn 10 kết nối không sửa được hết hạn đồng loạt mà còn dễ thiếu pool.",
      "Thêm jitter ngẫu nhiên vào lifetime để thay thế dần từng kết nối, tránh sụt áp."
    ],
    "tip": "Sinh ra cùng lúc sẽ chết cùng lúc (thundering herd) → thêm jitter để rải đều."
  },
  "c-151": {
    "choices": [
      "Mở kết nối sẵn không khiến database tự động tạo thêm index cho bảng dữ liệu.",
      "Tạo sẵn kết nối giúp request đầu tránh trễ bắt tay TCP, TLS và xác thực DB.",
      "Warm-up pool giữ sẵn kết nối mở, không làm giảm giới hạn max_connections của DB.",
      "Khởi tạo sớm không liên quan việc tắt kiểm tra sức khỏe kết nối (validation)."
    ],
    "tip": "Warm-up pool = pha sẵn trà trước khi khách tới, né cold start latency."
  },
  "c-152": {
    "choices": [
      "Chỉ có 3 điểm trên vòng thì đổi sang MD5 vẫn lệch khoảng cách xác suất như cũ.",
      "Chia mỗi node thành nhiều vnode rải đều trên vòng giúp các đoạn key cân bằng hơn.",
      "hash(key) mod 3 là modulo hashing, thêm hay bớt node sẽ xáo trộn gần hết key.",
      "Tăng replication factor chỉ sao lưu thêm bản copy, không chia lại lượng key gốc."
    ],
    "tip": "Ít node trên hash ring bị lệch tải → rải nhiều virtual node (vnode) cho đều."
  },
  "c-153": {
    "choices": [
      "Chấp nhận mất đơn hàng khi thanh toán quá tải là vi phạm yêu cầu nghiệp vụ.",
      "Message queue đệm đơn hàng bền vững để xử lý bất đồng bộ và retry khi hồi phục.",
      "Mở thêm cổng RMI Registry chỉ phục vụ tra cứu stub, không tăng sức xử lý.",
      "Bỏ Remote interface là phá vỡ giao ước Java RMI chứ không giải quyết quá tải."
    ],
    "tip": "Không được mất đơn khi quá tải → đẩy vào Message Queue bền vững xử lý sau & retry."
  },
  "c-154": {
    "choices": [
      "Thuật ngữ bịa đặt, không có cơ chế nén bộ nhớ từ xa nào tên này trong RMI.",
      "Java RMI dùng DGC theo dõi lease từ client để GC thu hồi remote object hết tham chiếu.",
      "Stub chỉ là proxy phía client, không có cơ chế tái chế stub tên này.",
      "Lazy loading là nạp trễ đối tượng khi cần, không phải thu hồi bộ nhớ phân tán."
    ],
    "tip": "RMI dọn rác phân tán nhờ DGC — Distributed Garbage Collection theo lease"
  },
  "c-155": {
    "choices": [
      "Pooler tập trung ghép hàng nghìn kết nối ứng dụng vào vài chục kết nối DB thật.",
      "Tăng max_connections lên 10.000 làm DB cạn RAM, nghẽn lock và context switch nặng.",
      "Tăng pool mỗi instance lên 100 đẩy tổng kết nối lên 30.000, gây quá tải gấp 10 lần.",
      "Giảm pool về mức concurrency thực (2–5) tránh giữ kết nối rảnh gây lãng phí."
    ],
    "tip": "300 instance × pool to = sập DB; gom qua PgBouncer hoặc hạ pool xuống 2–5"
  },
  "c-156": {
    "choices": [
      "UDP đến port không ai lắng nghe sẽ nhận ICMP Type 3 Code 3 (Port Unreachable).",
      "Type 3 Code 1 là Host Unreachable, báo không tìm thấy đường tới máy đích.",
      "Type 11 Code 0 là Time Exceeded, xảy ra khi TTL giảm về 0 trên đường đi.",
      "Type 12 Code 0 là Parameter Problem, báo lỗi cú pháp ở header gói IP."
    ],
    "tip": "UDP port đóng → ICMP 3-3 (Port Unreachable), chính là cách traceroute phát hiện đích"
  },
  "c-157": {
    "choices": [
      "BlockingQueue.take() hoàn toàn thread-safe khi nhiều consumer gọi đồng thời.",
      "isEmpty() trả về đúng tại thời điểm gọi, chỉ hết đúng ngay sau đó vì race condition.",
      "Khoảng hở giữa isEmpty() và take() gây race; poll(timeout) atomic và tự thoát khi dừng.",
      "Hàng đợi không bị hỏng, lỗi nằm ở logic check-then-act hai bước tách rời."
    ],
    "tip": "Tránh check-then-act isEmpty()+take(); dùng poll(timeout) để vừa lấy vừa check cờ dừng"
  },
  "c-158": {
    "choices": [
      "MulticastSocket.joinGroup(group) chỉ hỗ trợ ASM, nhận mọi nguồn chứ không phải SSM.",
      "connect(source) chỉ lọc unicast hoặc nguồn nhận, không gửi bản tin join nhóm SSM.",
      "DatagramChannel.join(group, interf, source) chuẩn NIO cho SSM và trả MembershipKey.",
      "setTimeToLive() chỉ chỉnh số hop tối đa khi gửi, không dùng để tham gia kênh nhận."
    ],
    "tip": "SSM trên Java NIO: gọi DatagramChannel.join(group, iface, source) lấy MembershipKey"
  },
  "c-159": {
    "choices": [
      "Cửa sổ 64 KB bị nghẽn bởi RTT 100 ms, không thể chạm mức đường truyền 100 Mbps.",
      "Thêm stream tăng tổng băng thông, không làm 1 stream vượt giới hạn 64 KB/100 ms.",
      "Throughput ≈ 64 KB ÷ 0,1 s ≈ 5,24 Mbps; cần nâng cửa sổ ≥ BDP (~1,25 MB).",
      "Tính đúng ra ~5 Mbps chứ không phải 0,5 Mbps, đổi TCP cũng vẫn nghẽn nếu rwnd nhỏ."
    ],
    "tip": "Tốc độ tối đa = Window ÷ RTT; 64 KB ÷ 0,1 s ≈ 5 Mbps, muốn 100 Mbps cần ≥ BDP 1,25 MB"
  },
  "c-160": {
    "choices": [
      "ByteBuffer dùng chỉ số int 32-bit giới hạn 2 GB, còn MemorySegment không bị giới hạn này.",
      "MemorySegment thao tác được cả off-heap (native, mmap) lẫn on-heap.",
      "MemorySegment dùng offset 64-bit kiểu long nên ánh xạ file lớn vượt xa ngưỡng 2 GB.",
      "Arena quản lý vòng đời tường minh, đóng xong truy cập ném exception thay vì crash JVM."
    ],
    "tip": "MemorySegment = 64-bit vượt 2 GB + Arena đóng an toàn ném exception thay vì crash"
  },
  "c-161": {
    "choices": [
      "Go-Back-N gửi liên tiếp nhiều gói theo cửa sổ trượt trước khi nhận ACK.",
      "Stop-and-Wait có cửa sổ bằng 1: gửi 1 gói rồi đứng chờ ACK mới gửi gói kế.",
      "Selective Repeat gửi nhiều gói song song và chỉ gửi lại đúng những gói bị mất.",
      "Fast Retransmit là cơ chế TCP gửi lại sớm khi nhận 3 duplicate ACK."
    ],
    "tip": "Gửi 1 gói rồi dừng chờ ACK đúng nghĩa tên gọi Stop-and-Wait"
  },
  "c-162": {
    "choices": [
      "Cố định theo số CPU là giới hạn tĩnh, không thích ứng và sai lệch với tác vụ I/O.",
      "Không giới hạn đồng thời khiến backend sập dây chuyền và tràn RAM khi tải tăng vọt.",
      "Theo dõi độ trễ thời gian thực: mạng ổn tăng dần giới hạn, trễ tăng thì siết giảm ngay.",
      "Bộ nhớ trống không phản ánh được nghẽn CPU hay hàng đợi chậm ở dịch vụ hạ nguồn."
    ],
    "tip": "Adaptive concurrency nhìn độ trễ: RTT thấp thì mở rộng, queuing delay tăng thì siết lại"
  },
  "c-163": {
    "choices": [
      "Outlier detection chỉ cách ly tạm thời; backend hết thời gian phạt sẽ quay lại pool.",
      "Envoy luôn giới hạn % loại tối đa để tránh tự cô lập sạch toàn bộ cụm backend.",
      "Thấy N lỗi 5xx liên tiếp là cách ly tạm, tái phạm thì nhân dài thời gian phạt.",
      "Tham số max_ejection_percent giới hạn tỉ lệ bị loại để giữ năng lực phục vụ tối thiểu."
    ],
    "tip": "Passive outlier detection: 5xx liên tiếp → loại tạm tăng dần + trần max % để khỏi trắng pool"
  },
  "c-164": {
    "choices": [
      "SSM biết trước nguồn S nên dựng thẳng cây tới S, bỏ được Rendezvous Point và MSDP.",
      "Channel (S,G) chỉ nhận gói từ đúng nguồn S đã đăng ký, chặn traffic từ nguồn lạ.",
      "Ngược lại, SSM bắt buộc receiver phải biết trước IP nguồn S rồi mới join được.",
      "Vẫn cần router hỗ trợ multicast (PIM-SSM, IGMPv3/MLDv2) để chuyển tiếp gói tin."
    ],
    "tip": "SSM biết đích danh nguồn S → khỏi cần RP/MSDP và chặn luôn nguồn lạ giả mạo"
  },
  "c-165": {
    "choices": [
      "Kernel đẩy tác vụ không non-blocking sang luồng worker io-wq để app không bị chặn.",
      "io_uring_enter chỉ chặn nếu yêu cầu chờ hoàn thành; mặc định submit xong là trả ngay.",
      "Có thể giới hạn số worker kernel tạo ra bằng IORING_REGISTER_IOWQ_MAX_WORKERS.",
      "io_uring hỗ trợ tốt cả buffered I/O lẫn O_DIRECT chứ không từ chối buffered I/O."
    ],
    "tip": "io_uring gặp buffered read chậm thì đẩy sang pool io-wq và chỉnh trần qua MAX_WORKERS"
  },
  "c-166": {
    "choices": [
      "Port 587 dùng cho mail submission, không liên quan việc list sửa nội dung làm hỏng DKIM.",
      "DMARC không phân biệt IPv4 hay IPv6 mà kiểm tra căn chỉnh SPF và chữ ký DKIM.",
      "List sửa Subject/footer hỏng DKIM và gửi từ IP lạ; giải pháp là ARC hoặc viết lại From.",
      "Nén tệp đính kèm không sửa được chữ ký DKIM đã gãy hay lỗi lệch miền SPF."
    ],
    "tip": "Mailing list sửa mail làm gãy DKIM + gửi hộ lệch SPF → cứu bằng ARC hoặc viết lại From"
  },
  "c-167": {
    "choices": [
      "Cả mmap() và write() đều là syscall nên tiến trình vẫn phải thực hiện context switch.",
      "mmap ánh xạ thẳng page cache vào user space, bỏ bước copy CPU sang user buffer (còn 3).",
      "Số lần DMA vẫn là 2 (đĩa→page cache và socket buffer→NIC), không hề tăng thêm.",
      "mmap ánh xạ chính page cache của kernel chứ dữ liệu không đi đường vòng bỏ qua nó."
    ],
    "tip": "read+write = 4 copy; mmap+write bỏ 1 CPU copy (page cache→user) nên còn 3 copy"
  },
  "c-168": {
    "choices": [
      "Dò bằng Echo Reply nhỏ dần không phải chuẩn PMTUD RFC 1191.",
      "Đặt DF=1; gặp link nhỏ hơn, router trả ICMP Type 3/Code 4 kèm Next-Hop MTU để hạ cỡ.",
      "Khi DF=1, router cấm phân mảnh và dùng ICMP báo lỗi chứ không ghi vào IP option.",
      "Tăng dần TTL=1 là nguyên lý của traceroute tìm hop, không phải dò MTU đường đi."
    ],
    "tip": "PMTUD IPv4: bật DF=1 → router kẹt trả ICMP 3-4 kèm Next-Hop MTU"
  },
  "c-169": {
    "choices": [
      "JDK không có lệnh rmicompile (công cụ cũ tạo stub tên là rmic).",
      "javac chỉ biên dịch mã nguồn Java, không có cờ -remote để bật RMI Registry.",
      "rmiregistry là công cụ chuẩn đi kèm JDK để chạy dịch vụ tên RMI độc lập.",
      "rmistart không phải tên lệnh hợp lệ trong bộ công cụ của JDK."
    ],
    "tip": "Khởi động RMI Registry trên dòng lệnh nhớ ngay tên lệnh gộp rmiregistry"
  },
  "c-170": {
    "choices": [
      "Khi tải thấp hoặc gặp tác vụ CPU nặng chặn event loop, latency có thể tệ hơn.",
      "Mỗi kết nối chạy tuần tự trên 1 thread nên code dễ đọc và stack trace rất rõ khi lỗi.",
      "Vài event loop quản lý hàng vạn socket idle giúp tiết kiệm rất nhiều RAM stack.",
      "Chính chi phí context switch hàng nghìn platform thread làm thread-per-connection hụt hơi."
    ],
    "tip": "Thread-per-connection: code tuần tự dễ debug; Event-driven: ít RAM cho kết nối idle"
  },
  "c-171": {
    "choices": [
      "Echo Request đổi từ Type 8 (ICMPv4) sang nhóm thông tin Type 128 (ICMPv6).",
      "Time Exceeded là Type 11 ở ICMPv4 nhưng chuyển thành Type 3 ở ICMPv6.",
      "Fragmentation Needed (3/4) ở ICMPv4 tương ứng Packet Too Big (Type 2) ở ICMPv6.",
      "Destination Unreachable chuyển từ Type 3 (ICMPv4) sang Type 1 (ICMPv6)."
    ],
    "tip": "Lỗi ICMPv6 1-2-3: 1 Unreachable, 2 Packet Too Big, 3 Time Exceeded; Echo là 128"
  },
  "c-172": {
    "choices": [
      "Chặn sạch lưu lượng UDP là tấn công DoS hạ tầng mạng, không phải Sybil.",
      "Sửa nội dung chunk khi truyền là tấn công giả mạo hoặc toàn vẹn dữ liệu.",
      "Bơm hàng loạt truy vấn FIND_VALUE là tấn công ngập lụt (flooding/DoS).",
      "Sybil tạo ồ ạt node ID ảo để chi phối định tuyến hoặc thao túng một vùng ID DHT."
    ],
    "tip": "Sybil = phân thân tạo hàng loạt node ID giả để chiếm quyền kiểm soát vùng DHT"
  },
  "c-173": {
    "choices": [
      "Ra khỏi scope chỉ mất tham chiếu biến, vùng ánh xạ vẫn còn đến khi GC chạy.",
      "MappedByteBuffer thiếu API unmap tường minh, phải đợi GC nên khóa file trên Windows.",
      "Mapping không tự hết hạn sau 60 giây mà tồn tại suốt tới khi GC kích hoạt Cleaner.",
      "get() đọc trực tiếp địa chỉ bộ nhớ đã map, không hề thực hiện unmap rồi map lại."
    ],
    "tip": "MappedByteBuffer khổ nhất: không có unmap() ngay, chờ GC nên Windows khóa cứng file"
  },
  "c-174": {
    "choices": [
      "Thư viện requests hỗ trợ HTTPS bình thường, lỗi không nằm ở giao thức TLS.",
      "requests.get() là hàm blocking làm đông cứng event loop; cần aiohttp/httpx hoặc to_thread.",
      "Treo do bị chặn luồng I/O duy nhất của event loop chứ không phải thiếu bộ nhớ heap.",
      "Biến global hoàn toàn không liên quan đến cơ chế đa nhiệm hợp tác của asyncio."
    ],
    "tip": "Trong async def cấm gọi hàm blocking như requests; đổi sang httpx/aiohttp hoặc to_thread"
  },
  "c-175": {
    "choices": [
      "Mỗi trận là instance độc lập với state và game loop riêng, dễ scale ngang và cô lập lỗi.",
      "Dùng chung state toàn cục là mô hình thế giới mở liền mạch, không phải room-based.",
      "Mỗi người chơi một server riêng gây lãng phí và đồng bộ mạng bất khả thi.",
      "Chia server theo loại unit không hợp lý, làm bùng nổ giao tiếp mạng giữa các unit."
    ],
    "tip": "Room-based: mỗi trận một phòng độc lập (state + loop riêng) rải đều lên các server"
  },
  "c-176": {
    "choices": [
      "Kernel bypass không tăng tốc bằng cách nén payload vì nén lại tốn thêm CPU.",
      "MTU vẫn theo chuẩn Ethernet/jumbo frame, không thể đặt tới 64 KB.",
      "Kernel bypass thường xử lý gói thô hoặc UDP tốc độ cao, không ép mọi thứ sang TCP.",
      "NIC DMA thẳng vào user buffer (như UMEM), bỏ qua kernel network stack và copy thừa."
    ],
    "tip": "DPDK/AF_XDP nhanh vì NIC DMA thẳng vào user space, nhảy qua toàn bộ kernel stack"
  },
  "c-177": {
    "choices": [
      "Interval quyết định tần suất thăm dò để cân bằng độ nhạy phát hiện lỗi và tải phụ.",
      "Thuật toán nén response là cấu hình HTTP thông thường, không phải tham số health check.",
      "Kích thước MTU là thông số tầng liên kết mạng, không điều khiển logic health check.",
      "Ngưỡng fall/rise liên tiếp tránh đánh dấu nhầm node chết/sống khi mạng chập chờn."
    ],
    "tip": "Active health check chỉnh 2 thứ chính: interval (bao lâu hỏi) và fall/rise (mấy lần đổi)"
  },
  "c-178": {
    "choices": [
      "Tách service riêng dùng ACID transaction và ghi kết quả/giao dịch ngay giúp chống mất, chống dupe.",
      "Chỉ giữ trong RAM sẽ mất sạch tài sản người chơi ngay khi game server crash hoặc tắt.",
      "Tin vào dữ liệu lưu trên client mở toang lỗ hổng hack chỉnh tiền và vật phẩm.",
      "File log cục bộ khó đồng bộ giữa nhiều server và không đảm bảo tính atomic giao dịch."
    ],
    "tip": "Tiền & đồ phải qua Persistence Service có ACID transaction, không ôm trên RAM hay tin client"
  },
  "c-179": {
    "choices": [
      "Nếu câu lệnh phía trên ném exception, dòng close() ở cuối khối try sẽ bị bỏ qua.",
      "Không thể trông chờ GC thu hồi kịp; kết nối bị rò rỉ sẽ làm cạn pool dưới tải cao.",
      "try-with-resources tự động gọi close() cho mọi AutoCloseable dù có exception hay không.",
      "System.exit() giết chết cả tiến trình JVM chứ không phải cách trả kết nối về pool."
    ],
    "tip": "Chống leak kết nối Java: nhét Connection, Statement, ResultSet vào try-with-resources"
  },
  "c-180": {
    "choices": [
      "WSDL là đặc tả kỹ thuật XML, hoàn toàn không phải văn bản pháp lý hay chữ ký số.",
      "WSDL định nghĩa rõ operation, kiểu dữ liệu XSD và endpoint để client/server khớp nhau.",
      "WSDL chỉ mô tả giao diện dịch vụ, không sinh ra hợp đồng thương mại giữa doanh nghiệp.",
      "WSDL dùng ngay lúc phát triển để sinh code và tích hợp, không đợi tranh chấp pháp lý."
    ],
    "tip": "WSDL = hợp đồng kỹ thuật: quy định hàm, kiểu dữ liệu và endpoint cho SOAP"
  },
  "c-181": {
    "choices": [
      "QUIC không dùng lại packet number cũ hay cờ RETRY để phân biệt gói gửi lại.",
      "Thuật toán Karn của TCP chỉ bỏ mẫu RTT, còn QUIC đo được RTT chính xác mọi gói.",
      "QUIC đo RTT liên tục suốt vòng đời kết nối chứ không chỉ dừng ở bước handshake.",
      "Packet number tăng đơn điệu và không tái sử dụng; dữ liệu gửi lại mang số mới nên ACK rõ ràng."
    ],
    "tip": "QUIC hết nhập nhằng gửi lại vì packet number dùng 1 lần, không bao giờ trùng số cũ"
  },
  "c-182": {
    "choices": [
      "Selective Repeat cần dải seq ≥ 2W để phân biệt gói cũ gửi lại với gói cửa sổ mới.",
      "Go-Back-N không buffer gói out-of-order mà vứt bỏ luôn, chỉ Selective Repeat mới buffer.",
      "Receiver phải giữ đúng thứ tự luồng dữ liệu, chỉ giao lên app đoạn liên tục theo seq.",
      "Cumulative ACK chỉ tiến tới trước khi khoảng trống seq bị mất trước đó được nhận đủ."
    ],
    "tip": "SR cần seq ≥ 2W và có buffer; GBN vứt gói lệch thứ tự; App chỉ nhận đoạn seq liên tục"
  },
  "c-183": {
    "choices": [
      "Endpoint Reference (EPR) là cấu trúc chuẩn WS-Addressing gói địa chỉ và tham số endpoint.",
      "SOAP Fault Code chỉ dùng để báo mã lỗi trả về trong thông điệp SOAP Fault.",
      "WSDL Binding mô tả giao thức và định dạng mã hóa trong tài liệu WSDL tĩnh.",
      "UDDI Business Entity là mục thông tin doanh nghiệp trong sổ đăng ký dịch vụ UDDI."
    ],
    "tip": "WS-Addressing định vị điểm cuối bằng EPR — Endpoint Reference"
  },
  "c-184": {
    "choices": [
      "MAIL FROM:<> rỗng để server nhận biết thư DSN lỗi sẽ hủy luôn, chặn vòng lặp bounce.",
      "Tên server gửi vẫn hiện rõ trong header Received và lệnh EHLO nên không hề ẩn danh.",
      "Reverse-path rỗng không giúp thư vượt qua giới hạn dung lượng tối đa của MTA.",
      "MAIL FROM:<> là quy tắc chống lặp thư lỗi, không phải yêu cầu xác nhận đã đọc."
    ],
    "tip": "Thư báo lỗi để MAIL FROM:<> rỗng để lỡ lỗi tiếp thì bỏ luôn, không bounce qua lại vô tận"
  },
  "c-185": {
    "choices": [
      "Tăng timeout phiên SMTP không ngăn được MITM chỉnh sửa và xóa dòng STARTTLS.",
      "Ép TLS (port 465 hoặc từ chối gửi thiếu TLS) và dùng MTA-STS/DANE chống hạ cấp.",
      "Base64 chỉ là mã hóa biểu diễn ký tự, ai cũng giải mã được chứ không hề bảo mật.",
      "HELO là phiên bản SMTP cũ, thậm chí không hỗ trợ lệnh mở rộng STARTTLS."
    ],
    "tip": "Chống MITM xóa STARTTLS: client ép port 465/bắt buộc TLS, MTA dùng MTA-STS hoặc DANE"
  },
  "c-186": {
    "choices": [
      "RFC 793 là đặc tả kinh điển của giao thức TCP.",
      "RFC 8446 là đặc tả chuẩn hóa của TLS 1.3.",
      "RFC 7540 là đặc tả chuẩn hóa của giao thức HTTP/2.",
      "RFC 9000 là chuẩn cốt lõi của QUIC v1 (cùng 9001 TLS, 9002 Recovery)."
    ],
    "tip": "Bộ ba số tròn QUIC v1: RFC 9000 (Core), 9001 (TLS), 9002 (Recovery)"
  },
  "c-187": {
    "choices": [
      "Histogram thời gian acquire và usage giúp soi p95/p99 để phát hiện tắc nghẽn sớm.",
      "Tổng truy vấn mỗi phút che lấp hoàn toàn các đợt nghẽn tức thời và thời gian xếp hàng chờ.",
      "Bật leak detection lúc test giúp tóm ngay chỗ quên đóng kết nối kèm stack trace.",
      "Load test tăng dần tải theo kích thước pool giúp tìm đúng điểm uốn hiệu năng tối ưu."
    ],
    "tip": "Đo DB pool chuẩn: histogram acquire/usage + leak detection + load test tìm điểm uốn"
  },
  "c-188": {
    "choices": [
      "QUIC không dùng TLS 1.2 và không tách TLS thành một lớp riêng chạy bên trên.",
      "QUIC tích hợp thẳng TLS 1.3 vào CRYPTO frame, mã hóa mặc định cả payload lẫn phần lớn header.",
      "QUIC bắt buộc mã hóa ở tầng truyền tải, không có chế độ gửi plaintext cho ứng dụng.",
      "QUIC bảo mật ngay ở tầng transport trên UDP, không phụ thuộc vào IPsec tầng mạng."
    ],
    "tip": "QUIC nhúng luôn TLS 1.3 vào handshake → vừa 1-RTT/0-RTT nhanh vừa mã hóa mặc định"
  },
  "c-189": {
    "choices": [
      "Hàng đợi không giới hạn làm đứt backpressure, phình RAM tới OOM và mất sạch dữ liệu.",
      "DB chậm phải dùng bounded queue/credit bóp ngược từ stage xử lý về tới tầng ingest.",
      "Khi ingest quá tải vẫn phải xả tải có kiểm soát: báo giảm tốc, bỏ gói nhẹ hoặc ngắt quota.",
      "Gom batch tăng throughput ghi DB nhưng phải kèm timeout tối đa để giữ độ trễ ổn định."
    ],
    "tip": "Backpressure chuẩn: queue có trần truyền ngược + ingest biết xả tải + batch DB có timeout"
  },
  "c-190": {
    "choices": [
      "Tạo hàng nghìn thread chỉ để sleep(RTO) làm cạn RAM và kiệt sức vì context switch.",
      "Một timer chung gửi lại cả cửa sổ gây lãng phí băng thông nghiêm trọng khi chỉ mất 1 gói.",
      "Quét tuần tự O(N) sau mỗi lần receive() gây nghẽn CPU khi số gói in-flight lớn.",
      "Min-heap deadline + timeout theo gói sớm nhất đạt O(log N) trên 1 thread không lãng phí."
    ],
    "tip": "Hàng nghìn timer trên 1 thread → nhét deadline vào Priority Queue, select theo đỉnh heap"
  },
  "c-191": {
    "choices": [
      "Vòng đời pool: tạo sẵn → cho mượn → trả về tái sử dụng → đóng bỏ khi hết hạn hoặc hỏng.",
      "Tạo TCP mới mỗi lần borrow là không dùng pool; pool sinh ra để tái sử dụng kết nối sẵn.",
      "Kết nối đã evicted vì hỏng hoặc quá tuổi thọ sẽ bị đóng socket hẳn chứ không dùng lại.",
      "Pool thường kiểm tra nhanh (isValid/ping) để tránh giao nhầm kết nối chết cho ứng dụng."
    ],
    "tip": "Vòng đời pool: Tạo → Mượn (check sống) → Trả → Hết hạn/hỏng thì hủy hẳn"
  },
  "c-192": {
    "choices": [
      "Bộ WS-* là tùy chọn mở rộng cho bài toán phức tạp, không hề bắt buộc cho mọi SOAP.",
      "Thêm mã hóa, chữ ký XML và định tuyến chắc chắn làm tăng độ trễ chứ không bao giờ giảm.",
      "Triển khai đủ WS-* làm phình kích thước gói, tốn CPU parse XML và rất khó cấu hình gỡ lỗi.",
      "Dùng WS-* đầy đủ cho dịch vụ nội bộ 1 client đồng bộ là phức tạp hóa thừa và tăng overhead."
    ],
    "tip": "WS-* chỉ hợp hệ thống phân tán phức tạp; dịch vụ nội bộ đơn giản dùng đủ bộ chỉ tự làm khổ mình"
  },
  "c-193": {
    "choices": [
      "BBRv1 không giảm tốc khi mất gói nên CUBIC không thể thắng băng thông ở buffer nông.",
      "Hai thuật toán khác hẳn cơ chế (model-based vs loss-based), không chia đều theo AIMD.",
      "BBRv1 bơm 2×BDP làm tràn buffer nông; CUBIC sợ mất gói giảm cwnd liên tục nên thua trắng.",
      "BBRv1 vẫn giữ tốc độ truyền rất cao chứ không kéo cả hai luồng tụt throughput về 0."
    ],
    "tip": "Buffer nông + BBRv1 gặp CUBIC: BBRv1 lờ mất gói chiếm sạch băng thông, CUBIC co cwnd liên tục"
  },
  "c-194": {
    "choices": [
      "Sai chữ đầu: SOAP là Simple chứ không phải Service Oriented.",
      "Sai tên gọi: không phải Standard Object Application Protocol.",
      "Sai tên gọi: không phải Simple Open Application Protocol.",
      "SOAP nguyên gốc viết tắt của Simple Object Access Protocol."
    ],
    "tip": "SOAP = Simple Object Access Protocol (xà phòng đơn giản truy cập đối tượng)"
  },
  "c-195": {
    "choices": [
      "Multi-reactor chạy N event loop theo số core, chia kết nối bằng round-robin hoặc SO_REUSEPORT.",
      "Tăng buffer chỉ giảm nhẹ số syscall read(), vẫn tắc hoàn toàn trên 1 core duy nhất.",
      "Chuyển sang blocking mode phá vỡ mô hình event-driven và làm treo các kết nối khác.",
      "Tăng độ ưu tiên không thể biến 1 thread đơn lẻ chạy song song trên nhiều core CPU."
    ],
    "tip": "1 event loop nghẽn 1 core → nâng cấp Multi-Reactor: mỗi core 1 loop, chia bằng SO_REUSEPORT"
  },
  "c-196": {
    "choices": [
      "Độ công bằng BBR vs CUBIC phụ thuộc cực mạnh vào buffer nông hay sâu so với BDP.",
      "5 giây quá ngắn so với chu kỳ dò BtlBw của BBR (8–10 giây) và thời gian hội tụ của CUBIC.",
      "Đi qua hai bottleneck tách biệt thì hai luồng không cạnh tranh chung, không đo được fairness.",
      "Lặp nhiều lần, bỏ pha warm-up và báo cáo trung bình kèm độ lệch mới đủ tin cậy thống kê."
    ],
    "tip": "Test fairness BBR vs CUBIC: phải thử cả buffer nông/sâu, chạy đủ lâu, bỏ warm-up và lặp nhiều lần"
  },
  "c-197": {
    "choices": [
      "Tạo client/pool mới mỗi request phá hủy tái sử dụng kết nối, tốn handshake và cạn port.",
      "Bulkhead tách pool riêng từng dependency để 1 dịch vụ chậm không làm chết lây dịch vụ khác.",
      "Circuit breaker + timeout cắt mạch nhanh khi lỗi kéo dài, giải phóng ngay kết nối đang treo.",
      "Giới hạn idle time và lifetime giúp thu hồi kết nối thừa và làm mới kết nối cũ hỏng ngầm."
    ],
    "tip": "Giữ microservice sống khỏe: Bulkhead (chia khoang) + Circuit Breaker (cắt mạch) + Idle/Lifetime"
  },
  "c-198": {
    "choices": [
      "Active, idle và pending phản ánh tức thời tải đang chạy, dự trữ rảnh và lượng thread xếp hàng.",
      "Số dòng code tầng DAO là chỉ số mã nguồn tĩnh, không liên quan vận hành pool.",
      "Dung lượng đĩa trống của client không phản ánh áp lực kết nối hay nghẽn DB pool.",
      "Phân phối thời gian chờ và giữ kết nối giúp phân biệt thiếu pool với SQL chậm hay leak."
    ],
    "tip": "Soi sức khỏe DB pool nhìn ngay: active/idle/pending + thời gian chờ (wait) & giữ (usage)"
  },
  "c-199": {
    "choices": [
      "IP Record Route ít được router hỗ trợ và chỉ lưu tối đa được 9 địa chỉ IPv4.",
      "Tăng TTL từ 1, 2, 3... để từng router dọc đường hết TTL trả ICMP Time Exceeded lộ IP.",
      "Router chặn truy vấn SNMP từ bên ngoài nên không thể đọc bảng định tuyến.",
      "Router không chuyển tiếp gói broadcast qua các mạng khác nhau."
    ],
    "tip": "Traceroute bóc từng hop bằng cách tăng TTL=1, 2, 3... để router tự khai IP qua Time Exceeded"
  },
  "c-200": {
    "choices": [
      "8 thread chỉ hợp tác vụ thuần CPU; chờ 90 ms sẽ bỏ phí 90% sức mạnh CPU.",
      "16 thread vẫn quá nhỏ so với tỉ lệ chờ/tính 9:1, làm CPU vẫn nhàn rỗi nhiều.",
      "N = 8 × (1 + 90 ÷ 10) = 8 × 10 = 80 thread giúp lấp đầy CPU trong lúc chờ I/O.",
      "800 thread gấp 10 lần mức tối ưu, gây phình RAM stack và quá tải context switch."
    ],
    "tip": "Công thức Brian Goetz: N = Ncpu × (1 + wait ÷ compute) = 8 × (1 + 9) = 80"
  },
  "c-201": {
    "choices": [
      "Reno dựa trên mất gói, không coi việc RTT tăng dần là tín hiệu nghẽn (đó là Vegas).",
      "3 duplicate ACK báo mất gói nhẹ, kích hoạt Fast Retransmit và Fast Recovery giảm nửa cwnd.",
      "Dựa vào sụt giảm delivery rate là đặc trưng của BBR chứ không phải TCP Reno.",
      "RTO hết hạn báo nghẽn nặng, ép Reno hạ cwnd về 1 MSS và chạy lại Slow Start."
    ],
    "tip": "TCP Reno loss-based chỉ nhận 2 tín hiệu mất gói: nhẹ = 3 dup ACK, nặng = hết RTO"
  },
  "c-202": {
    "choices": [
      "IP_ADD_MEMBERSHIP dùng ip_mreq cho ASM (*,G), không chỉ định được địa chỉ nguồn S.",
      "IP_ADD_SOURCE_MEMBERSHIP với cấu trúc ip_mreq_source chỉ định đủ nhóm, interface và nguồn S.",
      "IP_MULTICAST_IF dùng ở phía gửi để chọn card mạng xuất gói multicast.",
      "SO_BINDTODEVICE chỉ gắn socket vào 1 interface mạng chứ không gửi lệnh join multicast."
    ],
    "tip": "Join SSM (S,G) trên Linux dùng IP_ADD_SOURCE_MEMBERSHIP cùng struct ip_mreq_source"
  },
  "c-203": {
    "choices": [
      "Tắt connection migration làm mất ưu điểm lớn nhất của QUIC khi client đổi mạng di động.",
      "L4 load balancer không giải mã TLS để đọc cookie HTTP của tầng ứng dụng L7.",
      "Tăng idle timeout không ngăn được L4 băm 4-tuple mới đẩy nhầm gói sang server khác.",
      "Định tuyến theo Connection ID (nhúng server ID chuẩn QUIC-LB) giữ đúng backend dù đổi IP."
    ],
    "tip": "QUIC đổi IP vẫn giữ phiên nhờ CID → Load balancer phải route theo CID (QUIC-LB) thay 4-tuple"
  },
  "c-204": {
    "choices": [
      "1250 byte × 8 = 10.000 bit; chia cho RTT 0,1 s được tốc độ tối đa 100 kbps.",
      "1 Mbps là sai bậc lũy thừa gấp 10 lần kết quả tính đúng.",
      "10 Mbps là sai bậc lũy thừa gấp 100 lần kết quả tính đúng.",
      "12,5 kbps là bẫy quên nhân 8 đổi byte sang bit (12,5 KB/s chứ không phải kbps)."
    ],
    "tip": "Stop-and-Wait: (1250 × 8 bit) ÷ 0,1 s = 100.000 bps = 100 kbps (nhớ nhân 8 đổi sang bit)"
  },
  "c-205": {
    "choices": [
      "Signal chỉ báo ngắt sự kiện ngắn, không truyền khối dữ liệu lớn.",
      "Anonymous pipe phải copy dữ liệu hai lần qua bộ đệm kernel.",
      "Unix Domain Socket vẫn tốn chi phí syscall copy qua kernel.",
      "Hai tiến trình đọc ghi chung vùng RAM vật lý, zero-copy payload."
    ],
    "tip": "Cùng host dữ liệu lớn → Shared memory: chung RAM, không copy qua kernel."
  },
  "c-206": {
    "choices": [
      "Không phải mặc định HikariCP; giá trị chuẩn trong HikariConfig là 10.",
      "Không phải mặc định HikariCP; pool mặc định chỉ giữ tối đa 10 kết nối.",
      "HikariConfig đặt maximumPoolSize mặc định bằng 10 kết nối.",
      "Mức 100 quá lớn dễ làm nghẽn DB; mặc định HikariCP là 10."
    ],
    "tip": "HikariCP thích pool gọn nhẹ: maximumPoolSize mặc định đúng tròn 10."
  },
  "c-207": {
    "choices": [
      "Nhiều consumer chạy tốc độ khác nhau sẽ làm đảo lộn thứ tự xong.",
      "Cùng key vào chung partition chạy tuần tự, khác key chạy song song.",
      "Gắn seq giúp stage tổng hợp phía sau sắp xếp lại đúng thứ tự.",
      "Data skew dồn tải vào một hot partition làm nghẽn độ song song."
    ],
    "tip": "Chung FIFO dễ loạn thứ tự; chia theo key giữ thứ tự nhưng coi chừng hot key."
  },
  "c-208": {
    "choices": [
      "L7 đính header X-Forwarded-For, còn L4 chèn tiền tố PROXY protocol.",
      "LB proxy vẫn tự mở TCP mới tới backend nên IP nguồn vẫn là LB.",
      "TCP_NODELAY chỉ tắt thuật toán Nagle, không truyền IP client.",
      "IP hash chỉ chọn backend cố định, không gửi IP thật xuống."
    ],
    "tip": "Muốn lộ IP gốc qua proxy: L7 dùng X-Forwarded-For, L4 dùng PROXY protocol."
  },
  "c-209": {
    "choices": [
      "Cần warm-up để JIT tối ưu mã nóng và ổn định bộ nhớ trước khi đo.",
      "Chạy chung máy gây tranh chấp CPU, RAM và NIC, làm sai kết quả.",
      "Trung bình che giấu các gai trễ lớn khi hệ thống gần ngưỡng bão hòa.",
      "p95 và p99 phản ánh đuôi độ trễ thực tế mà số trung bình bỏ sót."
    ],
    "tip": "Benchmark JVM chuẩn: warm-up cho JIT chạy xong, báo cáo đủ p95/p99."
  },
  "c-210": {
    "choices": [
      "Gửi tối đa tới khi lỗi làm hàng đợi phình to và dễ sập consumer.",
      "Hạ về 0 khi trễ tăng nhẹ gây sụt thông lượng và dao động mạnh.",
      "Tăng chậm cộng tính và giảm nhanh nhân tính giúp hội tụ ổn định.",
      "Tăng cấp số nhân liên tục nhanh chóng làm tràn hàng đợi consumer."
    ],
    "tip": "AIMD chuẩn mực: lên thang bộ từ từ, xuống cầu trượt thật nhanh."
  },
  "c-211": {
    "choices": [
      "Thread pool tái sử dụng thread nên không tự xóa ThreadLocal.",
      "Dữ liệu cũ còn bám trên thread gây rò rỉ chéo sang request sau.",
      "Mỗi thread giữ bản sao ThreadLocal riêng chứ không dùng chung.",
      "JVM không ném IllegalStateException khi tái sử dụng thread cũ."
    ],
    "tip": "Dùng ThreadLocal trong pool nhớ gọi remove() trong finally kẻo rò rỉ user."
  },
  "c-212": {
    "choices": [
      "Nâng ngưỡng lên 1 GB chỉ làm ngốn RAM nhiều hơn trước khi tràn.",
      "Gọi flush() liên tục không làm mạng backend thoát nghẽn nhanh hơn.",
      "Tăng thread pool không mở rộng băng thông ghi ra backend chậm.",
      "Tắt autoRead client để đẩy backpressure qua TCP, bật lại khi writable."
    ],
    "tip": "Backend nghẽn không writable → tắt autoRead phía client để kìm tốc độ đọc."
  },
  "c-213": {
    "choices": [
      "Hàm async def không có await I/O vẫn khóa cứng event loop đơn luồng.",
      "ProcessPoolExecutor né được GIL và giải phóng event loop asyncio.",
      "Nhận thêm kết nối chỉ làm hàng đợi chờ event loop dài thêm.",
      "sleep(0) chỉ nhường loop chốc lát rồi 50 ms CPU vẫn chặn tiếp."
    ],
    "tip": "Asyncio gặp tác vụ CPU nặng: đẩy sang ProcessPoolExecutor để né GIL."
  },
  "c-214": {
    "choices": [
      "iperf3 chuyên đo băng thông mạng TCP/UDP, không đo I/O đĩa.",
      "ping chỉ kiểm tra kết nối và RTT bằng gói ICMP, không đo lưu trữ.",
      "fio là công cụ benchmark đĩa chuẩn có engine io_uring trực tiếp.",
      "traceroute dùng dò đường đi các hop mạng, không phải test I/O."
    ],
    "tip": "Đo I/O lưu trữ với io_uring → dùng fio --ioengine=io_uring."
  },
  "c-215": {
    "choices": [
      "Cipher suite AEAD chuẩn nằm trong 5 bộ hợp lệ của TLS 1.3.",
      "Dùng RSA tĩnh và CBC kém an toàn nên đã bị loại khỏi TLS 1.3.",
      "Thuật toán RC4 đã bị bẻ gãy và bị xóa bỏ từ lâu trước TLS 1.3.",
      "Cipher suite AEAD chuẩn của TLS 1.3 dùng ChaCha20 và Poly1305."
    ],
    "tip": "TLS 1.3 chỉ giữ 5 bộ AEAD tinh gọn (AES-GCM, AES-CCM, ChaCha20-Poly1305)."
  },
  "c-216": {
    "choices": [
      "Hủy mutex đang có luồng chờ là lỗi UB và không sửa dữ liệu dở.",
      "mmap() không có cơ chế timeout để tự mở khóa mutex bỏ rơi.",
      "Robust mutex báo EOWNERDEAD để B sửa state rồi gọi consistent().",
      "volatile chỉ tránh tối ưu thanh ghi, không xử lý chủ khóa bị crash."
    ],
    "tip": "Chủ mutex shared memory chết → dùng ROBUST bắt EOWNERDEAD rồi consistent()."
  },
  "c-217": {
    "choices": [
      "Chỉ một luồng chạm state phòng nên không cần khóa từng entity.",
      "Duy nhất một luồng cập nhật state giúp loại bỏ hoàn toàn race condition.",
      "Loop đơn luồng chỉ chạy trên 1 core; đa nhân chia theo nhiều phòng.",
      "Sự kiện chạy tuần tự giúp deterministic, dễ tái hiện lỗi và debug."
    ],
    "tip": "1 phòng 1 thread loop: sạch race condition, dễ tái hiện debug, không cần lock."
  },
  "c-218": {
    "choices": [
      "ulimit -n chỉ tăng số file descriptor, không mở syscall bị seccomp chặn.",
      "Thăm dò lỗi EPERM/ENOSYS lúc khởi động rồi fallback về epoll an toàn.",
      "Thoát ngay làm app mất khả năng chạy trên container mặc định.",
      "Dù chạy root vẫn có thể bị seccomp hoặc kernel cũ từ chối syscall."
    ],
    "tip": "io_uring bị EPERM/ENOSYS trong container → probe sớm rồi fallback sang epoll."
  },
  "c-219": {
    "choices": [
      "Netty tự quản lý pooled buffer theo cache thread, không phải lỗi GC.",
      "Tăng lên 500 arena càng làm phân mảnh và ngốn thêm bộ nhớ.",
      "500 thread giữ PoolThreadCache riêng; cần tắt cache cho thread thường.",
      "Tăng chunk 1 GB khiến mỗi lần cấp mới chiếm khối RAM khổng lồ."
    ],
    "tip": "Netty pool phình trên thread thường: do thread-local cache, tắt useCacheForAllThreads."
  },
  "c-220": {
    "choices": [
      "STORE +FLAGS (\\Deleted) mới chỉ đánh dấu cờ chứ chưa xóa ngay.",
      "IMAP xóa theo hai bước: gắn cờ \\Deleted rồi EXPUNGE hoặc CLOSE.",
      "DELE là lệnh xóa của giao thức POP3, không phải cú pháp IMAP.",
      "UID EXPUNGE chỉ dọn đúng danh sách UID chỉ định, tránh xóa nhầm."
    ],
    "tip": "Xóa IMAP gồm 2 bước: gắn cờ \\Deleted → EXPUNGE (hoặc UID EXPUNGE)."
  },
  "c-221": {
    "choices": [
      "Timeout coi là nghẽn nặng nên TCP Reno hạ cwnd về 1 MSS chạy slow start.",
      "Hạ về 1 MSS khi gặp 3 dup ACK là TCP Tahoe, Reno dùng Fast Recovery.",
      "3 dup ACK chứng tỏ gói sau vẫn tới đích nên chỉ giảm cwnd một nửa.",
      "Cả hai tình huống đều cập nhật ssthresh bằng một nửa FlightSize."
    ],
    "tip": "Reno: Timeout rớt 1 MSS; 3 dup ACK chỉ cưa đôi cwnd (Fast Recovery)."
  },
  "c-222": {
    "choices": [
      "Giữ kết nối suốt phiên là đặc điểm của chế độ session pooling.",
      "Kết nối đổi chủ sau mỗi transaction làm mất SET, temp table, LISTEN.",
      "Lệnh lẻ vẫn chạy bình thường ở chế độ autocommit transaction ngầm.",
      "PgBouncer vẫn kết hợp tốt phía trước connection pool của ứng dụng."
    ],
    "tip": "PgBouncer transaction pooling: kết thúc transaction là trả connection, mất state session."
  },
  "c-223": {
    "choices": [
      "sendfile() bỏ qua user space nên CPU không còn phải copy dữ liệu.",
      "Dữ liệu đi thẳng trong kernel page cache ra NIC, không qua heap app.",
      "Socket buffer chỉ nhận descriptor địa chỉ, không copy dữ liệu bằng CPU.",
      "Zero-copy hoàn toàn qua CPU: chỉ còn 2 lượt DMA đĩa → cache → NIC."
    ],
    "tip": "sendfile() + scatter-gather DMA: 0 copy CPU, chỉ 2 lượt DMA đĩa → cache → NIC."
  },
  "c-224": {
    "choices": [
      "P2C bốc ngẫu nhiên chứ không cố định hai backend mạnh nhất.",
      "Gửi song song hai nơi để lấy kết quả sớm là kỹ thuật hedged request.",
      "Bốc ngẫu nhiên 2 backend rồi chọn bên tải nhẹ hơn để tránh dồn cục.",
      "P2C chọn ngẫu nhiên trong toàn bộ pool chứ không lấy 2 máy đầu."
    ],
    "tip": "Power of Two Choices: bốc đại 2 máy, chọn máy rảnh hơn — nhẹ mà rất đều."
  },
  "c-225": {
    "choices": [
      "QPACK sinh ra để tránh HOL blocking trên QUIC, không phải nén gấp 10 lần.",
      "HPACK đòi giải mã tuần tự nên các stream QUIC đến lệch sẽ bị kẹt.",
      "QPACK tách stream encoder/decoder riêng để đồng bộ bảng động độc lập.",
      "Có thể chỉnh giới hạn chặn stream để cân bằng giữa tỷ lệ nén và độ trễ."
    ],
    "tip": "HTTP/3 trên QUIC mất thứ tự stream → dùng QPACK tách stream bảng động tránh HOL."
  },
  "c-226": {
    "choices": [
      "Lỗi này là bị lợi dụng khuếch đại DDoS, không phải tràn sequence number.",
      "Tăng RTO không ngăn được kẻ tấn công giả IP nguồn trên UDP.",
      "40 byte kích 100 MB gây amplification DDoS; cần cookie xác thực IP trước.",
      "Giảm chunk size không chặn được việc xả 100 MB vào IP nạn nhân giả mạo."
    ],
    "tip": "Gói nhỏ UDP đổi file lớn dễ thành amplification DDoS → bắt tay cookie xác minh IP."
  },
  "c-227": {
    "choices": [
      "ACK 5 hay 6 nghĩa là gói 3 đã nhận được rồi, sai với trạng thái thiếu gói 3.",
      "Receiver vẫn đang chờ liền mạch từ gói 3 nên báo ACK 3 hai lần.",
      "Cumulative ACK báo số thứ tự kỳ vọng tiếp theo, không báo gói lẻ 4, 5.",
      "Receiver vẫn gửi duplicate ACK ngay để sender sớm phát hiện mất gói."
    ],
    "tip": "Cumulative ACK = gói tiếp theo đang thiếu (mất 3 thì nhận 4, 5 vẫn hô ACK 3)."
  },
  "c-228": {
    "choices": [
      "Dùng chung phiên bản Remote interface là điều kiện đúng để gọi RMI.",
      "Tham số truyền theo giá trị buộc phải Serializable kẻo lỗi tuần tự hóa.",
      "Các kiểu nguyên thủy như int, boolean được RMI hỗ trợ truyền sẵn.",
      "Phía nhận thiếu class trên classpath sẽ gặp ClassNotFoundException."
    ],
    "tip": "Tham số RMI cần 2 thứ: triển khai Serializable và có sẵn class ở bên nhận."
  },
  "c-229": {
    "choices": [
      "Capacity bằng 0; luồng put() và take() phải khớp cặp trao tay trực tiếp.",
      "Không có bộ đệm chứa phần tử nên không có chuyện lưu 1 phần tử rồi ghi đè.",
      "ArrayBlockingQueue không có capacity mặc định 16 và có vùng đệm thật.",
      "SynchronousQueue hỗ trợ đồng bộ nhiều producer và nhiều consumer."
    ],
    "tip": "SynchronousQueue = sức chứa 0, trao tay trực tiếp giữa put() và take()."
  },
  "c-230": {
    "choices": [
      "Lọc Type = 0 để chỉ lấy Echo Reply, bỏ qua Request hay các gói lỗi ICMP.",
      "TTL gói về xuất phát từ máy đích trừ số hop nên không bằng TTL gửi.",
      "ICMP chạy trực tiếp trên IP, không có trường port để bind lọc.",
      "Đối chiếu Identifier (thường gán theo PID) để khớp đúng tiến trình ping."
    ],
    "tip": "Lọc ping reply trên raw socket: bắt Type = 0 (Echo Reply) và khớp Identifier."
  },
  "c-231": {
    "choices": [
      "Receive buffer đầy kéo rwnd về 0, đầy tiếp send buffer và chặn write().",
      "TCP truyền tin cậy nên tuyệt đối không tự vứt bỏ dữ liệu ứng dụng.",
      "Kết nối vẫn giữ nguyên và dùng zero-window probe để thăm dò tiếp.",
      "TCP không bao giờ tự động đổi sang giao thức UDP khi đầy buffer."
    ],
    "tip": "TCP Flow Control: đích ngừng đọc → rwnd=0 → đầy send buffer → kìm write()."
  },
  "c-232": {
    "choices": [
      "Mã hóa nội dung là chức năng của TLS, không phải của connection pool.",
      "Tự động retry thuộc về lớp resilience logic, không do pool đảm nhận.",
      "Giữ sẵn kết nối TCP/TLS tới host giúp tránh tốn RTT bắt tay lặp lại.",
      "Phân mảnh gói tin là việc của tầng TCP/IP chứ không phải mục tiêu pool."
    ],
    "tip": "HTTP connection pool = tái sử dụng TCP/TLS keep-alive để né RTT bắt tay lại."
  },
  "c-233": {
    "choices": [
      "free() chỉ trả vùng nhớ heap được cấp phát qua malloc()/calloc().",
      "close() chỉ đóng file descriptor, vùng nhớ đã mmap() vẫn còn ánh xạ.",
      "munmap() là system call đối ứng dùng để gỡ bỏ ánh xạ của mmap().",
      "shm_unlink() xóa tên shared memory trong /dev/shm chứ không unmap."
    ],
    "tip": "Cặp bài trùng POSIX: mở bằng mmap() thì đóng ánh xạ bằng munmap()."
  },
  "c-234": {
    "choices": [
      "SEI là interface dịch vụ Web, không chứa cấu hình kết nối database.",
      "WSDL vẫn là đặc tả XML độc lập ngôn ngữ; SEI không thay thế WSDL.",
      "SEI khai báo giao diện hợp đồng nghiệp vụ tách rời với lớp cài đặt.",
      "SEI dùng trực tiếp cho cả server cài đặt lẫn client proxy thực tế."
    ],
    "tip": "SEI (Service Endpoint Interface) = bản hợp đồng interface tách biệt lớp triển khai."
  },
  "c-235": {
    "choices": [
      "Event loop chạy chung một thread nên mọi kết nối khác đều đứng hình.",
      "Reactor/IOLoop đơn luồng không tự chuyển sang thread khác khi bị chặn.",
      "time.sleep(2) khóa cứng luồng event loop khiến cả server chờ 2 giây.",
      "Dùng timer bất đồng bộ hoặc đẩy việc chặn sang thread qua executor."
    ],
    "tip": "Đừng bao giờ sleep đồng bộ trên Event Loop; dùng timer async hoặc thread executor."
  },
  "c-236": {
    "choices": [
      "Tăng lên 64 MB càng nhét thêm nhiều giây tin cũ vào kernel buffer.",
      "TCP_NODELAY chỉ tắt Nagle, không dọn được hàng đợi 8 MB trong kernel.",
      "Gửi batch 10 giây tự tạo độ trễ quá lớn cho dữ liệu thời gian thực.",
      "Giữ hàng đợi ở app bằng buffer nhỏ hoặc TCP_NOTSENT_LOWAT để đè tin cũ."
    ],
    "tip": "Real-time sợ tin cũ kẹt kernel → thu nhỏ send buffer hoặc TCP_NOTSENT_LOWAT để đè tin mới."
  },
  "c-237": {
    "choices": [
      "Receiver không biết sender có phát tiếp hay không để tự NACK bừa.",
      "Giao thức tự xây trên UDP nên không có timeout TCP của kernel xử lý.",
      "Heartbeat/flush báo seq cao nhất giúp receiver soi ra gói cuối bị rơi.",
      "Tăng TTL chỉ tránh hết hop router, không chống rơi gói do nghẽn mạng."
    ],
    "tip": "Mất gói đuôi không có gap sau → sender gửi heartbeat báo max seq đã phát."
  },
  "c-238": {
    "choices": [
      "SecurityManager kiểm soát quyền lúc runtime, không tham gia biên dịch.",
      "RMI Registry vẫn chạy bình thường mà không bắt buộc SecurityManager.",
      "Kiểm tra sandbox bảo mật không phải nguyên nhân làm nghẽn mạng.",
      "Server có thể tải động bytecode độc từ client và chạy full quyền (RCE)."
    ],
    "tip": "RMI mở codebase + tắt SecurityManager = nạp bytecode lạ chạy full quyền trên server."
  },
  "c-239": {
    "choices": [
      "flush() chỉ đẩy dữ liệu gửi đi, bên nhận TCP vẫn gộp hoặc tách stream.",
      "Dùng LineReceiver hoặc tự buffer tách framing từ luồng byte TCP.",
      "Tắt Nagle bên gửi không đảm bảo bên nhận đọc trọn từng thông điệp.",
      "Đổi sang UDP sẽ đánh mất độ tin cậy và thứ tự vốn có của TCP."
    ],
    "tip": "TCP là byte-stream không ranh giới → Twisted dùng LineReceiver hoặc buffer tách khung."
  },
  "c-240": {
    "choices": [
      "Từ DEAD không có chuyển trạng thái sang ATTACK nên bỏ qua lệnh an toàn.",
      "Tự hồi sinh unit từ gói tin muộn hoặc gian lận làm hỏng luật game.",
      "Chuyển unit chết về IDLE làm sai lệch trạng thái thực trên server.",
      "Ném lỗi làm chết game loop sẽ đánh sập phòng chơi chỉ vì 1 gói tin."
    ],
    "tip": "FSM chuẩn trên game server: sự kiện không có transition hợp lệ thì bỏ qua an toàn."
  },
  "c-241": {
    "choices": [
      "Tạo process riêng mỗi kết nối rất nặng RAM và tốn context switch.",
      "Ít thread dùng selector (epoll/kqueue) lắng nghe loạt socket non-blocking.",
      "Mỗi kết nối một thread blocking là mô hình truyền thống, tốn bộ nhớ.",
      "Fork/Join dùng chia nhỏ tác vụ CPU song song, không phải giám sát I/O."
    ],
    "tip": "Reactor = ít thread + selector rình nhiều socket non-blocking rồi dispatch sự kiện."
  },
  "c-242": {
    "choices": [
      "Hàng đợi trước stage 3 đang rỗng vì stage 3 rảnh việc, không bị nghẽn.",
      "Stage 1 đẩy nhanh mới làm đầy hàng đợi ngay trước stage 2.",
      "Trước đầy sau rỗng chứng tỏ stage 2 xử lý chậm nhất, là nút cổ chai.",
      "Đây là dấu hiệu quá tải cục bộ ở stage 2, không phải lỗi hàng đợi."
    ],
    "tip": "Hàng đợi trước đầy, sau rỗng → nút cổ chai nằm chính giữa (stage 2)."
  },
  "c-243": {
    "choices": [
      "readLine() sẽ cắt đứt sai dữ liệu khi gặp CRLF nằm trong literal {n}.",
      "Untagged (*) có thể là thông báo trạng thái bất đồng bộ, không chỉ kết quả lệnh.",
      "Gặp literal {n} phải đọc chính xác n byte bất chấp chứa ký tự CRLF.",
      "Server có quyền đẩy phản hồi untagged bất kỳ lúc nào trước tagged."
    ],
    "tip": "Viết parser IMAP nhớ 2 bẫy: đọc đủ n byte literal {n} và untagged (*) xen ngang."
  },
  "c-244": {
    "choices": [
      "Thẻ XML dày đặc khiến kích thước gói tin và chi phí parse cao hơn JSON.",
      "SOAP nặng nề hơn REST/JSON và chậm hơn hẳn giao thức nhị phân gRPC.",
      "Hệ thống mới dùng REST/gRPC cần gateway hoặc adapter để nối với SOAP.",
      "Đổi schema mà không đồng bộ WSDL sẽ làm client giải mã thất bại."
    ],
    "tip": "Vận hành SOAP thực tế: XML nặng overhead, khó nối REST/gRPC, phải giữ chuẩn WSDL."
  },
  "c-245": {
    "choices": [
      "CPU DB mới 35% nên DB còn dư sức, chưa phải nâng cấp phần cứng.",
      "Acquire time cao là do xếp hàng chờ 10 slot pool, không phải lỗi JDBC.",
      "Tăng pool hợp lý vì DB còn tải dư và giới hạn concurrency đầu vào.",
      "TCP_NODELAY không giải quyết tình trạng 500 luồng tranh nhau 10 kết nối."
    ],
    "tip": "Acquire time cao + CPU DB thấp → nghẽn ở pool nhỏ: nới pool vừa phải + chặn tải đầu vào."
  },
  "c-246": {
    "choices": [
      "Kernel không tự nhân bản đối tượng Java heap buffer cho mỗi socket.",
      "NIO cache direct buffer tạm 50 MB trên từng thread làm native RAM phình.",
      "SocketChannel không có chức năng tự nén dữ liệu vào bộ nhớ native.",
      "GC vẫn chạy bình thường nhưng cache ThreadLocal giữ chặt direct buffer."
    ],
    "tip": "Ghi HeapByteBuffer lớn nhiều thread → NIO cache direct buffer tạm gây phình native RAM."
  },
  "c-247": {
    "choices": [
      "Tăng buffer chung gấp 10 càng làm tin nhịp tim xếp hàng trễ nặng hơn.",
      "Drop ngẫu nhiên dễ vứt nhầm dữ liệu nhịp tim sống còn của bệnh nhân.",
      "Gom batch mỗi phút gây trễ tối thiểu hàng chục giây, không đạt real-time.",
      "Tách hàng đợi ưu tiên cho nhịp tim và xả bớt log debug khi quá tải."
    ],
    "tip": "Tin khẩn đi chung hàng dễ kẹt HOL → tách queue ưu tiên + load shedding tin rác trước."
  },
  "c-248": {
    "choices": [
      "WS-SecurityPolicy mở rộng WS-Policy để khai báo ràng buộc WS-Security.",
      "WS-Addressing chỉ lo định tuyến địa chỉ thông điệp, không mô tả bảo mật.",
      "UDDI Publish API dùng đăng ký dịch vụ lên danh bạ, không mô tả bảo mật.",
      "XSD chỉ định nghĩa cấu trúc kiểu XML, không diễn tả chính sách bảo mật."
    ],
    "tip": "WS-Policy muốn nói chuyện bảo mật WS-Security → ghép đôi với WS-SecurityPolicy."
  },
  "c-249": {
    "choices": [
      "UIDVALIDITY là metadata của mailbox, không liên quan đổi mật khẩu.",
      "Thay đổi UIDVALIDITY không yêu cầu gửi lại thư đã phát đi trước đó.",
      "UID cũ có thể bị gán cho thư khác nên phải xóa cache và sync lại từ đầu.",
      "Bỏ qua sự thay đổi này sẽ khiến client hiển thị nhầm lẫn nội dung thư."
    ],
    "tip": "UIDVALIDITY đổi nghĩa là sổ UID cũ vô hiệu → xóa cache, sync lại mailbox từ đầu."
  },
  "c-250": {
    "choices": [
      "PIM-SM qua cây chung (*,G) tại RP rồi chuyển SPT; PIM-SSM dựng thẳng (S,G).",
      "Ngược hoàn toàn: PIM-SM mới dùng RP, còn PIM-SSM bỏ qua RP.",
      "PIM-SSM không cần RP vì receiver đã biết đích danh nguồn phát S.",
      "Flood-and-prune là cơ chế của PIM-DM (Dense Mode), không phải PIM-SSM."
    ],
    "tip": "PIM-SM (ASM) qua RP (*,G) rồi chuyển SPT; PIM-SSM biết sẵn S nên dựng thẳng (S,G)."
  },
  "c-251": {
    "choices": [
      "Document-style kết hợp rất phổ biến với WSDL theo chuẩn WS-I.",
      "Document-style chạy bình thường và phổ biến nhất qua giao thức HTTP.",
      "Thông báo lỗi qua thẻ <soap:Fault> vẫn được hỗ trợ đầy đủ như RPC-style.",
      "Body chứa trọn tài liệu XML khớp XSD, tách biệt khỏi chữ ký tên hàm."
    ],
    "tip": "Document-style: Body là tài liệu XML khớp XSD, không ép theo khung tên hàm RPC."
  },
  "c-252": {
    "choices": [
      "AOI giúp giảm tải để giữ ổn định tick rate, không tự tăng tick rate.",
      "Chống gian lận là nhiệm vụ chính của kiểm tra logic authoritative server.",
      "Lọc entity trong tầm nhìn mỗi người giúp giảm mạnh băng thông và CPU.",
      "Ghép người chơi theo kỹ năng hay sở thích là việc của matchmaking."
    ],
    "tip": "AOI (Area of Interest): chỉ gửi vật thể quanh tầm nhìn để tiết kiệm băng thông & CPU."
  },
  "c-253": {
    "choices": [
      "Không liên quan quyền SQ vì lỗi nằm ở con trỏ đọc vòng đệm CQ.",
      "Không tăng CQ head làm đọc lặp CQE cũ và tắc nghẽn không nhận CQE mới.",
      "Quên báo đã xem CQ không làm con trỏ SQ tail tự reset về 0.",
      "Kernel không ghi đè user_data của CQE đang chờ ứng dụng xác nhận."
    ],
    "tip": "Xử lý xong CQE phải gọi io_uring_cqe_seen để nhích CQ head và giải phóng ô ring."
  },
  "c-254": {
    "choices": [
      "Ring buffer SPSC lock-free bỏ khóa mutex và tránh false sharing cực nhanh.",
      "Xử lý theo batch giúp chia nhỏ chi phí thao tác atomic và điều phối.",
      "Lock và Condition signal trong ArrayBlockingQueue sẽ nghẽn ở mức 1M/s.",
      "synchronizedList khóa thô toàn bộ và tốn O(N) hoặc rác GC, rất chậm."
    ],
    "tip": "1 triệu msg/s (1P1C): dùng SPSC ring buffer lock-free + batch; tránh synchronizedList."
  },
  "c-255": {
    "choices": [
      "Kiểm tra chữ ký số trên nội dung và header thư là nhiệm vụ của DKIM.",
      "Đối chiếu IP máy gửi với danh sách được ủy quyền trong bản ghi DNS TXT.",
      "SPF chỉ xác minh quyền IP gửi của tên miền, không kiểm tra độ dài tiêu đề.",
      "SPF không truy vấn server đích xem tài khoản người nhận có tồn tại không."
    ],
    "tip": "SPF = kiểm tra IP nguồn gửi có nằm trong bản ghi DNS TXT của domain MAIL FROM."
  },
  "c-256": {
    "choices": [
      "rebind() ghi đè liên kết cũ nếu tên đã tồn tại, không ném lỗi.",
      "lookup() chỉ dùng để tra cứu và lấy stub từ Registry theo tên.",
      "list() chỉ liệt kê các tên hiện có trong Registry, không đăng ký mới.",
      "bind() đăng ký remote object với tên mới và ném AlreadyBoundException nếu trùng."
    ],
    "tip": "bind() giữ tên sạch (trùng báo lỗi), rebind() ghi đè thẳng tay"
  },
  "c-257": {
    "choices": [
      "Round-robin chỉ chọn backend lúc nối, không làm cắt cụt response đang truyền.",
      "Tần suất health check không cắt dữ liệu hay gây treo phiên TCP đã thiết lập.",
      "Bỏ sót phần dư khi write() và quên truyền shutdownOutput() gây cắt cụt và treo.",
      "L4 TCP proxy chỉ chuyển tiếp byte thuần, không phân biệt HTTP/1.1 hay HTTP/2."
    ],
    "tip": "TCP là luồng byte hai chiều: ghi nốt phần dư và chuyển tiếp FIN"
  },
  "c-258": {
    "choices": [
      "Server chỉ nghe port UDP quảng bá qua Alt-Svc/SVCB, không nhảy port ngẫu nhiên.",
      "Đua kết nối kiểu Happy Eyeballs giúp chuyển mượt sang HTTP/2 hoặc HTTP/1.1 trên TCP.",
      "Trình duyệt không tự đóng gói (tunnel) lưu lượng QUIC vào trong gói ICMP.",
      "Kết nối TCP 443 vẫn thông nên trình duyệt tự fallback chứ không bó tay báo lỗi."
    ],
    "tip": "QUIC/UDP bị chặn thì trình duyệt đua sang HTTP/2 hoặc 1.1 trên TCP"
  },
  "c-259": {
    "choices": [
      "Kernel không chuyển UDP socket sang TCP hay sinh gói TCP RST.",
      "Nếu firewall cục bộ chặn lúc gửi thì send() đã báo lỗi ngay chứ không thành công.",
      "UDP connect() gắn đích cố định nên kernel ánh xạ ICMP lỗi vào lần recv() kế tiếp.",
      "Giao thức UDP không dùng datagram rỗng để báo hiệu từ chối kết nối."
    ],
    "tip": "UDP connect() không bắt tay nhưng giúp nhận lỗi ICMP ở lần đọc/ghi sau"
  },
  "c-260": {
    "choices": [
      "Cả bind() và rebind() đều do server gọi để đăng ký dịch vụ, không chia client/server.",
      "bind() ném AlreadyBoundException khi trùng tên, còn rebind() ghi đè tham chiếu cũ.",
      "Hai phương thức này chỉ ánh xạ tên-stub trên Registry, không mã hóa dữ liệu.",
      "Hành vi xử lý khi tên đã tồn tại của bind() và rebind() hoàn toàn trái ngược nhau."
    ],
    "tip": "rebind() = replace + bind, chuyên dùng khi server restart đè tên cũ"
  },
  "c-261": {
    "choices": [
      "Kiểm tra tail − head < N đảm bảo còn ô trống, tránh ghi đè dữ liệu chưa đọc.",
      "Tăng buffer gấp 10 chỉ trì hoãn tràn chứ không ngăn ghi đè khi producer quá nhanh.",
      "Bỏ kiểm tra sequence làm mất hoàn toàn đồng bộ đọc/ghi và hỏng dữ liệu nặng hơn.",
      "Reset head và tail về 0 khi đầy sẽ xóa mất chỉ số các phần tử hợp lệ đang chờ đọc."
    ],
    "tip": "Số phần tử đang chờ = tail − head; phải < N mới được ghi tiếp"
  },
  "c-262": {
    "choices": [
      "SecurityManager kiểm soát quyền truy cập file, mạng theo policy khi chạy mã từ xa.",
      "ClassLoader chỉ tìm và nạp bytecode vào JVM chứ không tự kiểm tra quyền tài nguyên.",
      "RMIRegistry chỉ làm danh bạ ánh xạ tên sang stub, không giám sát quyền hệ thống.",
      "ObjectInputStream chỉ giải tuần tự luồng byte thành object, không cấp/chặn quyền OS."
    ],
    "tip": "Nạp code từ xa mà sợ phá máy → cần SecurityManager + file .policy"
  },
  "c-263": {
    "choices": [
      "Tăng timeout lên 60s làm LB chậm phát hiện server chết thật và gây nghẽn worker.",
      "Bỏ hẳn health check khiến LB vẫn đẩy request vào các backend đã sập thật sự.",
      "Health check LB chỉ nên check nông từng node và fail-open khi cả pool cùng lỗi.",
      "Thêm nhiều backend chỉ dồn thêm kết nối làm DB đang chậm càng quá tải hơn."
    ],
    "tip": "Health check LB phải nông (shallow), tránh lỗi DB kéo sập toàn pool"
  },
  "c-264": {
    "choices": [
      "Tắt IGMP snooping chỉ đổi cách switch gửi L2, không khớp được bộ lọc nguồn (S, G).",
      "Dải 232.0.0.0/8 dành cho SSM (S, G) nên không chuyển về ASM nhận mọi nguồn.",
      "Máy nhiều IP làm sender gửi sai nguồn; cần đặt IP_MULTICAST_IF hoặc join đúng nguồn.",
      "Tăng TTL chỉ cho gói đi xa hơn qua router chứ không sửa được lệch IP nguồn."
    ],
    "tip": "SSM dải 232.x khớp chặt cả (S, G): nhiều NIC phải ép nguồn bằng IP_MULTICAST_IF"
  },
  "c-265": {
    "choices": [
      "Quá tải reactor hay thiếu thread pool không sinh cảnh báo lỗi Deferred chưa được hứng.",
      "Gọi callback hai lần ném ngay AlreadyCalledError tại chỗ chứ không đợi lúc GC log.",
      "Failure đi hết chuỗi Deferred mà thiếu errback hứng lỗi nên bị log khi GC thu gom.",
      "Gọi reactor.stop() sau mỗi request sẽ tắt luôn event loop và dừng toàn bộ server."
    ],
    "tip": "Chuỗi Deferred luôn chốt bằng .addErrback() để không lọt lỗi tới lúc GC"
  },
  "c-266": {
    "choices": [
      "Rate-limit ICMP chỉ ảnh hưởng một hop đơn lẻ chứ không giữ 250 ms tới tận đích.",
      "Độ trễ 250 ms giữ tới đích là trễ thật, nhưng cần trace ngược vì định tuyến bất đối xứng.",
      "Traceroute đo tổng RTT cả đi lẫn về nên chưa thể khẳng định nghẽn nằm ở chiều đi.",
      "Server đích rate-limit ICMP không làm hop 8 và các hop trung gian đều trễ 250 ms."
    ],
    "tip": "Traceroute đo RTT hai chiều; đường bất đối xứng phải trace cả hai đầu"
  },
  "c-267": {
    "choices": [
      "Nếu producer lỗi và ngừng gửi thì độ dài hàng đợi sẽ giảm dần về 0 chứ không tăng.",
      "Rò bộ nhớ làm tăng RAM tiến trình chứ không làm số phần tử trong hàng đợi tăng đều.",
      "Tốc độ tiêu thụ của consumer nhỏ hơn tốc độ đẩy vào nên phần tử tồn đọng tăng dần.",
      "Mất gói giữa client-server làm giảm lượng đầu vào chứ không làm queue giữa stage phình to."
    ],
    "tip": "Queue phình liên tục = đầu vào > đầu ra (consumer không kịp xử lý)"
  },
  "c-268": {
    "choices": [
      "LB vẫn cần giữ chứng chỉ TLS cho domain để bắt tay mã hóa với client.",
      "Đoạn từ client tới LB vẫn được mã hóa TLS bình thường, chỉ giải mã tại LB.",
      "Giải mã ở LB giúp routing L7 theo HTTP, giảm CPU cho backend và có thể re-encrypt.",
      "TLS termination không làm tăng giới hạn file descriptor hay kết nối tối đa của backend."
    ],
    "tip": "TLS termination tại LB: thấy HTTP để route L7 + gánh giúp CPU giải mã"
  },
  "c-269": {
    "choices": [
      "Watermark đánh dấu mốc event-time để chốt/đóng window và xử lý hoặc bỏ dữ liệu quá trễ.",
      "Watermark chỉ theo dõi tiến độ thời gian sự kiện, không thực hiện mã hóa luồng.",
      "Giới hạn số message mỗi giây là nhiệm vụ của rate limiter, không phải watermark.",
      "Đánh dấu message đã xử lý xong là việc của offset/checkpoint, không phải watermark."
    ],
    "tip": "Watermark = đồng hồ event-time báo \"hết giờ nhận khách\" để đóng window"
  },
  "c-270": {
    "choices": [
      "Java 16+ chỉ hỗ trợ UDS dạng stream (SocketChannel), không hỗ trợ DatagramSocket.",
      "UnixDomainSocketAddress.of(path) tạo địa chỉ UDS gắn với đường dẫn file trên máy.",
      "SocketChannel.open(StandardProtocolFamily.UNIX) mở kênh giao tiếp UDS chuẩn Java 16+.",
      "Bind ServerSocketChannel tạo file socket vật lý nên cần xóa khi tắt để tránh đụng lần sau."
    ],
    "tip": "Java 16 UDS: mở qua StandardProtocolFamily.UNIX, nhớ xóa file socket khi tắt"
  },
  "c-271": {
    "choices": [
      "Lời gọi remote tốn chi phí mạng và marshal nên chậm hơn local call hàng nghìn lần.",
      "RMI bắt buộc phải định nghĩa Remote interface, khắt khe hơn gọi hàm cục bộ.",
      "Gọi từ xa chậm do mạng và dễ gặp lỗi một phần nên cần xử lý RemoteException/retry.",
      "RMI hỗ trợ truyền cả kiểu nguyên thủy (primitive) lẫn đối tượng Serializable."
    ],
    "tip": "Local call hầu như không lỗi nửa chừng; Remote call có mạng + partial failure"
  },
  "c-272": {
    "choices": [
      "Tăng heap không ngăn được việc thực thi bytecode độc hại từ chuỗi gadget deserialization.",
      "ObjectInputFilter whitelist lớp hợp lệ ngay lúc deserialize, kết hợp vá lỗi JDK.",
      "Chạy Registry bằng quyền root càng làm kẻ tấn công chiếm toàn quyền hệ thống khi RCE.",
      "Bỏ RemoteException không chặn được deserialization và còn vi phạm chuẩn khai báo RMI."
    ],
    "tip": "Chống RCE deserialize RMI: dựng chốt whitelist bằng ObjectInputFilter + vá JDK"
  },
  "c-273": {
    "choices": [
      "Nagle chỉ gom gói nhỏ khi còn dữ liệu chưa ACK, không làm chậm response lớn sau idle.",
      "rwnd không tự thu hẹp vì idle; tăng tcp_rmem không sửa việc server gửi chậm lại.",
      "Linux không reset ssthresh về 0 sau idle; nguyên nhân nằm ở cửa sổ tắc nghẽn cwnd.",
      "Mặc định Linux reset cwnd về initial window sau idle; đặt tcp_slow_start_after_idle = 0."
    ],
    "tip": "Keep-alive bị chậm sau idle → tắt tcp_slow_start_after_idle = 0 để giữ cwnd"
  },
  "c-274": {
    "choices": [
      "Mainline DHT định danh mỗi torrent bằng khóa infohash SHA-1 160 bit của mục info.",
      "Tên file torrent dễ trùng lặp và không dùng làm khóa 160 bit tra peer trong DHT.",
      "DHT tìm peer phi tập trung không dựa vào IP tracker làm khóa tra cứu torrent.",
      "Kích thước file không định danh duy nhất một torrent nên không dùng làm khóa DHT."
    ],
    "tip": "Tra peer trên Mainline DHT chỉ cần 1 khóa duy nhất: infohash SHA-1 160-bit"
  },
  "c-275": {
    "choices": [
      "Stub client tạo từ WSDL cũ vẫn gửi/đọc string nên sẽ lỗi parse hoặc dính SOAP Fault.",
      "WSDL là hợp đồng kiểu dữ liệu cho stub runtime, không chỉ là tài liệu tham khảo suông.",
      "SOAP không tự động đồng bộ lại kiểu dữ liệu cho mã client đã sinh trước đó.",
      "UDDI chỉ lưu danh bạ dịch vụ, không thể tự sửa hay biên dịch lại mã nguồn client."
    ],
    "tip": "Sửa kiểu dữ liệu mà quên cập nhật WSDL → stub cũ lệch schema → SOAP Fault"
  },
  "c-276": {
    "choices": [
      "newFixedThreadPool tạo pool platform thread truyền thống, không dùng virtual thread.",
      "newWorkStealingPool dùng ForkJoinPool platform thread, không tạo virtual thread.",
      "Executors.newVirtualThreadPerTaskExecutor() tạo một virtual thread mới cho mỗi task.",
      "newCachedThreadPool tái sử dụng platform thread hệ điều hành, không tạo virtual thread."
    ],
    "tip": "Tên hàm nói hết tất cả: newVirtualThreadPerTaskExecutor()"
  },
  "c-277": {
    "choices": [
      "Direct buffer nằm ngoài heap với địa chỉ cố định nên GC không di chuyển được nó.",
      "Direct buffer nằm ngoài heap nên native I/O đọc/ghi thẳng, bỏ qua bước copy tạm.",
      "Direct buffer dùng rộng rãi cho cả network socket (NIO) lẫn đọc/ghi file.",
      "Direct buffer có thể cấp phát lớn hơn 64 KB tùy giới hạn bộ nhớ native JVM."
    ],
    "tip": "Direct ByteBuffer = ngoài heap → không bị GC dời chỗ → I/O native khỏi copy tạm"
  },
  "c-278": {
    "choices": [
      "IGMP snooping học bảng theo nhóm/MAC chứ không tự gộp hai nhóm IP khác nhau.",
      "MAC multicast chỉ lấy 23/28 bit của IP nên 32 nhóm (2^5) dùng chung một địa chỉ MAC.",
      "TTL chỉ giới hạn số router đi qua, không liên quan việc NIC nhận trùng frame L2.",
      "Router không tự chuyển tiếp mọi nhóm 224.0.0.0/4 nếu host trong LAN không đăng ký join."
    ],
    "tip": "28 bit IP multicast nhét vào 23 bit MAC → hụt 5 bit → 2^5 = 32 IP chung 1 MAC"
  },
  "c-279": {
    "choices": [
      "Tác vụ I/O hoàn thành độc lập nhanh chậm khác nhau nên CQE không bắt buộc thứ tự nộp.",
      "Kernel không ép thứ tự ngược; CQE xuất hiện theo thời điểm từng I/O hoàn tất thực tế.",
      "CQE của tác vụ sau vẫn được trả bình thường ngay khi xong, không bị bỏ qua.",
      "CQE trả theo thứ tự xong thực tế; dùng user_data để ghép trừ khi các SQE được link."
    ],
    "tip": "io_uring trả CQE bất kể thứ tự nộp → gắn user_data để nhận mặt, hoặc link SQE"
  },
  "c-280": {
    "choices": [
      "WS-ReliableMessaging phải gắn Sequence và SequenceAcknowledgment vào SOAP Header.",
      "Acknowledgment (SequenceAcknowledgment) báo cho bên gửi biết dải thông điệp đã nhận.",
      "UDDI publish response chỉ xác nhận đăng ký dịch vụ lên danh bạ, không xác nhận gói tin.",
      "WSDL mô tả giao diện dịch vụ tĩnh, không có phản hồi xác nhận truyền thông điệp."
    ],
    "tip": "Muốn biết bên kia nhận được chưa → chờ Acknowledgment (xác nhận nhận)"
  },
  "c-281": {
    "choices": [
      "Tăng TTL chỉ giúp gói đi qua thêm nhiều router chứ không làm tốc độ truyền nhanh hơn.",
      "tcpdump thấy Echo Reply hợp lệ; gói về trễ 1,2 s không hề bị hỏng checksum.",
      "Type 11 là Time Exceeded khi hết TTL; Echo Reply bình thường vẫn là Type 0.",
      "Lưu map Sequence → thời điểm gửi để nhận mọi reply đến trễ và khớp đúng RTT."
    ],
    "tip": "RTT > chu kỳ gửi ping → lưu bảng (Sequence → t_gửi) để bắt reply về muộn"
  },
  "c-282": {
    "choices": [
      "Kernel không tự xóa POSIX shared memory sau 60 giây khi tiến trình thoát.",
      "POSIX shm có độ bền theo kernel, chỉ mất khi gọi shm_unlink() hoặc khởi động lại máy.",
      "munmap() chỉ gỡ ánh xạ khỏi không gian tiến trình, không xóa object trong /dev/shm.",
      "/dev/shm là tmpfs nằm trên RAM, nhưng object vẫn tồn tại đến khi unlink hoặc reboot."
    ],
    "tip": "POSIX shm sống dai như file trong RAM: thoát app không mất, phải gọi shm_unlink()"
  },
  "c-283": {
    "choices": [
      "Thứ tự bị đảo ngược: 0 là Echo Reply (đáp), còn 8 mới là Echo Request (hỏi).",
      "ICMPv4 quy định Echo Request có Type = 8 và Echo Reply có Type = 0.",
      "Type 3 là Destination Unreachable và Type 11 là Time Exceeded, không phải ping.",
      "Type 13 và 14 là cặp Timestamp Request và Timestamp Reply trong ICMPv4."
    ],
    "tip": "Gửi đi hỏi (Request) số lớn 8, trả về đáp (Reply) số 0"
  },
  "c-284": {
    "choices": [
      "Delta compression chỉ gửi phần thay đổi so với snapshot đã ACK, tiết kiệm băng thông.",
      "Giảm tick rate xuống 1 Hz khiến game giật lag nặng, không thể điều khiển mượt.",
      "Nén full snapshot qua TCP vừa tốn băng thông hơn delta vừa dính head-of-line blocking.",
      "Email có độ trễ hàng giây/phút, hoàn toàn vô dụng cho vòng lặp game thời gian thực."
    ],
    "tip": "Tiết kiệm băng thông game: chỉ gửi phần khác biệt (Delta) so với mốc đã ACK"
  },
  "c-285": {
    "choices": [
      "QUIC không chia packet number space theo client space hay server space.",
      "Stream và datagram là cơ chế truyền dữ liệu, không phải packet number space của QUIC.",
      "Đặc tả RFC 9000 không định nghĩa control space và data space cho packet number.",
      "RFC 9000 chia đúng 3 không gian độc lập: Initial, Handshake và Application Data."
    ],
    "tip": "3 pha khóa của QUIC = 3 packet number space: Initial → Handshake → Application Data"
  },
  "c-286": {
    "choices": [
      "Tuy nạp đủ 200 token sau 2 s nhưng trần xô chỉ chứa tối đa 50 nên không gửi được 200.",
      "Dù nạp 100 × 2 = 200 token, xô bị chặn trần ở 50 token nên chỉ gửi ngay được 50 message.",
      "100 là tốc độ nạp mỗi giây (token/s), không phải dung lượng chứa tối đa của xô.",
      "Không thể tích lũy quá dung lượng xô 50 nên càng không thể gửi tới 250 message."
    ],
    "tip": "Token bucket bị chặn trần ở kích thước xô (burst capacity = 50), dư là tràn bỏ"
  },
  "c-287": {
    "choices": [
      "Các pool hiện đại như HikariCP chủ động reset trạng thái thay đổi, không thả trôi.",
      "HikariCP theo dõi và tự reset autoCommit, isolation về mặc định khi trả kết nối.",
      "Tuyệt đối không tự commit giao dịch dở dang khi trả kết nối vì dễ làm hỏng dữ liệu.",
      "Pool phải rollback giao dịch chưa hoàn tất khi trả kết nối để tránh rò rỉ trạng thái."
    ],
    "tip": "Trả connection về pool: rollback giao dịch dở + reset autoCommit/isolation"
  },
  "c-288": {
    "choices": [
      "Client-initiated bidirectional ứng với 2 bit cuối 00 (ID 0, 4, 8...).",
      "ID = 3 (nhị phân 11): bit 0 = 1 (Server tạo) và bit 1 = 1 (một chiều, unidirectional).",
      "Client-initiated unidirectional ứng với 2 bit cuối 10 (ID 2, 6, 10...).",
      "Server-initiated bidirectional ứng với 2 bit cuối 01 (ID 1, 5, 9...)."
    ],
    "tip": "QUIC Stream ID: bit 0 (0=Client, 1=Server), bit 1 (0=2 chiều, 1=1 chiều) → 3=11"
  },
  "c-289": {
    "choices": [
      "FEC chỉ khôi phục gói dữ liệu bị mất trong truyền tải, không rút ngắn handshake ban đầu.",
      "Nếu số gói mất trong block vượt quá số gói parity thì NORM vẫn phải dùng NACK.",
      "Gói parity FEC thường có kích thước bằng gói dữ liệu lớn nhất trong block, không nhỏ hơn.",
      "Một gói FEC parity giúp mỗi receiver tự vá đúng gói mất riêng, tránh bão NACK."
    ],
    "tip": "Mỗi người mất một gói khác nhau → 1 gói FEC parity cứu cả đám, đỡ bão NACK"
  },
  "c-290": {
    "choices": [
      "Priority queue (min-heap) theo tick hết hạn kiểm tra trong O(1) và tránh tạo nhiều thread.",
      "Tạo thread sleep cho mỗi công trình làm cạn tài nguyên khi có hàng chục nghìn hẹn giờ.",
      "Tin vào đồng hồ của client vi phạm authoritative server và rất dễ bị hack thời gian.",
      "Quét toàn bộ database mỗi tick gây nghẽn I/O nặng nề và vỡ ngân sách khung hình tick."
    ],
    "tip": "Hẹn giờ trong game loop: đẩy vào min-heap theo tick hết hạn, tới tick là lấy ra"
  },
  "c-291": {
    "choices": [
      "RMI mở port động cho remote object và callback nên rất khó đi qua firewall/NAT.",
      "Java Serialization nặng hơn Protobuf nên RMI thường chậm hơn gRPC, không luôn nhanh nhất.",
      "RMI gắn chặt với JVM và serialization của Java nên rất khó tích hợp đa ngôn ngữ.",
      "Dynamic class loading tiềm ẩn rủi ro RCE nếu không siết chặt security policy và codebase."
    ],
    "tip": "Nhược điểm RMI ngoài đời: port động kẹt firewall, kẹt Java, rủi ro class loading"
  },
  "c-292": {
    "choices": [
      "Bị ngược hoàn toàn: 50 luồng lặp tốn 500 Mbps phải là unicast, 10 Mbps mới là multicast.",
      "Multicast chỉ phát 1 bản sao 10 Mbps lên mạng chứ không gửi 50 lần ở uplink sender.",
      "Unicast lặp gửi 50 × 10 = 500 Mbps; multicast chỉ phát 1 bản 10 Mbps để router nhân bản.",
      "Phép nhân đúng cho 50 client × 10 Mbps phải là 500 Mbps, không phải 50 Mbps."
    ],
    "tip": "Unicast nhân số client (50 × 10 = 500 Mbps); Multicast gửi đúng 1 bản (10 Mbps)"
  },
  "c-293": {
    "choices": [
      "Nếu hop 5 nghẽn thật thì hop 6 và đích phía sau cũng phải bị trễ ~180 ms trở lên.",
      "Nếu có routing loop thì hop 6 và đích không thể trả về mượt ở mức ~25–27 ms.",
      "Mất gói làm tăng trễ trên link 4–5 sẽ ảnh hưởng luôn các hop sau chứ không riêng hop 5.",
      "Đích vẫn nhanh (~25 ms) chứng tỏ hop 5 chỉ chậm sinh ICMP ở control plane, không nghẽn."
    ],
    "tip": "Một hop giữa vọt cao nhưng các hop sau vẫn thấp = chỉ rate-limit ICMP ở router đó"
  },
  "c-294": {
    "choices": [
      "mmap() chỉ tạo ánh xạ bảng trang ảo; dữ liệu chỉ được nạp lười khi chạm page fault.",
      "mmap() không hề nén file 5 GB vào RAM mà chỉ ánh xạ vùng địa chỉ ảo tương ứng.",
      "Kernel không đọc sẵn toàn bộ 5 GB bằng nhiều thread ngay tại thời điểm gọi mmap().",
      "Toàn bộ 5 GB vẫn truy cập được đầy đủ qua cơ chế nạp trang theo yêu cầu (demand paging)."
    ],
    "tip": "mmap() trả về ngay vì chỉ ánh xạ địa chỉ ảo; chạm trang nào mới nạp trang đó"
  },
  "c-295": {
    "choices": [
      "cwnd là giới hạn ở sender cho lượng dữ liệu in-flight chưa ACK, tự chỉnh theo tắc nghẽn.",
      "Bộ đệm nhận do receiver quảng bá trong TCP header là rwnd, không phải cwnd.",
      "Số lần truyền lại tối đa trước khi ngắt kết nối là ngưỡng retry, không phải cwnd.",
      "Kích thước segment lớn nhất thỏa thuận lúc handshake là MSS, không phải cửa sổ tắc nghẽn."
    ],
    "tip": "cwnd (Congestion) ở sender chống nghẽn mạng; rwnd (Receive) ở receiver chống tràn đệm"
  },
  "c-296": {
    "choices": [
      "onBackpressureBuffer giữ tạm các phần tử dư vào hàng đợi khi downstream chưa kịp đọc.",
      "subscribeOn chỉ chọn Scheduler/luồng thực thi cho chuỗi, không xử lý tràn backpressure.",
      "flatMapIterable chỉ trải phẳng phần tử thành luồng con, không xử lý backpressure.",
      "onBackpressureDrop bỏ qua phần tử mới phát sinh khi downstream chưa sẵn sàng nhận."
    ],
    "tip": "Toán tử chống tràn Reactor bắt đầu bằng chữ onBackpressure... (Buffer / Drop)"
  },
  "c-297": {
    "choices": [
      "Mọi Remote interface trong RMI bắt buộc kế thừa marker interface java.rmi.Remote.",
      "Tham số và giá trị trả về phải Serializable (hoặc là remote object truyền tham chiếu).",
      "Mọi phương thức của Remote interface phải khai báo throws RemoteException phòng lỗi mạng.",
      "RMI gọi instance method qua stub; hàm static không gọi từ xa và không bắt buộc."
    ],
    "tip": "Remote interface: extends Remote, throws RemoteException, tham số Serializable"
  },
  "c-298": {
    "choices": [
      "Memory pool cấp phát trước các khối nhớ rồi tái sử dụng để tránh tốn CPU allocate/free.",
      "Vùng swap trên đĩa dành cho socket không phải memory pool và còn làm hệ thống chậm đi.",
      "Bộ nhớ đệm của card mạng là ring buffer phần cứng NIC, khác kỹ thuật cấp phát trong app.",
      "Nén bộ nhớ của OS như zram/zswap không liên quan tới mô hình tái sử dụng block bộ nhớ."
    ],
    "tip": "Memory pool = xin sẵn một bể khối nhớ rồi xoay vòng xài lại, khỏi malloc/GC liên tục"
  },
  "c-299": {
    "choices": [
      "Tăng tuyến tính +1 MSS mỗi RTT là pha Congestion Avoidance, không phải Slow Start.",
      "Trong Slow Start, mỗi ACK cộng 1 MSS nên tổng cwnd tăng gấp đôi (×2) sau mỗi RTT.",
      "cwnd không đứng yên mà tăng theo cấp số nhân suốt pha Slow Start tới khi chạm ssthresh.",
      "Tăng theo hàm bậc ba của thời gian là đặc trưng của CUBIC, không phải Slow Start."
    ],
    "tip": "Slow Start tuy tên \"chậm\" nhưng tăng hàm mũ: cwnd nhân đôi (×2) mỗi RTT"
  },
  "c-300": {
    "choices": [
      "Bật nhiều WS-* tốn đáng kể CPU (ký/mã hóa XML), băng thông và bộ nhớ chứ không miễn phí.",
      "Kết hợp nhiều đặc tả WS-* làm tăng mạnh độ phức tạp cấu hình, vận hành và bảo trì.",
      "Chỉ nên chọn các chuẩn WS-* thật sự cần cho nghiệp vụ thay vì bật tràn lan gây nặng nề.",
      "Cần kiểm tra tương thích giữa các stack khác nhau (Java, .NET...) khi dùng nhiều WS-*."
    ],
    "tip": "Dùng WS-* cân 3 thứ: nhu cầu nghiệp vụ, độ phức tạp cấu hình và tính tương thích"
  },
  "c-301": {
    "choices": [
      "Least connections và P2C tránh dồn vào node đang kẹt request nặng nên giảm tail latency.",
      "Cần đo p99 latency và độ đều tải giữa các node thay vì chỉ nhìn tổng throughput.",
      "Round-robin chia mù quáng theo lượt, dễ làm request dồn ứ tại backend yếu hoặc chậm.",
      "Làm chậm đột ngột một backend giúp kiểm tra độ thích ứng thuật toán và health check."
    ],
    "tip": "Tải lệch thì né Round-robin, đo p99 + test làm chậm 1 node, ưu tiên Least-conn / P2C"
  },
  "c-302": {
    "choices": [
      "40 KB/s bị thiếu mất 10 lần so với tích 100 người × 20 Hz × 200 byte = 400.000 B/s.",
      "320 kbps chỉ bằng 40 KB/s, bị hụt mất một bậc 10 lần khi nhân số người chơi và tick.",
      "100 × 20 × 200 = 400.000 B/s ≈ 400 KB/s; nhân 8 bit/byte cho ra khoảng 3,2 Mbps.",
      "40 MB/s bị vống lên gấp 100 lần so với kết quả đúng là 400 KB/s."
    ],
    "tip": "100 × 20 × 200 = 400.000 B/s (~400 KB/s); đổi sang bit nhân 8 ra 3,2 Mbps"
  },
  "c-303": {
    "choices": [
      "Khi thiếu quyền trong policy, SecurityManager chặn thao tác và ném AccessControlException.",
      "JVM không bao giờ tự cấp toàn quyền cho codebase ngoài vì sẽ phá vỡ bảo mật sandbox.",
      "Thiếu quyền chỉ chặn thao tác của codebase đó, không làm Registry ngưng kết nối hợp lệ.",
      "SecurityManager không tự tắt khi thiếu quyền mà vẫn chặn đúng theo file policy."
    ],
    "tip": "Có SecurityManager mà thiếu quyền trong .policy → ăn ngay AccessControlException"
  },
  "c-304": {
    "choices": [
      "RMI Activation cho phép khởi tạo đối tượng theo yêu cầu (on-demand) thay vì chạy suốt.",
      "Lớp java.rmi.activation.Activatable là lớp nền chuẩn để xây dựng đối tượng kích hoạt động.",
      "ActivationGroup quản lý tiến trình JVM chứa và chạy các đối tượng có thể kích hoạt.",
      "Ngược lại, rmid và nhóm kích hoạt thường yêu cầu bật SecurityManager kèm file policy."
    ],
    "tip": "RMI Activation = bật theo yêu cầu (on-demand) qua Activatable trong ActivationGroup"
  },
  "c-305": {
    "choices": [
      "Header chỉ mang siêu dữ liệu hạ tầng như xác thực, định tuyến hay transaction.",
      "Fault là thẻ con bên trong Body dùng để báo lỗi trả về, không phải payload chính.",
      "Body chứa nội dung nghiệp vụ chính của thông điệp SOAP (tham số gọi hàm hoặc kết quả).",
      "Envelope là thẻ gốc bao ngoài toàn bộ thông điệp (Header + Body), không riêng dữ liệu."
    ],
    "tip": "SOAP Envelope là phong bì, Header là tem/địa chỉ, Body là ruột dữ liệu nghiệp vụ"
  },
  "c-306": {
    "choices": [
      "Round-robin dễ dồn request nặng vào một node; least connections cân theo tải thực.",
      "Round-robin chạy bình thường với HTTP và IP hash không giải quyết lệch tải nặng nhẹ.",
      "Round-robin không làm mất request, chỉ phân phối lệch tải khi thời gian xử lý khác nhau.",
      "Chia đều số lượng request không giúp đều tải vì vài giây nặng gấp nghìn lần vài ms."
    ],
    "tip": "Request dài ngắn lệch nhau → Round-robin kẹt cục bộ → đổi sang Least connections"
  },
  "c-307": {
    "choices": [
      "UDS gắn với file trên đĩa, crash để lại file cũ nên phải unlink() trước.",
      "TIME_WAIT và SO_REUSEADDR là cơ chế port TCP/IP, không dùng cho UDS.",
      "Kernel không tự xóa file socket UDS sau 60 giây khi tiến trình crash.",
      "Đường dẫn vượt 108 byte gây lỗi ENAMETOOLONG, không phải EADDRINUSE."
    ],
    "tip": "UDS là file thật trên đĩa: crash còn file → unlink() rồi mới bind()."
  },
  "c-308": {
    "choices": [
      "Ghi đè slot đệm cỡ 1 bằng phần tử mới nhất, bỏ qua giá trị cũ ở giữa.",
      "Buffer toàn bộ và phát lại theo thứ tự là hành vi của onBackpressureBuffer.",
      "Ném lỗi ngay khi downstream chậm là hành vi của onBackpressureError.",
      "Reactor chạy non-blocking theo request(n), không chặn luồng upstream."
    ],
    "tip": "onBackpressureLatest = chỉ giữ bản mới nhất, hợp dữ liệu cảm biến/giá."
  },
  "c-309": {
    "choices": [
      "Consumer nào xong việc trước tự lấy task kế tiếp nên tải được cân đều.",
      "Mỗi consumer thao tác trên queue riêng nên giảm tranh chấp lock rõ rệt.",
      "Task nặng làm tắc một queue riêng sẽ gây nghẽn các task sau dù máy khác rảnh.",
      "Hash theo key vào queue cố định giúp mọi sự kiện cùng key chạy tuần tự."
    ],
    "tip": "Queue chung cân bằng tải tốt; queue riêng giảm lock và giữ thứ tự theo key."
  },
  "c-310": {
    "choices": [
      "Thread.stop() đã bị loại bỏ vì dễ làm hỏng dữ liệu và khóa dùng chung.",
      "InputStream.read() phớt lờ cờ interrupt nên gọi lại shutdownNow() vẫn treo.",
      "Tăng awaitTermination lên vô hạn chỉ khiến tiến trình treo mãi không thoát.",
      "Đóng socket làm read() ném SocketException ngay, giúp worker thoát vòng lặp."
    ],
    "tip": "Socket I/O chặn không sợ interrupt; muốn ngắt read() phải close() socket."
  },
  "c-311": {
    "choices": [
      "Registry.bind() là API đăng ký đối tượng từ xa của Java RMI, không phải SOAP.",
      "Naming.rebind() thuộc Java RMI để gắn tên vào rmiregistry, không dùng JAX-WS.",
      "ServiceFactory.create() thuộc JAX-RPC cũ phía client, không dùng publish.",
      "Endpoint.publish() bật HTTP server nhúng nhẹ để chạy ngay @WebService."
    ],
    "tip": "JAX-WS chạy nhanh không cần app server → gọi ngay Endpoint.publish()."
  },
  "c-312": {
    "choices": [
      "HTTP/3 là giao thức truyền tải, không tự nén nội dung ảnh tốt hơn HTTP/2.",
      "QUIC vẫn bắt buộc kiểm soát nghẽn theo RFC 9002 chứ không hề tắt đi.",
      "QUIC tách stream độc lập tránh HoL blocking và đánh số gói tăng đơn điệu.",
      "TCP luôn truyền lại gói mất ở mọi tỷ lệ chứ không dừng khi mất quá 1%."
    ],
    "tip": "Mất gói thì HTTP/3 ăn đứt HTTP/2 nhờ hết HoL blocking và recovery chuẩn."
  },
  "c-313": {
    "choices": [
      "Thay đổi chỉ nằm riêng trong tiến trình là cơ chế Copy-on-Write MAP_PRIVATE.",
      "Các tiến trình dùng chung trang nhớ vật lý và kernel ghi thay đổi về file.",
      "Quyền chỉ đọc hay ghi do tham số prot (PROT_READ) quyết định, không phải cờ.",
      "mmap() chỉ chia sẻ bộ nhớ/file cục bộ trên cùng máy, không qua mạng."
    ],
    "tip": "MAP_SHARED = sửa là ghi về file và tiến trình khác thấy ngay."
  },
  "c-314": {
    "choices": [
      "Netty không tự động tăng chunkSize toàn cục trong lúc ứng dụng đang chạy.",
      "Yêu cầu quá chunkSize vẫn được cấp phát bình thường nếu hệ thống đủ RAM.",
      "Allocator không tự ghép nhiều chunk thành một ByteBuf liên tục thay bạn.",
      "Netty xếp vào unpooled huge, tốn phí cấp/thu hồi nên cần chia nhỏ hoặc stream."
    ],
    "tip": "Lớn hơn chunkSize → rơi ra ngoài pool (huge), tốn kém nên phải stream."
  },
  "c-315": {
    "choices": [
      "Tăng cỡ hàng đợi chỉ kéo dài thời gian trước khi tràn RAM vì consumer đã chết.",
      "Try-catch giữ worker sống sót, log lỗi và đẩy message độc vào DLQ xử lý sau.",
      "Khởi động lại định kỳ chỉ là chữa cháy thô bạo, không xử lý message gây lỗi.",
      "Thread daemon chỉ ảnh hưởng lúc tắt JVM, không ngăn thread chết vì exception."
    ],
    "tip": "Consumer không được chết: bọc try-catch trong loop, log rồi ném sang DLQ."
  },
  "c-316": {
    "choices": [
      "Đường tới đích qua R2 vẫn đi được nên R1 không gửi Destination Unreachable.",
      "Không gửi ICMP thì A cứ đi vòng qua R1 mãi gây tốn băng thông (hairpinning).",
      "Source Quench (Type 4) là bản tin giảm tốc cũ đã bỏ, không dùng định tuyến.",
      "R1 vẫn forward tới R2 và gửi ICMP Redirect (Type 5) bảo A đi thẳng tới R2."
    ],
    "tip": "Cùng subnet có đường tắt qua R2 → R1 forward hộ rồi gửi ICMP Redirect Type 5."
  },
  "c-317": {
    "choices": [
      "/dev/shm dùng tmpfs nằm hoàn toàn trên RAM nên chia sẻ nhanh, không ghi đĩa.",
      "/var/log nằm trên ổ đĩa và chỉ dành lưu log hệ thống, gây I/O đĩa chậm.",
      "Thư mục /home nằm trên SSD vật lý nên kernel vẫn đồng bộ dirty page xuống đĩa.",
      "/boot là phân vùng chứa kernel khởi động trên đĩa, không phải vùng RAM tạm."
    ],
    "tip": "File mmap tốc độ RAM không ghi đĩa trên Linux → đặt trong /dev/shm."
  },
  "c-318": {
    "choices": [
      "Tăng tick rate làm CPU bận hơn và sinh rác nhanh hơn, khiến giật nặng thêm.",
      "Gọi System.gc() mỗi tick dễ kích hoạt Full GC làm server đứng hình liên tục.",
      "Giảm cấp phát tạm trong hot loop, dùng GC trễ thấp và đo phân phối thời gian.",
      "Biến static không giảm lượng object tạm mỗi tick mà còn dễ rò rỉ bộ nhớ."
    ],
    "tip": "Tránh giật do GC trong game loop: tái sử dụng object, giảm rác, chọn ZGC."
  },
  "c-319": {
    "choices": [
      "Tải trên vòng phụ thuộc khoảng cách tới node kế tiếp, không phải vị trí 0.",
      "Dồn toàn bộ replica vào một máy tạo điểm nghẽn và mất ý nghĩa phân tán.",
      "Tăng gấp đôi số vnode giúp máy mạnh tự nhiên nhận lượng key gấp đôi trên vòng.",
      "Dùng hàm băm khác nhau sẽ phá vỡ tính nhất quán của chung một vòng băm."
    ],
    "tip": "Máy mạnh gấp N lần trên consistent hashing → cấp số vnode gấp N lần."
  },
  "c-320": {
    "choices": [
      "QUIC chạy ở user space nên nâng cấp giao thức nhanh, không cần đợi sửa kernel.",
      "QUIC đánh số theo packet number, còn thứ tự dữ liệu tách riêng theo stream.",
      "QUIC bắt buộc có kiểm soát nghẽn chuẩn (RFC 9002) để không làm sập mạng.",
      "QUIC tích hợp TLS 1.3 vào handshake nên kết nối mới chỉ mất 1 RTT."
    ],
    "tip": "QUIC = user space dễ cập nhật + gộp TCP/TLS còn 1 RTT + hết HoL blocking."
  },
  "c-321": {
    "choices": [
      "TLS 1.3 mã hóa phần lớn handshake ngay từ sau ServerHello, chỉ trừ ClientHello.",
      "SNI nằm trong ClientHello dạng rõ để chọn cert; cần ECH để mã hóa phần này.",
      "Từ TLS 1.3, chứng chỉ server đã được mã hóa hoàn toàn trên đường truyền.",
      "Header Host của HTTP đi bên trong kênh TLS đã mã hóa nên thiết bị ngoài không đọc."
    ],
    "tip": "TLS 1.3 vẫn lộ domain vì SNI ở ClientHello chưa mã hóa; chống lộ dùng ECH."
  },
  "c-322": {
    "choices": [
      "Bên gửi lưu thông điệp và tự gửi lại cho đến khi nhận ACK hoặc hết lượt thử.",
      "Hủy phiên vĩnh viễn ngay đi ngược mục tiêu truyền tin cậy của WS-RM.",
      "WS-RM hoạt động qua SOAP header, không tự ý đổi giao thức tầng dưới sang UDP.",
      "Chỉ ghi log mà không gửi lại thì không giải quyết được mất gói trên mạng."
    ],
    "tip": "WS-ReliableMessaging = có số thứ tự, ACK và tự động gửi lại khi mất gói."
  },
  "c-323": {
    "choices": [
      "Hai chiều qua đường dẫn là đặc trưng của Unix Domain Socket, không phải pipe.",
      "pipe() tạo kênh một chiều trong RAM, thường dùng sau fork() giữa cha và con.",
      "Pipe là luồng byte không ranh giới message và không có độ ưu tiên.",
      "Dữ liệu pipe nằm trong buffer bộ nhớ kernel, không lưu bền vững trên đĩa."
    ],
    "tip": "Anonymous pipe(): 1 chiều, luồng byte, không tên nên dùng cho cha-con."
  },
  "c-324": {
    "choices": [
      "MTOM gửi nhị phân thô nên nhỏ gọn hơn Base64 (~33% phình), không gấp đôi.",
      "Với payload nhỏ, phí tách MIME/XOP vượt lợi ích và cả hai bên phải hỗ trợ.",
      "MTOM chuẩn hóa từ SOAP 1.2 và vẫn có profile dùng kèm với SOAP 1.1.",
      "MTOM vẫn phối hợp được với WS-Security khi ký và mã hóa đúng chuẩn."
    ],
    "tip": "MTOM chỉ đáng dùng cho file nhị phân lớn; dữ liệu nhỏ thì Base64 gọn hơn."
  },
  "c-325": {
    "choices": [
      "So sánh a > b sai ngay khi a quay vòng về số nhỏ (ví dụ 2 so với 65534).",
      "Phép cộng (a + b) không đo khoảng cách tương đối giữa hai số thứ tự.",
      "Hiệu trên số không dấu 32-bit vẫn cho số dương lớn khi a nhỏ hơn b.",
      "Theo RFC 1982, ép (int16_t)(a - b) > 0 xử lý đúng khoảng cách nửa vòng 16-bit."
    ],
    "tip": "So sánh số thứ tự quay vòng 16-bit → ép hiệu về có dấu (int16_t)(a - b) > 0."
  },
  "c-326": {
    "choices": [
      "Schema XSD nằm trong thẻ <types> của file WSDL, không nhúng vào SOAP Body.",
      "Thẻ con trong Body mang tên phương thức và các tham số truyền vào như gọi hàm.",
      "Mã trạng thái HTTP thuộc tầng vận chuyển HTTP, không nằm trong SOAP Body.",
      "Danh sách endpoint URL khai báo ở phần <service> của WSDL, không phải Body."
    ],
    "tip": "SOAP RPC-style giống gọi hàm từ xa: Body chứa tên hàm + danh sách tham số."
  },
  "c-327": {
    "choices": [
      "Chờ feed A chết hẳn mới chuyển sang feed B sẽ mất gói và trễ khi chuyển mạch.",
      "Xử lý cả hai bản giống nhau sẽ gây trùng lặp giao dịch và sai dữ liệu.",
      "Không cần gửi NACK khi feed A mất vì bản sao đã có sẵn ngay trên feed B.",
      "Nhận cả hai, lấy gói tới trước theo seq, bỏ bản trùng và chỉ bù khi thiếu cả hai."
    ],
    "tip": "Feed A/B arbitration: nghe cả hai, lấy gói đến trước, khử trùng theo seq."
  },
  "c-328": {
    "choices": [
      "RMI chỉ truyền stub đại diện mạng, không sao chép mã nguồn của client.",
      "Mọi phương thức trong Remote interface đều bắt buộc khai báo RemoteException.",
      "Server nhận stub trỏ ngược về client để chủ động gọi lại khi có sự kiện mới.",
      "Callback dùng để đẩy thông báo real-time, không nhằm giới hạn số client."
    ],
    "tip": "RMI callback: client gửi stub của mình cho server để server gọi ngược lại."
  },
  "c-329": {
    "choices": [
      "Phát biểu này bị đảo ngược giữa tracert trên Windows và traceroute trên Linux.",
      "Windows tracert gửi ICMP Echo Request, còn Linux mặc định gửi UDP port cao.",
      "TCP SYN port 80 chỉ là tùy chọn bổ sung (-T), không phải probe mặc định.",
      "IP Record Route chỉ lưu tối đa 9 hop và hay bị chặn, không phải cơ chế chính."
    ],
    "tip": "tracert Windows = ICMP Echo; traceroute Linux mặc định = UDP port cao."
  },
  "c-330": {
    "choices": [
      "Buffer giới hạn chặn producer khi đầy giúp điều tiết nhịp theo consumer.",
      "Buffer vô hạn sẽ gây tràn bộ nhớ (OOM) và tăng vọt độ trễ (bufferbloat).",
      "Bỏ bớt hoặc gộp bản mới nhất (drop/conflate) giữ độ trễ thấp khi quá tải.",
      "Phớt lờ consumer khiến producer bơm quá mức gây sập hoặc mất dữ liệu bừa bãi."
    ],
    "tip": "Backpressure chuẩn: đệm có giới hạn để chặn, hoặc drop/conflate bớt."
  },
  "c-331": {
    "choices": [
      "Tránh để CPU sao chép dữ liệu qua lại giữa user space và kernel space.",
      "Zero-copy không phải nén kích thước dữ liệu về 0 khi truyền.",
      "Hệ thống vẫn cần bộ nhớ đệm nguồn/đích hoặc trang nhớ ánh xạ dùng chung.",
      "Kernel vẫn kiểm tra đầy đủ quyền truy cập file và vùng nhớ trước khi truyền."
    ],
    "tip": "Zero-copy = zero CPU copy giữa user space và kernel space."
  },
  "c-332": {
    "choices": [
      "POSIX message queue chỉ là IPC cục bộ trên một máy, không truyền qua LAN.",
      "Kích thước và số message vẫn bị giới hạn bởi mq_msgsize và mq_maxmsg.",
      "Các lệnh mq_send/mq_receive đều là syscall đi qua kernel điều phối.",
      "Truyền theo thông điệp rời rạc giữ ranh giới và bốc message ưu tiên cao trước."
    ],
    "tip": "Pipe là luồng byte vô định; POSIX mq giữ ranh giới message + có priority."
  },
  "c-333": {
    "choices": [
      "AF_UNIX (AF_LOCAL) định danh socket cục bộ qua đường dẫn file hoặc namespace.",
      "AF_INET dùng cho mạng IPv4 kể cả 127.0.0.1, vẫn đi qua tầng TCP/IP.",
      "AF_PACKET dùng để bắt hoặc gửi frame thô ở tầng liên kết dữ liệu (L2).",
      "AF_NETLINK dùng để giao tiếp cấu hình giữa user space và nhân Linux."
    ],
    "tip": "Unix Domain Socket → AF_UNIX (hoặc AF_LOCAL), bỏ qua ngăn xếp TCP/IP."
  },
  "c-334": {
    "choices": [
      "Hút nhanh vào queue, tăng SO_RCVBUF, giám sát RcvbufErrors và báo sender giảm nhịp.",
      "TCP_NODELAY dùng để tắt thuật toán Nagle trên TCP, không áp dụng cho UDP.",
      "Chia nhỏ gói xuống 64 byte làm tăng số gói/giây, khiến vòng đọc càng quá tải.",
      "Tắt checksum UDP không tăng tốc đáng kể mà làm mất khả năng phát hiện lỗi gói."
    ],
    "tip": "UDP rớt gói ở buffer: hút nhanh + tăng SO_RCVBUF + theo dõi RcvbufErrors."
  },
  "c-335": {
    "choices": [
      "io_uring không tách hàng đợi theo hướng Read và Write như vậy.",
      "User ghi yêu cầu vào Submission Queue (SQ) và nhận kết quả ở Completion Queue (CQ).",
      "Ready List và Wait List là thuật ngữ lập lịch/epoll, không phải cặp ring io_uring.",
      "Hai hàng đợi chuẩn của io_uring là Submission và Completion, không phải Input/Output."
    ],
    "tip": "io_uring = cặp ring SQ (nộp việc) và CQ (nhận kết quả)."
  },
  "c-336": {
    "choices": [
      "Identifier và Sequence Number nằm ở 4 byte sau và chỉ có ở một số loại như Echo.",
      "Trường Type chỉ dài 8 bit (1 byte), không phải 16 bit.",
      "Mọi gói ICMP đều mở đầu bằng Type (8 bit), Code (8 bit) và Checksum (16 bit).",
      "Trường TTL nằm trong IP header bên ngoài, không thuộc ICMP header."
    ],
    "tip": "4 byte đầu ICMP = Type (1B) + Code (1B) + Checksum (2B)."
  },
  "c-337": {
    "choices": [
      "Game loop đơn luồng fixed tick giúp mô phỏng tất định và không cần lock nội bộ.",
      "Tách I/O mạng non-blocking qua queue giúp game loop không bị nghẽn bởi socket.",
      "Tách matchmaking và DB ra service riêng giúp game server nhẹ, dễ mở rộng ngang.",
      "Dùng một lock toàn cục sẽ khóa chéo các trận, làm mất khả năng chạy song song."
    ],
    "tip": "RTS mở rộng tốt: mỗi trận 1 loop fixed-tick, tách I/O & DB, cấm lock toàn cục."
  },
  "c-338": {
    "choices": [
      "50 req/s chỉ đúng nếu mỗi request tốn trọn 1 giây, không phải 200 ms.",
      "Theo Little's Law: λ = L ÷ W = 50 ÷ 0,2 s = 250 req/s.",
      "1.000 req/s ứng với W = 50 ms, sai do đổi nhầm đơn vị mili-giây.",
      "10.000 req/s ứng với W = 5 ms, lệch tới 40 lần so với 200 ms."
    ],
    "tip": "1 thread 200 ms → 5 req/s; 50 thread → 50 × 5 = 250 req/s."
  },
  "c-339": {
    "choices": [
      "Chế độ PRIVATE không ngăn cấm các tiến trình khác đọc file gốc trên đĩa.",
      "Ghi thay đổi thẳng xuống file là hành vi của MapMode.READ_WRITE (MAP_SHARED).",
      "Áp dụng copy-on-write: dữ liệu sửa nằm ở bản sao riêng, không đẩy xuống file.",
      "Ánh xạ PRIVATE không khóa file; muốn khóa phải gọi FileChannel.lock()."
    ],
    "tip": "MapMode.PRIVATE = Copy-on-Write: sửa cho riêng mình, file gốc nguyên vẹn."
  },
  "c-340": {
    "choices": [
      "Tăng connectionTimeout chỉ bắt request đứng chờ lâu hơn chứ không giảm số kết nối.",
      "Giảm idleTimeout không giúp ích khi tải cao cả 10 instance đều mở hết 50 kết nối.",
      "leakDetectionThreshold chỉ cảnh báo rò rỉ code, không giảm tổng giới hạn pool.",
      "10 × 50 = 500 > 200 nên phải hạ kích thước pool mỗi instance hoặc đặt PgBouncer."
    ],
    "tip": "Tổng kết nối = instance × pool phải ≤ max_connections, không thì dùng PgBouncer."
  },
  "c-341": {
    "choices": [
      "SSLv3, TLS 1.0 và 1.1 đã lỗi thời và có nhiều lỗ hổng nên bắt buộc tắt.",
      "ECDHE cho Forward Secrecy và AEAD (AES-GCM/ChaCha20) vừa mã hóa vừa xác thực.",
      "X25519 và P-256 là các nhóm đường cong elliptic chuẩn, an toàn và tốc độ cao.",
      "Thuật toán RC4 đã bị bẻ gãy và bị cấm sử dụng hoàn toàn trong chuẩn TLS."
    ],
    "tip": "TLS chuẩn: bật ≥ 1.2, tắt bản cũ & RC4, dùng ECDHE (X25519/P-256) + AEAD."
  },
  "c-342": {
    "choices": [
      "QUIC không gửi trùng mọi gói hai lần gây lãng phí băng thông mạng.",
      "Dùng một hàng đợi chung chính là nguyên nhân gây HoL blocking của TCP.",
      "Các stream chạy độc lập nên mất gói chỉ dừng đúng stream đó, stream khác đi tiếp.",
      "QUIC vẫn truyền lại gói mất để bảo đảm tin cậy chứ không hề tắt retransmission."
    ],
    "tip": "QUIC chia nhiều stream độc lập trong transport: mất 1 stream không kẹt stream khác."
  },
  "c-343": {
    "choices": [
      "Không gian ảo 64-bit rất lớn, demand paging chỉ nạp trang nhớ khi truy cập thật.",
      "Map từng cửa sổ giúp tránh giới hạn API (như 2 GB của Java) và kiểm soát bộ nhớ.",
      "mmap ánh xạ vào địa chỉ ảo chứ không yêu cầu nạp trọn 200 GB vào RAM vật lý.",
      "madvise (như MADV_SEQUENTIAL/DONTNEED) giúp tối ưu đọc trước và tránh thrashing."
    ],
    "tip": "mmap file to > RAM vẫn được trên 64-bit; nhớ map từng cửa sổ + dùng madvise."
  },
  "c-344": {
    "choices": [
      "Dồn toàn bộ byte chưa đọc (từ position tới limit) về đầu buffer tại vị trí 0.",
      "Xóa toàn bộ dữ liệu để ghi lại từ đầu là hành vi của clear(), không phải compact().",
      "Sau khi dồn xong, position nằm ngay sau byte cuối còn lại để sẵn sàng ghi tiếp.",
      "Nếu còn byte chưa đọc, compact() vẫn phải copy mảng bộ nhớ về đầu buffer."
    ],
    "tip": "compact() = dồn byte dở dang về đầu buffer, đặt position ngay sau để đọc/ghi tiếp."
  },
  "c-345": {
    "choices": [
      "Backend A có tỷ lệ 30 ÷ 3 = 10, lớn hơn mức của B nên không được chọn.",
      "Backend B có tỷ lệ 8 ÷ 1 = 8, nhỏ nhất trong ba máy (so với 10 và 9).",
      "Backend C có tỷ lệ 18 ÷ 2 = 9, vẫn lớn hơn mức 8 của B.",
      "Ba tỷ số lần lượt là 10, 8 và 9 hoàn toàn khác nhau, không hề bằng nhau."
    ],
    "tip": "Weighted least connections = lấy (số kết nối ÷ weight) nhỏ nhất: 8 < 9 < 10."
  },
  "c-346": {
    "choices": [
      "Xóa dòng của người dùng sẽ làm sai lệch và mất mát nội dung thư.",
      "SMTP không bắt buộc phải mã hóa toàn bộ thư sang Base64 chỉ vì dấu chấm.",
      "Thêm 1 dấu chấm đầu dòng (dot-stuffing) để tránh nhầm với dấu kết thúc thư.",
      "Toàn bộ nội dung email phải đi liền mạch trong một lệnh DATA duy nhất."
    ],
    "tip": "SMTP kết thư bằng dòng 1 dấu chấm → đầu dòng có chấm phải nhân đôi."
  },
  "c-347": {
    "choices": [
      "Dừng ngay ở phản hồi đầu tiên sẽ bỏ sót các node gần target hơn ở nhánh khác.",
      "Mỗi vòng Kademlia hỏi song song α node (thường 3 node) để giảm trễ, không hỏi 1.",
      "Lookup dừng khi cả k node gần nhất đã biết đều được hỏi và không có node gần hơn.",
      "Đầu ra là tập k node gần target ID nhất để chuẩn bị gọi STORE hoặc FIND_VALUE."
    ],
    "tip": "Kademlia FIND_NODE: hỏi song song α node, dừng khi k node gần nhất đều đã hỏi."
  },
  "c-348": {
    "choices": [
      "BODY.PEEK[] vẫn tải cả header và body; chỉ lấy header dùng BODY.PEEK[HEADER].",
      "Từ khóa .PEEK không liên quan đến thuật toán nén hay tăng tốc độ tải.",
      "Lệnh FETCH chỉ đọc dữ liệu thư trên server, không bao giờ tự xóa thư.",
      "BODY.PEEK[] đọc nội dung ngầm mà không tự động gắn cờ \\Seen lên thư chưa đọc."
    ],
    "tip": "IMAP PEEK = nhìn trộm thư: đọc hết nội dung nhưng giữ nguyên trạng thái chưa đọc."
  },
  "c-349": {
    "choices": [
      "SOAP chạy qua HTTPS bình thường và rất phổ biến trong thực tế.",
      "HTTPS hoạt động chuẩn trên nền TCP (hoặc QUIC), không phải yêu cầu UDP.",
      "HTTPS không hề yêu cầu tắt hay loại bỏ SOAP Header khi truyền.",
      "HTTPS chỉ bảo vệ từng chặng nên gateway đọc được rõ; WS-Security bảo vệ đầu-cuối."
    ],
    "tip": "HTTPS = bảo mật từng hop (gateway giải mã được); WS-Security = bảo mật đầu-cuối."
  },
  "c-350": {
    "choices": [
      "Nhận sự kiện rồi đẩy vào queue cho thread khác là mô hình Half-Sync/Half-Async.",
      "Mỗi thread giữ cố định một kết nối suốt vòng đời là mô hình thread-per-connection.",
      "Leader làm nhiệm vụ chờ sự kiện I/O trên bộ phân kênh, không phải chỉ ghi log.",
      "Leader nhường vai trò cho follower rồi tự xử lý luôn sự kiện, tránh truyền qua queue."
    ],
    "tip": "Leader/Followers: Leader bắt việc xong nhường ghế Leader rồi tự làm, bỏ qua queue."
  },
  "c-351": {
    "choices": [
      "2 DMA copy + 2 CPU copy qua user buffer cùng 4 lần chuyển ngữ cảnh user/kernel.",
      "1 lần copy và 1 context switch không đủ cho cả hai syscall read() và write().",
      "Gọi read() và write() luôn phát sinh chuyển ngữ cảnh user/kernel và DMA copy.",
      "Mỗi syscall chuyển vào/ra kernel 2 lần nên tổng cộng là 4 context switch, không 2."
    ],
    "tip": "read() + write() truyền thống = 4 copy (2 DMA + 2 CPU) và 4 context switch."
  },
  "c-352": {
    "choices": [
      "Server vẫn hiểu Base64 không TLS nhưng nhiều nơi cấm vì lý do bảo mật.",
      "Base64 chỉ mã hóa định dạng không khóa, ai bắt gói tin đều dịch ngược ra mật khẩu.",
      "SMTP giữa các MTA ở cổng 25 vẫn có thể chạy không TLS nếu không xác thực.",
      "AUTH PLAIN hoạt động độc lập ở tầng ứng dụng, không phụ thuộc IPv4 hay IPv6."
    ],
    "tip": "Base64 không phải mã hóa bảo mật → AUTH PLAIN/LOGIN bắt buộc bọc trong TLS."
  },
  "c-353": {
    "choices": [
      "Dùng pool (ưu tiên off-heap) để tái sử dụng buffer, triệt tiêu allocation rate và GC.",
      "Tăng cỡ lên 1 MB mà vẫn cấp mới liên tục chỉ làm lãng phí RAM và tăng áp lực GC.",
      "Gọi System.gc() sau mỗi message kích hoạt Full GC liên tục làm sập hiệu năng.",
      "Tăng gấp đôi số thread chỉ làm tăng tranh chấp và sinh rác bộ nhớ nhanh hơn."
    ],
    "tip": "Throughput GB/s hay bị GC pause → tái sử dụng buffer pool off-heap."
  },
  "c-354": {
    "choices": [
      "XML Digital Signature ký lên thông điệp để phát hiện mọi thay đổi qua các hop.",
      "UsernameToken plain text chỉ xác thực danh tính, không bảo vệ toàn vẹn nội dung.",
      "Xóa SOAP Header sẽ làm mất luôn vị trí gắn chữ ký và thông tin WS-Security.",
      "Tăng kích thước Envelope không giúp chống giả mạo mà chỉ làm tốn băng thông."
    ],
    "tip": "WS-Security chống sửa đổi toàn vẹn → XML Signature; che giấu → XML Encryption."
  },
  "c-355": {
    "choices": [
      "Bị firewall cắt khi nhàn rỗi là lỗi stale connection, khắc phục bằng maxLifetime.",
      "Lộ dữ liệu qua kênh rõ là thiếu mã hóa TLS, không phải rò rỉ pool.",
      "Pool chuẩn luôn khóa trần kết nối không cho phép vượt quá maximumPoolSize.",
      "Code mượn kết nối xong quên đóng trả về pool (thiếu try-with-resources/finally)."
    ],
    "tip": "Connection leak = mượn kết nối mà quên trả lại pool cho đến khi cạn kiệt."
  },
  "c-356": {
    "choices": [
      "queue.Queue khóa chặn đồng bộ nên dùng trong coroutine sẽ làm đứng cả event loop.",
      "queue.Queue dùng task_done() và join() để luồng chính đợi worker làm hết việc.",
      "asyncio.Queue dùng await put()/get() để nhường điều khiển mượt trong event loop.",
      "Trong Python, queue.Queue(maxsize=0) quy ước sức chứa không giới hạn, không phải 0."
    ],
    "tip": "Đa luồng → queue.Queue (task_done/join); asyncio → asyncio.Queue (await)."
  },
  "c-357": {
    "choices": [
      "Lỗ hổng Java Object Serialization (readObject) cho phép RCE qua gadget chain.",
      "RMI Registry và JRMP mặc định truyền bản rõ, không tự mã hóa nếu thiếu SSL.",
      "Nếu không cấu hình SSLSocketFactory, dữ liệu truyền qua TCP rất dễ bị nghe lén.",
      "Tính năng codebase cho phép RMIClassLoader tải và chạy bytecode độc hại từ xa."
    ],
    "tip": "RMI thiếu bảo mật dính 3 lỗi lớn: Deserialization RCE, truyền rõ, tải codebase lạ."
  },
  "c-358": {
    "choices": [
      "MANIFEST.MF chỉ chứa metadata và Main-Class của file JAR, không cấp quyền bảo mật.",
      "RMI không dùng khái niệm Registry file để cấu hình quyền cho mã từ xa.",
      "Codebase chỉ là thuộc tính URL trỏ nơi tải class, không phải file phân quyền.",
      "Security policy file khai báo các khối grant permission giới hạn quyền của mã tải về."
    ],
    "tip": "Cấp quyền chạy mã từ xa → nhớ ngay Policy file (-Djava.security.policy)."
  },
  "c-359": {
    "choices": [
      "Ít backend khỏe mà gánh 100% tải sẽ quá tải và sập dây chuyền theo hiệu ứng domino.",
      "Panic threshold chỉ đổi cách định tuyến tải, không tăng tần suất kiểm tra lỗi.",
      "Load balancer không dùng panic threshold để gửi lệnh restart tới các backend.",
      "Nếu health check báo lỗi giả hàng loạt, fail-open giúp giữ dịch vụ sống sót phần nào."
    ],
    "tip": "Quá nửa lỗi thì fail-open: tránh sập dây chuyền và đỡ chết oan do health check sai."
  },
  "c-360": {
    "choices": [
      "CORBA sinh ra cho hệ phân tán qua mạng, không bị giới hạn trong một máy đơn lẻ.",
      "CORBA dùng chuẩn IDL đa ngôn ngữ qua IIOP, còn RMI gắn chặt với hệ sinh thái Java.",
      "CORBA bắt buộc định nghĩa interface bằng IDL trước khi sinh mã cho từng ngôn ngữ.",
      "CORBA giao tiếp qua mạng TCP/IP chuẩn thông qua giao thức IIOP."
    ],
    "tip": "CORBA = IDL đa ngôn ngữ (C++, Java...); RMI = thuần Java trên JVM."
  },
  "c-361": {
    "choices": [
      "Lệnh netstat -r chỉ in bảng định tuyến IP, không xem thông số nội tại TCP.",
      "Lệnh tc chỉ hiển thị thống kê hàng đợi qdisc ở tầng giao diện mạng.",
      "Lệnh ip route show dùng để xem các tuyến đường định tuyến IP của hệ thống.",
      "Lệnh ss -ti lọc socket TCP (-t) và in thông số tắc nghẽn nội bộ (-i) như cwnd, rtt."
    ],
    "tip": "ss = socket stats; -t là TCP, -i là internal info (cwnd, rtt, pacing)."
  },
  "c-362": {
    "choices": [
      "RMI tuần tự hóa đối tượng sang luồng nhị phân qua Java Serialization, không chỉ text.",
      "RMI vẫn chạy trên nền TCP/IP thông qua giao thức JRMP hoặc IIOP.",
      "RMI nâng RPC thành gọi phương thức đối tượng, hỗ trợ đóng gói, kế thừa và đa hình.",
      "Mục tiêu của RMI là gọi đối tượng từ xa giữa các máy khác nhau qua mạng."
    ],
    "tip": "RPC gọi hàm thủ tục, còn RMI gọi phương thức trên đối tượng (OOP)."
  },
  "c-363": {
    "choices": [
      "QUIC không nén toàn bộ payload, chỉ nén header HTTP qua QPACK nhẹ nhàng.",
      "QUIC chỉ gửi lại gói khi phát hiện mất, hoàn toàn không nhân đôi mọi gói tin.",
      "QUIC hỗ trợ đầy đủ mã hóa phần cứng AES-GCM bên cạnh ChaCha20-Poly1305.",
      "QUIC chạy ở user space trên UDP, tốn syscall và mã hóa từng gói thay vì offload NIC."
    ],
    "tip": "TCP hưởng ké offload kernel/NIC; QUIC tự cày ở user space nên ngốn CPU hơn."
  },
  "c-364": {
    "choices": [
      "Stub và skeleton chỉ làm nhiệm vụ proxy truyền tin, không sửa thuật toán nghiệp vụ.",
      "Code gọi RMI vẫn bắt buộc xử lý RemoteException vì lỗi mạng luôn có thể xảy ra.",
      "Stub/skeleton che giấu toàn bộ socket và đóng gói để gọi từ xa y như hàm cục bộ.",
      "Ứng dụng Java RMI vẫn luôn đòi hỏi môi trường JVM ở cả phía client và server."
    ],
    "tip": "Stub ở client, Skeleton ở server: giấu sạch socket để gọi xa như gọi gần."
  },
  "c-365": {
    "choices": [
      "Startup chỉ kết thúc khi băng thông ước lượng bão hòa qua 3 RTT, không dựa vào mất gói.",
      "Pha Startup dùng gain 2/ln2 (~2,89) giúp nhân đôi tốc độ dò băng thông mỗi RTT.",
      "Drain nhằm giảm tốc độ để xả hàng đợi, không phải đẩy cwnd lên 4 × BDP.",
      "Pha Drain dùng pacing gain < 1 (≈0,35) để rút sạch queue vừa tạo ở pha Startup."
    ],
    "tip": "BBR Startup đạp ga 2/ln2 (~2,89) dò đỉnh; Drain phanh gain < 1 xả sạch queue."
  },
  "c-366": {
    "choices": [
      "Sender vẫn phát hiện được mất gói nhờ bộ đếm timeout dù seq chỉ có 1 bit.",
      "Gói hay ACK cũ đến muộn mang cùng bit 0/1 dễ bị nhận nhầm thành gói mới.",
      "Stop-and-Wait chỉ nhận từng gói một (window = 1) nên không buffer gói đến trước.",
      "Stop-and-Wait trên mạng trễ cao cho throughput rất thấp chứ không gây nghẽn."
    ],
    "tip": "Seq 1 bit chỉ có 0 và 1: gói trễ quay vòng dễ trùng bit → nhầm cũ thành mới."
  },
  "c-367": {
    "choices": [
      "Node 4 ứng với finger[1] (1+1=2 → 4) và finger[2] (1+2=3 → 4), nhỏ hơn 5.",
      "Tính (1 + 2^(3-1)) mod 16 = 5; node đầu tiên ≥ 5 trong {1,4,9,11,14} là Node 9.",
      "Node 11 lớn hơn Node 9 nên không phải node kế tiếp gần nhất của điểm nhảy 5.",
      "Node 14 vượt quá xa điểm nhảy 5 và bỏ qua mất nút kế tiếp gần nhất là Node 9."
    ],
    "tip": "finger[3] của 1: tính 1 + 2^(3-1) = 5, rồi tìm node đầu tiên ≥ 5 trên vòng."
  },
  "c-368": {
    "choices": [
      "Khối 4 KB quá nhỏ không thể chứa đủ yêu cầu 5 KB nên pool không thể cấp.",
      "Khối 16 KB dư quá nhiều (lãng phí 68,75%) khi đã có khối 8 KB vừa đủ chứa.",
      "Pool chọn khối nhỏ nhất ≥ 5 KB là 8 KB, phần thừa nội khối là 3/8 = 37,5%.",
      "Cấp khối 8 KB cho request 5 KB luôn thừa 3 KB trống bên trong, không thể bằng 0."
    ],
    "tip": "Chọn khối nhỏ nhất ≥ nhu cầu: cần 5 nhận 8, thừa 3/8 = 37,5%."
  },
  "c-369": {
    "choices": [
      "Gọi hàm đồng bộ và chờ kết quả ngay là thế mạnh của RMI/RPC, không phải Kafka.",
      "Hệ 1 client - 1 server đơn giản nên gọi trực tiếp, dựng thêm Kafka là thừa.",
      "Chạy cục bộ trên một máy đơn thì không cần middleware nhắn tin phân tán.",
      "Kafka tách rời thời gian gửi-nhận bất đồng bộ và cho nhiều consumer đọc chung event."
    ],
    "tip": "Cần kết quả ngay → RMI; cần bất đồng bộ, tách rời và nhiều nơi đọc → Kafka."
  },
  "c-370": {
    "choices": [
      "Đợi 3 producer xong mới thả đủ 5 poison pill để cả 5 consumer dừng sạch và đủ.",
      "Chỉ thả 3 viên thì 2 consumer sẽ treo mãi, lại dễ khiến consumer tắt sớm.",
      "1 poison pill chỉ dừng 1 consumer nếu không có kênh điều phối tắt riêng.",
      "Nếu dừng lúc hàng đợi rỗng, consumer sẽ thoát oan khi producer chỉ tạm chậm."
    ],
    "tip": "Đếm theo số consumer: đợi M producer xong hết mới thả đúng N poison pill."
  },
  "c-371": {
    "choices": [
      "Game server vẫn chạy tốt trong container qua các nền tảng như Kubernetes/Agones.",
      "Game server ngốn rất nhiều CPU để chạy vòng lặp game loop và tính vật lý.",
      "Game server có đầy đủ công cụ giám sát như Prometheus theo dõi tick, CCU, phòng.",
      "State trận đấu nằm trong RAM nên scale-in phải đợi hết trận mới được tắt node."
    ],
    "tip": "Game stateful giữ trận trong RAM: tắt bừa là đứt trận, scale-in phải chờ hết ván."
  },
  "c-372": {
    "choices": [
      "DGC chỉ gỡ tham chiếu từ xa, còn thu hồi RAM thật vẫn do local GC của JVM làm.",
      "RMI DGC dùng cơ chế thuê bao (lease) có thời hạn để theo dõi client còn sống.",
      "Client phải định kỳ gia hạn (gửi dirty call) trước khi lease hết hạn để giữ object.",
      "Khi hết lease hoặc client gọi clean, server biết không còn ai giữ để cho GC thu hồi."
    ],
    "tip": "DGC = thuê bao (lease): còn dùng thì renew, hết hạn mới nhả cho local GC dọn."
  },
  "c-373": {
    "choices": [
      "HTTP/2 chạy trên TLS 1.3 vẫn là HTTP/2 trên TCP, vẫn bị nghẽn đầu hàng TCP.",
      "WebSocket là giao thức chạy trên HTTP/TCP, không phải tầng vận chuyển của HTTP/3.",
      "HTTP/3 chạy trực tiếp trên giao thức vận chuyển QUIC (UDP + TLS 1.3 tích hợp).",
      "HTTP/1.1 không nén header; HTTP/3 dùng QPACK chạy trên QUIC chứ không phải HTTP/1.1."
    ],
    "tip": "HTTP/1.1 & HTTP/2 chạy trên TCP; HTTP/3 chuyển hẳn sang QUIC (trên UDP)."
  },
  "c-374": {
    "choices": [
      "Piggybacking kẹp ACK vào gói dữ liệu gửi ngược về, bớt số gói ACK trống và header.",
      "Gộp nhiều mảnh dữ liệu thành gói lớn là batching/Nagle, không phải piggybacking.",
      "Gửi ACK trước khi nhận gói là vi phạm độ tin cậy, dễ gây mất dữ liệu vĩnh viễn.",
      "Piggybacking chỉ là ghép ACK vào gói dữ liệu chiều về, không phải cơ chế mã hóa."
    ],
    "tip": "Piggybacking = cho ACK \"đi nhờ xe\" gói dữ liệu chiều ngược để đỡ tốn gói riêng."
  },
  "c-375": {
    "choices": [
      "libevent là thư viện event loop cổ điển bọc epoll/kqueue, không chuyên cho io_uring.",
      "libuv là thư viện event loop đa nền tảng (dùng cho Node.js), không phải wrapper io_uring.",
      "libaio là thư viện bọc Linux AIO kiểu cũ, không tương thích giao diện io_uring.",
      "liburing là thư viện C chuẩn giúp thao tác SQ/CQ ring buffer của io_uring gọn nhẹ."
    ],
    "tip": "Dùng io_uring ở user space thì gọi đúng cặp tên: liburing."
  },
  "c-376": {
    "choices": [
      "Độ dài hàng đợi không làm CPU hay tốc độ xử lý của consumer chạy nhanh hơn.",
      "Mã 503 chỉ báo quá tải (Service Unavailable), không thu nhỏ payload của client.",
      "Hàng đợi lớn lúc quá tải chỉ làm tăng thời gian chờ; xả tải 503 giúp giữ p99 thấp.",
      "Hàng đợi lớn làm ngâm request quá lâu đến timeout chứ không tự làm mất message."
    ],
    "tip": "Quá tải mà queue to chỉ ủ lâu thêm (Little); chặt queue + 503 fail-fast để cứu p99."
  },
  "c-377": {
    "choices": [
      "UDDI không dùng từ Unified hay Data, đây là cụm từ ghép nhiễu.",
      "Chuẩn UDDI không có chữ Directory hay Distributed Interfaces.",
      "UDDI viết tắt chuẩn là Universal Description, Discovery and Integration.",
      "UDDI không liên quan tới Deployment Infrastructure."
    ],
    "tip": "UDDI = Universal Description, Discovery and Integration (Mô tả - Tìm kiếm - Tích hợp)."
  },
  "c-378": {
    "choices": [
      "DGC chạy định kỳ theo luồng nền theo chu kỳ lease chứ không chạy một lần lúc đầu.",
      "Client crash hoặc lease dài giữ tham chiếu DGC quá lâu làm object dồn ứ gây OOM.",
      "RMI Registry chỉ lưu stub trỏ về object đã export, không tự nhân bản object.",
      "Rò rỉ tham chiếu DGC là nguyên nhân rất phổ biến gây OOM trên server RMI chạy lâu."
    ],
    "tip": "Client chết bất ngờ không báo clean → DGC giữ lease lâu → server dồn rác thành OOM."
  },
  "c-379": {
    "choices": [
      "Tắt PIPELINING không sửa cách parser nhận diện dấu kết thúc bên trong phần DATA.",
      "Dùng HELO thay EHLO chỉ bỏ extension chứ không chuẩn hóa dấu kết thúc thư DATA.",
      "Tăng độ dài dòng lệnh không liên quan tới lỗ hổng ranh giới kết thúc thông điệp.",
      "Bắt buộc đúng chuẩn CRLF.CRLF và cấm LF/CR lẻ giúp hai MTA hiểu cùng ranh giới thư."
    ],
    "tip": "Chống SMTP smuggling: chỉ nhận CRLF.CRLF đúng chuẩn, cấm CR/LF lẻ trong DATA."
  },
  "c-380": {
    "choices": [
      "Producer gửi cố định cho một consumer là ghép cặp 1-1, không có bước chia-gộp.",
      "Một nguồn phát cùng bản sao cho mọi consumer là mô hình broadcast / pub-sub.",
      "Fan-out rẽ nhánh việc ra nhiều worker chạy song song, fan-in gom kết quả về một chỗ.",
      "Dồn hết vào một thread làm mất tính song song, trái ngược với fan-out/fan-in."
    ],
    "tip": "Fan-out = bung ra nhiều worker làm song song; Fan-in = gom hết kết quả về một mối."
  },
  "c-381": {
    "choices": [
      "Tăng số gói probe vẫn bị firewall chặn sạch vì cùng dùng ICMP/UDP cổng cấm.",
      "Dừng trước firewall thì chỉ thấy hop giữa, không thể đo tới máy chủ đích.",
      "IP Record Route bị đa số router chặn và chỉ chứa tối đa 9 địa chỉ IP.",
      "Gửi TCP SYN tới port 443 lọt qua firewall HTTPS; hop trả Time Exceeded, đích trả SYN-ACK."
    ],
    "tip": "ICMP & UDP bị chặn nhưng HTTPS mở → chạy TCP traceroute gõ thẳng cửa port 443."
  },
  "c-382": {
    "choices": [
      "Gửi không giới hạn trước khi xác thực sẽ biến server thành công cụ khuếch đại DDoS.",
      "Theo RFC 9000, server chỉ được phản hồi tối đa gấp 3 lần số byte nhận trước khi xác thực.",
      "Giả mạo IP nguồn xảy ra trên cả IPv4 và IPv6 nên giới hạn 3x áp dụng cho cả hai.",
      "Client đệm gói Initial lên tối thiểu 1200 byte để server đủ hạn mức 3600 byte trả lời."
    ],
    "tip": "QUIC chống DDoS UDP: client đệm 1200 B, server trả tối đa ×3 trước khi xác thực IP."
  },
  "c-383": {
    "choices": [
      "Sai bản chất RMI: client chỉ giữ stub, không chứa bản sao logic để tự chạy cục bộ.",
      "Đúng với RMI: remote object thật luôn nằm và xử lý logic ngay trên server trung tâm.",
      "Đúng với RMI: client dùng stub làm đại diện cục bộ để gửi lời gọi qua mạng.",
      "Đúng với RMI: mọi lời gọi từ xa có thể lỗi mạng nên đều khai báo ném RemoteException."
    ],
    "tip": "RMI không tải cả logic về chạy ở client — client chỉ cầm mỗi cái stub gọi sang server."
  },
  "c-384": {
    "choices": [
      "QUIC không dùng duplicate ACK kiểu TCP và còn kết hợp thêm ngưỡng thời gian RTT.",
      "QUIC chỉ có ACK frame liệt kê các dải gói đã nhận, hoàn toàn không có NACK frame.",
      "Gói sai checksum UDP bị tầng dưới âm thầm vứt bỏ chứ không dùng báo mất gói QUIC.",
      "QUIC báo mất gói khi gói sau cách ≥ 3 số đã ACK hoặc quá hạn thời gian theo RTT."
    ],
    "tip": "QUIC bắt mất gói bằng 2 ngưỡng RFC 9002: cách 3 packet number hoặc quá ngưỡng RTT."
  },
  "c-385": {
    "choices": [
      "Linux AIO dễ bị block với buffered I/O (thiếu O_DIRECT) và hỗ trợ socket rất kém.",
      "Linux AIO hỗ trợ đọc ghi file dung lượng lớn bình thường, không giới hạn 1 MB.",
      "Linux AIO có từ thời kernel 2.6 rất cũ, còn io_uring mới xuất hiện từ Linux 5.1.",
      "Linux AIO vẫn nhận danh sách yêu cầu iocb qua io_submit, dù thiết kế kém hiệu quả."
    ],
    "tip": "Linux AIO (io_submit) chỉ mượt khi có O_DIRECT; buffered file dễ block và yếu socket."
  },
  "c-386": {
    "choices": [
      "Slow start nâng dần trọng số giúp backend mới làm nóng cache/JIT từ từ trước khi full tải.",
      "IP hash làm lệch tải theo IP và không có cơ chế làm nóng backend mới từ từ.",
      "Đặt trọng số gấp 10 càng hút thêm bão request đè chết backend đang lạnh.",
      "P2C (bốc 2 chọn 1) tránh dồn 100% tải vào node có 0 kết nối và giúp kiểm soát nhịp tăng."
    ],
    "tip": "Backend mới 0 conn rất dễ sốc tải: dùng Slow start nâng trọng số dần hoặc P2C."
  },
  "c-387": {
    "choices": [
      "Annotation @WebService không có thuộc tính mtom=true nào theo chuẩn JAX-WS.",
      "JAX-WS dùng @MTOM(enabled=true) hoặc @BindingType với URI MTOM binding để bật MTOM.",
      "Annotation @WebMethod không hỗ trợ tham số mtom=true.",
      "@XmlRootElement thuộc JAXB để ánh xạ lớp-XML, không có thuộc tính mtom."
    ],
    "tip": "Bật MTOM trong JAX-WS: gắn thẳng @MTOM hoặc @BindingType(...MTOM_BINDING)."
  },
  "c-388": {
    "choices": [
      "LinkedBlockingQueue vẫn dùng ReentrantLock (loại lock-free là ConcurrentLinkedQueue).",
      "Tách riêng putLock và takeLock giúp producer đẩy vào song song với consumer lấy ra.",
      "Các node của LinkedBlockingQueue vẫn nằm trên Java heap bình thường.",
      "ArrayBlockingQueue dùng mảng vòng với 2 con trỏ index, không sao chép cả mảng."
    ],
    "tip": "Linked = 2 đầu nên 2 lock (put/take song song); Array = 1 lock chung nên dễ kẹt."
  },
  "c-389": {
    "choices": [
      "Chia sẻ ring SQ/CQ qua mmap giúp bỏ bước copy cấu trúc request qua lại user-kernel.",
      "Chế độ thường vẫn gọi io_uring_enter; ngay cả SQPOLL cũng cần gọi để đánh thức khi ngủ.",
      "Kernel vẫn bắt buộc kiểm tra phân quyền file để đảm bảo bảo mật hệ thống.",
      "Ghi nhiều SQE vào vòng đệm rồi nộp hàng loạt trong một syscall giúp giảm mạnh overhead."
    ],
    "tip": "io_uring nhanh nhờ 2 thứ: bộ nhớ chung bỏ copy (SQ/CQ) + gom nhiều lệnh 1 syscall."
  },
  "c-390": {
    "choices": [
      "Nới thời gian tick làm tụt tick rate và khiến toàn bộ người chơi bị giật lag.",
      "Đẩy I/O sang thread worker và trả kết quả về dạng event giúp game loop không bị chặn.",
      "Chờ DB đồng bộ ngay trong luồng tick là sai lầm kinh điển làm đứng cả phòng chơi.",
      "Gom thay đổi và ghi nền theo batch (write-behind) giữ thời gian mỗi tick ổn định."
    ],
    "tip": "Game loop cấm block I/O: đẩy đọc ghi sang worker và dồn batch ghi nền."
  },
  "c-391": {
    "choices": [
      "Kiểm tra điều kiện trên server không nhằm mục đích tiết kiệm băng thông phản hồi.",
      "Client luôn có thể bị hack/sửa gói tin nên authoritative server phải kiểm tra mọi lệnh.",
      "UDP có thể mất/trễ gói chứ không tự sửa tọa độ vì đã có checksum kiểm lỗi.",
      "Client vẫn giữ bản sao state cục bộ để vẽ hình, kiểm tra là để chống gian lận."
    ],
    "tip": "Never trust the client: server nắm quyền thật phải tự check tiền, vị trí, quyền."
  },
  "c-392": {
    "choices": [
      "Hệ 32-bit chỉ có tối đa 4 GB địa chỉ ảo nên rất nhanh cạn khi mmap nhiều file lớn.",
      "mmap chỉ ánh xạ trang nhớ vào địa chỉ ảo, hoàn toàn không tự mã hóa dữ liệu.",
      "mmap dùng tốt cho file hàng GB; 4 KB chỉ là kích thước 1 page bộ nhớ thông thường.",
      "Nếu file bị cắt ngắn (truncate) trong lúc đang map, truy cập vùng mất sẽ nổ SIGBUS."
    ],
    "tip": "2 bẫy kinh điển của mmap: hẹp địa chỉ ảo 32-bit và file bị truncate gây SIGBUS."
  },
  "c-393": {
    "choices": [
      "Client đoán nhóm ECDHE và gửi sẵn key_share ngay trong ClientHello nên xong trong 1-RTT.",
      "Bắt tay TLS 1.3 đầy đủ vẫn phải gửi chứng chỉ để client xác thực danh tính server.",
      "Khóa cài sẵn là cơ chế PSK riêng, không phải cách bắt tay 1-RTT chuẩn của TLS 1.3.",
      "TLS vẫn chạy trên kết nối TCP đã bắt tay 3 bước xong (trừ trường hợp dùng TFO)."
    ],
    "tip": "TLS 1.3 cắt còn 1-RTT vì client gửi sẵn key_share ngay từ phát ClientHello đầu tiên."
  },
  "c-394": {
    "choices": [
      "Merkle tree chỉ lưu mã băm để kiểm chứng toàn vẹn chứ không nén dữ liệu file.",
      "Chỉ cần root hash và nhánh proof, peer kiểm tra ngay từng chunk vừa tải về có đúng không.",
      "Hàm băm mật mã khiến chỉ cần sửa 1 bit dữ liệu là root hash định danh lập tức đổi.",
      "Phép tính khoảng cách XOR dùng trong định tuyến Kademlia, không phải Merkle tree."
    ],
    "tip": "Merkle tree + root hash: tải mảnh nào kiểm ngay mảnh đó, khỏi đợi đủ cả file."
  },
  "c-395": {
    "choices": [
      "setsockopt mức IPPROTO_TCP với tùy chọn TCP_CONGESTION đổi thuật toán cho riêng socket đó.",
      "SO_PRIORITY đặt độ ưu tiên QoS cho gói tin chứ không chọn thuật toán kiểm soát nghẽn.",
      "Đổi sysctl ảnh hưởng toàn hệ thống/namespace chứ không áp dụng riêng cho 1 socket.",
      "TCP_NODELAY chỉ tắt thuật toán Nagle để giảm trễ gói nhỏ, không liên quan đến BBR."
    ],
    "tip": "Đổi BBR cho 1 socket riêng: setsockopt(fd, IPPROTO_TCP, TCP_CONGESTION, \"bbr\")."
  },
  "c-396": {
    "choices": [
      "Thẻ types chỉ khai báo kiểu dữ liệu XML Schema, không chứa URL endpoint.",
      "Thẻ service (chứa port và soap:address) khai báo URL endpoint thực tế để gọi dịch vụ.",
      "Thẻ message chỉ mô tả cấu trúc tham số vào/ra trừu tượng của thông điệp.",
      "Thẻ portType liệt kê các operation như interface, chưa gắn giao thức hay URL."
    ],
    "tip": "WSDL có 5 phần: nhớ ngay cặp service → port → address chứa URL gọi dịch vụ."
  },
  "c-397": {
    "choices": [
      "UDP không tự nhân bản thành hai giao dịch logic nếu server xử lý kiểm tra trạng thái chuẩn.",
      "Tính sai giá không làm bán một món đồ mà nhận tiền tới hai lần.",
      "Lỗi race condition check-then-act; phải tuần tự hóa theo người chơi và check atomic.",
      "Tăng tick rate không ngăn được hai luồng song song đọc cùng dữ liệu chưa cập nhật."
    ],
    "tip": "Bán 1 món ăn 2 lần = race condition → xếp hàng đợi tuần tự + kiểm tra atomic."
  },
  "c-398": {
    "choices": [
      "IGMPv1 chỉ tham gia nhóm (*, G), không hỗ trợ chỉ định địa chỉ nguồn S.",
      "IGMPv2 bổ sung bản tin Leave nhưng vẫn chỉ dùng (*, G), không hỗ trợ lọc nguồn.",
      "Phải từ IGMPv3 trở lên mới đăng ký được cặp (S, G) của SSM, các bản cũ không hỗ trợ.",
      "IGMPv3 hỗ trợ lọc nguồn INCLUDE/EXCLUDE để đăng ký đúng channel (S, G) của SSM."
    ],
    "tip": "SSM cần cặp (S, G) có địa chỉ Source → bắt buộc phải là IGMPv3."
  },
  "c-399": {
    "choices": [
      "Thấy cờ IORING_SQ_NEED_WAKEUP bật thì gọi io_uring_enter(..., IORING_ENTER_SQ_WAKEUP).",
      "Tạo mới instance làm mất sạch các thao tác đang chờ và rất tốn kém không cần thiết.",
      "Kernel thread của io_uring không dùng tín hiệu SIGUSR1 để đánh thức.",
      "Khi đang ngủ kernel thread không tự quét ring nên không thể tự thức nếu thiếu syscall."
    ],
    "tip": "SQPOLL ngủ quên: thấy cờ NEED_WAKEUP thì gọi io_uring_enter kèm SQ_WAKEUP đánh thức."
  },
  "c-400": {
    "choices": [
      "Ghi một phần (partial write) là hành vi bình thường của non-blocking I/O, không phải lỗi.",
      "Lặp while liên tục khi buffer kernel đầy sẽ tạo busy-waiting đốt 100% CPU.",
      "Giữ nguyên buffer còn lại, đăng ký OP_WRITE vào Selector để ghi nốt khi socket rảnh.",
      "Dữ liệu chưa chép được vào send buffer của kernel thì TCP chưa hề có để gửi lại."
    ],
    "tip": "Non-blocking ghi thiếu: giữ phần dư, bật OP_WRITE chờ writable, tránh while đốt CPU."
  },
  "c-401": {
    "choices": [
      "WS-Addressing chuẩn hóa thông tin định tuyến và ReplyTo ngay trong SOAP Header.",
      "OAuth 2.0 là chuẩn ủy quyền cho HTTP/REST API, không thuộc họ WS-* của SOAP.",
      "WS-Policy mô tả các ràng buộc chính sách bảo mật và QoS cho dịch vụ SOAP.",
      "WS-ReliableMessaging đảm bảo truyền thông điệp SOAP tin cậy, không mất hay trùng."
    ],
    "tip": "Thấy tiền tố WS-* (Addressing, Policy, ReliableMessaging) là của SOAP; OAuth là REST."
  },
  "c-402": {
    "choices": [
      "@WebParam gắn trên tham số của hàm để đặt tên thẻ XML tương ứng.",
      "@WebMethod gắn trên từng phương thức để tùy biến operation công bố.",
      "@SOAPBinding cấu hình kiểu đóng gói (Document/RPC, Literal/Encoded).",
      "@WebService gắn ở mức class để đánh dấu lớp Java là một SOAP Web Service endpoint."
    ],
    "tip": "Đánh dấu class là dịch vụ web thì dùng đúng tên lớn nhất: @WebService."
  },
  "c-403": {
    "choices": [
      "Chỉ có một backend thì không có nhiều máy chủ để mà chia tải xoay vòng.",
      "Cấu hình giống hệt nhau thì dùng round-robin thường chia đều 1:1 là đủ.",
      "Muốn ghim session theo IP thì phải dùng IP hash, không phải weighted round-robin.",
      "Máy khỏe gán trọng số cao, máy yếu gán trọng số thấp để chia tải tương xứng năng lực."
    ],
    "tip": "Weighted = chia theo sức: backend cấu hình mạnh yếu khác nhau mới cần gán trọng số."
  },
  "c-404": {
    "choices": [
      "Chỉ khởi tạo đối tượng khi có yêu cầu giúp tiết kiệm lượng lớn RAM và tài nguyên JVM.",
      "Đối tượng kích hoạt theo nhu cầu vẫn bắt buộc phải cài đặt Remote interface chuẩn.",
      "Khi đối tượng được kích hoạt và nhiều client gọi cùng lúc vẫn cần xử lý đồng thời.",
      "Activation Framework quản lý vòng đời đối tượng RMI, không chuyển sang HTTP/2."
    ],
    "tip": "RMI Activation = \"gọi mới dậy\", tiết kiệm RAM thay vì nuôi sẵn hàng nghìn object."
  },
  "c-405": {
    "choices": [
      "MappedByteBuffer là DirectByteBuffer ánh xạ qua mmap nên nằm ngoài Java heap.",
      "Vì ánh xạ trực tiếp vùng nhớ OS ngoài heap nên đọc ghi tránh được bước copy qua heap.",
      "MappedByteBuffer không thread-safe, nhiều luồng ghi chung vẫn phải tự đồng bộ.",
      "Mọi ByteBuffer trong Java (kể cả MappedByteBuffer) mặc định BIG_ENDIAN và đổi qua order()."
    ],
    "tip": "MappedByteBuffer = Direct ngoài heap + BIG_ENDIAN mặc định (không thread-safe)."
  },
  "c-406": {
    "choices": [
      "epoll làm việc dựa trên file descriptor (như socket, pipe), không phải không hỗ trợ fd.",
      "File đĩa luôn coi là sẵn sàng, nhưng read() vẫn bị chặn khi dữ liệu chưa ở page cache.",
      "epoll làm việc với các fd I/O nói chung, không giới hạn ở giao thức IPv6.",
      "Mọi file thường sau khi mở bằng open() đều có file descriptor hợp lệ."
    ],
    "tip": "epoll sinh ra cho socket/pipe; file đĩa luôn báo sẵn nhưng read() vẫn block chờ đĩa."
  },
  "c-407": {
    "choices": [
      "Tornado không chạy trên Twisted reactor (chỉ Twisted có adapter chạy trên asyncio).",
      "Tornado là framework bất đồng bộ hướng sự kiện, không dùng thread-per-connection.",
      "Tự dùng select() riêng chỉ là kiến trúc cũ trước Tornado 5.0.",
      "Từ Tornado 5.0, IOLoop trở thành lớp bọc chạy trực tiếp trên event loop của asyncio."
    ],
    "tip": "Tornado 5.0+ hòa nhập hệ sinh thái Python: IOLoop bọc thẳng trên asyncio loop."
  },
  "c-408": {
    "choices": [
      "Client truyền stub của chính mình cho server để server gọi ngược lại gọi là Callback.",
      "Rebind là hành động đăng ký hoặc ghi đè tên remote object vào RMI Registry.",
      "Marshalling là quá trình đóng gói/tuần tự hóa tham số và giá trị trả về qua mạng.",
      "Activation là cơ chế kích hoạt khởi tạo lại remote object theo nhu cầu khi có lời gọi."
    ],
    "tip": "Server chủ động gọi ngược về client qua stub của client → gọi là Callback."
  },
  "c-409": {
    "choices": [
      "HikariCP chỉ log cảnh báo chứ không tự đóng kết nối đang chạy.",
      "Giới hạn thời gian truy vấn do Statement.setQueryTimeout đảm nhiệm.",
      "Đóng kết nối nhàn rỗi là chức năng của tham số idleTimeout.",
      "Giữ kết nối quá 60.000 ms không trả sẽ ghi log kèm stack trace chỗ mượn."
    ],
    "tip": "leakDetectionThreshold = chuông báo leak (log stack trace), không tự ngắt kết nối."
  },
  "c-410": {
    "choices": [
      "Cấp buffer lớn rồi chép cả payload vào gây tốn băng thông RAM và GC.",
      "Chép sang byte[] trên heap rồi serialize lại còn tốn copy và GC hơn.",
      "CompositeByteBuf tạo view logic ghép nhiều ByteBuf mà không chép byte.",
      "Gathering write (writev) gửi mảng buffer qua một syscall không cần ghép."
    ],
    "tip": "Tránh copy payload khi ghép header: dùng CompositeByteBuf hoặc gathering write."
  },
  "c-411": {
    "choices": [
      "Thay ngay node cũ sẽ mất node sống lâu ổn định, dễ bị spam bảng định tuyến.",
      "Kích thước k của bucket là cố định theo đặc tả, không tự mở rộng.",
      "Kademlia không loại ngẫu nhiên mà ưu tiên giữ node hoạt động lâu bền.",
      "Ping node lâu chưa gặp nhất; còn sống thì đẩy xuống cuối và bỏ node mới."
    ],
    "tip": "Kademlia trọng người cũ còn sống: bucket đầy thì ping node đầu, sống thì giữ lại."
  },
  "c-412": {
    "choices": [
      "O(√N) không phải độ phức tạp định tuyến của finger table trong Chord.",
      "O(1) đòi hỏi mỗi node phải lưu đủ cả N node trong bảng định tuyến.",
      "O(N) chỉ xảy ra khi đi tuần tự theo successor mà không dùng finger table.",
      "Finger table giúp mỗi hop giảm ít nhất nửa khoảng cách nên mất O(log N) bước."
    ],
    "tip": "Chord có finger table nhân đôi khoảng nhảy → tìm kiếm chỉ mất O(log N) hop."
  },
  "c-413": {
    "choices": [
      "WSDL là tài liệu mô tả hợp đồng dịch vụ, không dùng để báo lỗi runtime.",
      "UDDI là danh bạ đăng ký dịch vụ web, không nằm trong gói phản hồi SOAP.",
      "Phần tử SOAP Fault trong Body mang mã lỗi, mô tả và chi tiết lỗi chuẩn hóa.",
      "XML Schema chỉ định nghĩa kiểu dữ liệu XML, không phải thông điệp báo lỗi."
    ],
    "tip": "Gặp lỗi khi xử lý SOAP, server nhét SOAP Fault vào Body để trả về client."
  },
  "c-414": {
    "choices": [
      "ByteBuffer định vị bằng kiểu int 32-bit nên tối đa Integer.MAX_VALUE (~2 GB).",
      "4 KB là kích thước một trang nhớ OS, một buffer ánh xạ được nhiều trang.",
      "Dù OS 64-bit, API ByteBuffer vẫn giới hạn chỉ số bằng kiểu int 32-bit.",
      "Vùng nhớ mmap nằm ngoài JVM heap nên không phụ thuộc tham số -Xmx."
    ],
    "tip": "MappedByteBuffer kế thừa ByteBuffer dùng chỉ số int → kịch trần khoảng 2 GB."
  },
  "c-415": {
    "choices": [
      "Tự động thăm dò completion của NVMe là chế độ IOPOLL, không phải SQPOLL.",
      "Kernel tạo thread riêng poll Submission Queue nên app gửi I/O không cần syscall.",
      "SQPOLL để kernel poll SQ, không phải ứng dụng dùng epoll quét CQ.",
      "SQPOLL tối ưu gửi lệnh bất đồng bộ, không liên quan việc gộp nhiều file."
    ],
    "tip": "SQPOLL = kernel tự poll SQ (Submission Queue) giúp app nộp I/O không cần syscall."
  },
  "c-416": {
    "choices": [
      "Phản hồi đi qua LB kiểm tra nội dung là mô hình proxy thông thường, không phải DSR.",
      "Request chiều vào vẫn đi qua LB để điều phối, không kết nối thẳng backend.",
      "Giải mã TLS ở LB là proxy L7; DSR chỉ chuyển tiếp gói ở L4.",
      "LB L4 chỉ nhận chiều vào, backend cấu hình VIP để trả response thẳng về client."
    ],
    "tip": "DSR = Direct Server Return: vào qua LB L4, về thẳng client nhờ VIP trên backend."
  },
  "c-417": {
    "choices": [
      "Mặc định defaultMaxPerRoute = 2 nên 98 request phải xếp hàng chờ cùng route.",
      "Nếu tắt keep-alive thì kết nối đóng sau mỗi lượt, không khiến chỉ vài kết nối mở.",
      "DNS chậm làm trễ lúc tạo kết nối nhưng không giới hạn số kết nối mở đồng thời.",
      "Thiếu heap sẽ gây OutOfMemoryError hoặc GC pause, không ghim số kết nối ở mức 2."
    ],
    "tip": "Apache HttpClient mặc định chỉ 2 kết nối mỗi route (defaultMaxPerRoute = 2)."
  },
  "c-418": {
    "choices": [
      "Số socket TCP mở là metric kết nối, không đo mức độ trễ của vòng lặp sự kiện.",
      "Round-trip tới client đo độ trễ mạng, không đo độ nghẽn trên thread event loop.",
      "Dung lượng RAM là metric bộ nhớ, không phản ánh thời gian chờ thực thi callback.",
      "Đo khoảng trễ từ lúc callback/timer đến hạn cho đến khi event loop thực sự chạy nó."
    ],
    "tip": "Event loop lag = thời gian callback phải chờ vì event loop đang bận tác vụ nặng."
  },
  "c-419": {
    "choices": [
      "Tham số kernel net.ipv4.tcp_congestion_control lưu thuật toán mặc định (cubic, bbr...).",
      "net.core.default_qdisc chỉ xem bộ lập lịch hàng đợi gói mặc định (fq, fq_codel).",
      "ip link show chỉ hiển thị trạng thái và thông tin tầng L2 của card mạng.",
      "tc qdisc show chỉ xem cấu hình hàng đợi qdisc trên từng interface mạng."
    ],
    "tip": "Muốn xem thuật toán tắc nghẽn TCP Linux: hỏi sysctl net.ipv4.tcp_congestion_control."
  },
  "c-420": {
    "choices": [
      "idleTimeout chỉ đóng kết nối nhàn rỗi vượt quá minimumIdle; mặc định nó bằng max.",
      "Đơn vị của idleTimeout là mili-giây (60000 ms = 60 s), không phải giờ.",
      "HikariCP tự đóng kết nối idle vượt mức minimumIdle mà không cần DB restart.",
      "Kết nối bị leak do leakDetectionThreshold theo dõi, không phải idleTimeout."
    ],
    "tip": "Muốn idleTimeout thu nhỏ pool khi rảnh thì phải đặt minimumIdle < maximumPoolSize."
  },
  "c-421": {
    "choices": [
      "Port 25 dùng cho relay giữa server và thường bị ISP chặn chiều ra để chống spam.",
      "Port 465 bọc toàn bộ phiên SMTP trong TLS ngay từ khi bắt tay TCP (implicit TLS).",
      "Port 587 khởi đầu bằng plaintext rồi mới nâng cấp mã hóa qua lệnh STARTTLS.",
      "Port 587 là cổng chuẩn cho client nộp thư (submission) và thường yêu cầu AUTH."
    ],
    "tip": "25 server relay hay bị chặn; 465 implicit TLS ngay; 587 submission + AUTH + STARTTLS."
  },
  "c-422": {
    "choices": [
      "Lần đầu đọc đĩa (major page fault), lần sau trúng RAM page cache nên cực nhanh.",
      "JIT không thể làm nhanh gấp 7 lần khi nút thắt là tốc độ đọc đĩa của file 20 GB.",
      "mmap và OS không tự động nén file lại sau lần đọc đầu tiên.",
      "Đọc file bằng mmap chỉ nạp trang dữ liệu vào RAM, không ghi lại file xuống đĩa."
    ],
    "tip": "Chạy lần 1 chậm, lần 2 vút nhanh trên file lớn = page cache (tách cold/warm cache)."
  },
  "c-423": {
    "choices": [
      "4096 byte là kích thước trang nhớ chuẩn, kernel hỗ trợ hoàn toàn bình thường.",
      "Buffered I/O không bật O_DIRECT vẫn chạy bình thường với io_uring.",
      "user_data chỉ giúp app nhận diện request khi đọc CQE, không làm hỏng buffer.",
      "Biến buf trên stack bị hủy khi hàm return, kernel ghi I/O đè vào stack đã tái dụng."
    ],
    "tip": "I/O io_uring chỉ xong khi nhận CQE → buffer không được đặt trên stack ngắn hạn."
  },
  "c-424": {
    "choices": [
      "Vấn đề ở đánh thức nhầm luồng trong cùng wait set, không phải thiếu volatile.",
      "notify() dễ đánh thức nhầm luồng cùng loại gây mất tín hiệu; dùng notifyAll() hoặc 2 Condition.",
      "Tăng dung lượng hàng đợi chỉ trì hoãn chứ không hết lỗi đánh thức nhầm luồng.",
      "JVM không giới hạn số thread chờ kiểu đó để gây treo toàn bộ hệ thống."
    ],
    "tip": "Một monitor chung + notify() dễ đánh thức nhầm phe → tách 2 Condition hoặc notifyAll()."
  },
  "c-425": {
    "choices": [
      "Direct memory nằm ngoài JVM heap nên tăng -Xmx không mở rộng vùng nhớ này.",
      "Giảm nửa số kết nối chỉ kéo dài thời gian chạy chứ không sửa lỗi rò rỉ ByteBuf.",
      "Chuyển sang java.io làm mất lợi thế non-blocking của Netty và né tránh sửa lỗi leak.",
      "Quên gọi release() làm rò rỉ off-heap; cần bật leak detection và kiểm tra nhánh lỗi."
    ],
    "tip": "Netty báo lỗi Direct buffer memory trong khi heap rảnh = quên release() ByteBuf."
  },
  "c-426": {
    "choices": [
      "Hàng đợi tự mở rộng vô hạn nên put() không chặn; take() luôn lấy phần tử ưu tiên nhất.",
      "Giới hạn dung lượng cố định và put() bị chặn khi đầy là đặc điểm của ArrayBlockingQueue.",
      "Binary heap không đảm bảo thứ tự FIFO cho các phần tử có cùng mức ưu tiên.",
      "PriorityBlockingQueue an toàn đa luồng (thread-safe), khác với PriorityQueue thường."
    ],
    "tip": "PriorityBlockingQueue = vô hạn (put không block), lấy theo ưu tiên (không FIFO)."
  },
  "c-427": {
    "choices": [
      "Tránh CPU sao chép dữ liệu qua lại giữa kernel space và user space (vd sendfile).",
      "Dữ liệu vẫn cần nằm trong bộ nhớ (page cache/RAM) trước khi DMA đẩy ra card mạng.",
      "\"Zero\" là không sao chép thừa qua user space, không phải nén kích thước file về 0.",
      "Zero-copy tối ưu copy nội bộ máy gửi, không liên quan việc bỏ ACK của TCP."
    ],
    "tip": "Zero-copy = 0 lần CPU copy thừa vào user space, dữ liệu đi thẳng trong kernel ra NIC."
  },
  "c-428": {
    "choices": [
      "Gửi CONNECTION_CLOSE cho mọi Initial sẽ chặn nhầm cả người dùng hợp lệ.",
      "Trả gói Retry kèm token để client thật gửi lại Initial xác thực IP; tốn thêm 1 RTT.",
      "QUIC tự xử lý chống giả mạo bằng gói Retry, không đẩy client về TCP.",
      "Tăng ngưỡng khuếch đại lên 10 lần càng tiếp tay cho kẻ tấn công DDoS khuếch đại."
    ],
    "tip": "QUIC chống giả IP bằng gói Retry kèm token xác thực địa chỉ, đổi lại tốn thêm 1 RTT."
  },
  "c-429": {
    "choices": [
      "Nuốt CancelledError sẽ phá vỡ cơ chế hủy task của asyncio và gây kẹt tài nguyên.",
      "Khối async with asyncio.timeout(5) sẽ tự hủy tác vụ bên trong nếu chạy quá 5 giây.",
      "asyncio là đa nhiệm hợp tác, task.cancel() chỉ có hiệu lực tại điểm await kế tiếp.",
      "Từ Python 3.8, CancelledError kế thừa BaseException để except Exception không nuốt nhầm."
    ],
    "tip": "Python 3.8+ cho CancelledError kế thừa BaseException; timeout hủy tại điểm await."
  },
  "c-430": {
    "choices": [
      "HTTP GET đơn lẻ không kiểm tra được vòng lặp tick và trạng thái kết nối liên tục.",
      "Ping chỉ đo RTT mạng tầng ICMP, không tạo tải xử lý vật lý/state trên server.",
      "Một client thật không đủ tạo tải đồng thời để lộ nghẽn cổ chai hoặc tụt tick.",
      "Dùng nhiều bot giả lập hành vi người chơi, đo p99 thời gian tick, băng thông và độ trễ."
    ],
    "tip": "Load test game thật phải thả bầy bot gửi input liên tục rồi soi p99 thời gian tick."
  },
  "c-431": {
    "choices": [
      "Nén header tốt hơn không phải lý do chính giúp tránh nghẽn khi mạng bị mất gói 2%.",
      "HTTP/3 chạy trên một kết nối QUIC/UDP duy nhất chứ không mở nhiều kết nối TCP.",
      "Mọi giao thức qua IP/UDP đều có thể mất gói như nhau, HTTP/3 không miễn nhiễm loss.",
      "TCP làm 1 gói mất chặn mọi stream HTTP/2; QUIC chỉ dừng đúng stream mất gói đó."
    ],
    "tip": "Mất 1 gói: HTTP/2 đứng cả đám vì TCP HoL blocking, HTTP/3 chỉ khựng đúng stream đó."
  },
  "c-432": {
    "choices": [
      "Lần lượt chia đều request tới từng backend theo vòng tròn, hết danh sách quay lại đầu.",
      "Chọn backend ít kết nối nhất là thuật toán Least Connections.",
      "Chọn backend độ trễ thấp nhất là Least Response Time / Latency-based.",
      "Chọn backend theo hash IP client là thuật toán IP Hash."
    ],
    "tip": "Round-robin = xoay vòng chia bài lần lượt 1 → 2 → 3 rồi quay lại 1."
  },
  "c-433": {
    "choices": [
      "Gửi hết tốc lực rồi bỏ phần dư là load shedding thụ động, không có điều tiết.",
      "Gửi NACK cho gói mất là cơ chế khôi phục lỗi ARQ, không phải flow control.",
      "Thỏa thuận tốc độ cố định không thích ứng được khi năng lực bên nhận thay đổi.",
      "Bên nhận cấp hạn mức credit còn trống; bên gửi chỉ phát tối đa trong số credit đó."
    ],
    "tip": "Credit-based = bên nhận phát phiếu credit, bên gửi có bao nhiêu phiếu gửi bấy nhiêu."
  },
  "c-434": {
    "choices": [
      "Gửi trạng thái mọi unit mỗi tick là state sync, quá tốn băng thông cho game nghìn quân.",
      "Tự mô phỏng không đồng bộ sẽ làm các máy chạy lệch kịch bản ngay lập tức.",
      "Gửi ảnh chụp màn hình qua mạng không khả thi về cả băng thông lẫn độ trễ.",
      "Chỉ gửi lệnh input theo tick; mọi máy chạy logic tất định y hệt nên state khớp nhau."
    ],
    "tip": "RTS nghìn unit dùng lockstep: chỉ truyền lệnh bấm phím, engine tất định tự tính ra y hệt."
  },
  "c-435": {
    "choices": [
      "Gathering write (writev) đọc nối tiếp mảng buffer [header, body] trong một syscall.",
      "Cấp buffer 1 MB mới rồi copy cả hai vào gây tốn RAM và chu kỳ CPU sao chép thừa.",
      "Tách hai kết nối TCP phá vỡ thứ tự bản tin và tốn thêm chi phí bắt tay/quản lý.",
      "Đổi body nhị phân sang String rồi nối chuỗi làm sai dữ liệu và tốn bộ nhớ cực lớn."
    ],
    "tip": "Gom nhiều buffer rời để gửi một phát không copy → dùng gathering write (writev)."
  },
  "c-436": {
    "choices": [
      "Gửi lại cả gói gốc quá lớn dễ gây phân mảnh lặp lại hoặc khuếch đại lưu lượng.",
      "Chỉ giữ IP nguồn/đích không đủ biết port nào (socket nào) bị lỗi ở tầng giao vận.",
      "Chứa IP header gốc + 8 byte đầu payload gốc (đủ cặp port TCP/UDP để khớp socket).",
      "Checksum đơn lẻ không giúp host nguồn định danh được kết nối hay tiến trình gây lỗi."
    ],
    "tip": "Báo lỗi ICMP kẹp theo IP header gốc + 8 byte đầu payload (đủ thấy cặp port TCP/UDP)."
  },
  "c-437": {
    "choices": [
      "Consumer bị giới hạn bởi CPU/IO nên không thể tự tăng tốc theo producer.",
      "Hàng đợi phình vô hạn khiến độ trễ chờ tăng vọt và RAM cạn kiệt gây OutOfMemoryError.",
      "Hàng đợi không giới hạn không bao giờ đầy để tạo backpressure chặn producer.",
      "Hàng đợi thông thường lưu nguyên dữ liệu, không tự động nén để giảm bộ nhớ."
    ],
    "tip": "Producer nhanh hơn consumer + queue vô hạn = độ trễ leo thang rồi nổ OutOfMemoryError."
  },
  "c-438": {
    "choices": [
      "Chọn thuật toán tắc nghẽn cho socket dùng setsockopt hoặc sysctl, không dùng netem.",
      "Mô-đun netem chèn độ trễ, jitter, mất gói hoặc đảo thứ tự lên card mạng Linux.",
      "Đo băng thông thực tế giữa client và server dùng công cụ như iperf3.",
      "Xem thông số cwnd từng kết nối TCP dùng lệnh ss -ti, không phải tc netem."
    ],
    "tip": "tc qdisc netem = Network Emulator: bơm delay, jitter, packet loss để test mạng yếu."
  },
  "c-439": {
    "choices": [
      "@WebService đánh dấu lớp hoặc interface là một điểm cuối dịch vụ SOAP.",
      "@RequestMapping là annotation của Spring Web MVC cho REST/HTTP, không thuộc JAX-WS.",
      "@WebMethod chỉ định phương thức Java được phơi bày thành operation trong WSDL.",
      "@WebParam định nghĩa tên, namespace hoặc chiều truyền cho tham số của SOAP method."
    ],
    "tip": "JAX-WS toàn họ @Web...: @WebService, @WebMethod, @WebParam; @RequestMapping của Spring."
  },
  "c-440": {
    "choices": [
      "RMI thuần Java nên rất khớp hệ thống đồng nhất JVM cần gọi phương thức đối tượng chặt chẽ.",
      "Ba công nghệ khác hẳn mô hình đồng bộ/bất đồng bộ và đa ngôn ngữ nên không thay thế bừa.",
      "Message queue tách rời thời gian (temporal decoupling), hợp xử lý bất đồng bộ và đệm tải.",
      "gRPC dùng HTTP/2 và Protobuf nên hiệu năng cao, đa ngôn ngữ cho microservices."
    ],
    "tip": "Thuần Java gọi object → RMI; đa ngôn ngữ nhanh → gRPC; bất đồng bộ chịu tải → Queue."
  },
  "c-441": {
    "choices": [
      "Windows hỗ trợ socket TCP bình thường, lỗi do loop mặc định chưa cài add_reader.",
      "Thiếu quyền Admin sẽ ném PermissionError, không phải lỗi NotImplementedError.",
      "uvloop chỉ chạy trên họ Unix (Linux/macOS), không hỗ trợ hệ điều hành Windows.",
      "Python 3.8+ trên Windows dùng ProactorEventLoop thiếu add_reader; đổi SelectorEventLoop."
    ],
    "tip": "Windows Python 3.8+ mặc định ProactorEventLoop thiếu add_reader → đổi SelectorEventLoop."
  },
  "c-442": {
    "choices": [
      "io_uring là cơ chế gửi nhận I/O bất đồng bộ, không tự nén dữ liệu khi đọc đĩa.",
      "Mặc định io_uring vẫn đi qua page cache trừ khi ứng dụng chủ động mở file với O_DIRECT.",
      "Cả pread() và io_uring đều dùng DMA khi truyền dữ liệu từ ổ đĩa vào RAM.",
      "io_uring giữ nhiều request in-flight đồng thời, tận dụng hàng đợi song song của NVMe."
    ],
    "tip": "pread() đơn luồng gửi từng phát (QD=1); io_uring chất đầy hàng đợi khai thác NVMe."
  },
  "c-443": {
    "choices": [
      "offer(e) thuộc nhóm trả giá trị đặc biệt: trả false ngay khi queue đầy chứ không chặn.",
      "add(e) thuộc nhóm ném ngoại lệ: quăng IllegalStateException khi đầy, không chặn thread.",
      "remove() thuộc nhóm ném ngoại lệ: quăng NoSuchElementException khi rỗng, không chặn.",
      "put(e) thuộc nhóm chặn (blocks): đứng đợi cho tới khi hàng đợi có chỗ trống mới chèn."
    ],
    "tip": "BlockingQueue: add/remove ném lỗi; offer/poll trả false/null; chỉ put/take mới đứng chờ."
  },
  "c-444": {
    "choices": [
      "Hệ thống doanh nghiệp cần bảo mật/toàn vẹn cấp thông điệp chuẩn WS-Security.",
      "App di động cần nhẹ và nhanh nên chọn REST/JSON hoặc gRPC/Protobuf thay vì XML cồng kềnh.",
      "Bài toán giao dịch phân tán phức tạp cần chuẩn WS-* và hợp đồng WSDL chặt chẽ.",
      "Tích hợp với đối tác ngân hàng, bảo hiểm đã có sẵn hạ tầng SOAP/WSDL ổn định lâu năm."
    ],
    "tip": "Cần chuẩn WS-Security, giao dịch phân tán chặt hoặc nối hệ thống cũ → giữ SOAP."
  },
  "c-445": {
    "choices": [
      "memfd_create cấp file ẩn danh trực tiếp trong RAM, hoàn toàn không tạo file trên ổ đĩa.",
      "memfd_create tạo file ảo trong RAM và trả về fd để các tiến trình mmap dùng chung.",
      "Nhờ truyền fd qua SCM_RIGHTS của Unix socket, bên nhận không cần bất kỳ pathname nào.",
      "File sealing (F_SEAL_WRITE, F_SEAL_SHRINK) khóa nội dung/kích thước để bên nhận tin cậy."
    ],
    "tip": "memfd_create (RAM fd) + SCM_RIGHTS (gửi fd) + F_SEAL_* (khóa không cho sửa) = IPC an toàn."
  },
  "c-446": {
    "choices": [
      "Tăng gấp đôi cwnd là pha Slow Start, làm phình hàng đợi chứ không đo được RTT tối thiểu.",
      "Khoảng 10 s một lần, giảm cwnd về ~4 gói trong ít nhất 200 ms để xả queue và đo RTprop.",
      "BBR đo RTT từ các gói ACK của luồng TCP hiện có, không gửi gói ICMP Echo riêng.",
      "BBR liên tục cập nhật RTT trong suốt phiên kết nối chứ không chỉ đo ở gói SYN đầu."
    ],
    "tip": "ProbeRTT của BBR: cứ ~10 s tụt xuống ~4 gói trong 200 ms để vét sạch queue đo RTT thật."
  },
  "c-447": {
    "choices": [
      "Phản ánh số luồng ứng dụng đang phải xếp hàng đợi để mượn kết nối từ pool.",
      "Số kết nối đang chạy SQL được đo bằng metric active connections.",
      "Số kết nối rảnh sẵn sàng cho mượn được đo bằng metric idle connections.",
      "Đây là hàng đợi chờ lấy connection ở phía app pool, không phải hàng đợi trên DB server."
    ],
    "tip": "Pending threads tăng cao = pool đang thiếu kết nối hoặc bị leak làm thread xếp hàng."
  },
  "c-448": {
    "choices": [
      "Dùng mẫu từ gói gửi lại không phân biệt được ACK ứng với lần gửi đầu hay lần gửi sau.",
      "Bỏ qua mẫu RTT của gói đã retransmit để tránh nhập nhằng giữa các lần gửi.",
      "Duplicate ACK báo mất gói chứ không dùng làm mẫu đo RTT chuẩn theo Karn.",
      "RTO phải cập nhật động từ SRTT/RTTVAR (và nhân đôi khi timeout), không giữ cố định."
    ],
    "tip": "Thuật toán Karn: gói nào đã retransmit thì miễn đo RTT kẻo nhầm ACK cũ với ACK mới."
  },
  "c-449": {
    "choices": [
      "Trao đổi hash/checksum trạng thái định kỳ giúp phát hiện ngay tick bắt đầu lệch.",
      "Desync do phép tính không tất định; tăng tick rate không làm logic thành tất định.",
      "Lưu log chuỗi lệnh input theo tick để replay tái hiện lại đúng bước phát sinh sai lệch.",
      "Băm riêng từng hệ thống con (vật lý, AI...) giúp khoanh vùng nhanh module gây lệch."
    ],
    "tip": "Chống desync lockstep: đối chiếu hash định kỳ, log input để replay, băm tách module."
  },
  "c-450": {
    "choices": [
      "Tăng vnode luôn đi kèm đánh đổi về kích thước metadata và độ phức tạp đồng bộ.",
      "Tìm kiếm trên vòng hash dùng tìm kiếm nhị phân O(log V), không chậm đi O(N) lần.",
      "Tải chia đều hơn nhưng bảng metadata phình to, nhiều dải nhỏ làm repair/streaming phức tạp.",
      "Số lượng vnode điều phối phân bố token, độc lập với hệ số nhân bản dữ liệu."
    ],
    "tip": "Quá nhiều vnode (1024) chia đều hơn nhưng phình metadata và nát nhỏ dải khi repair."
  },
  "c-451": {
    "choices": [
      "IGMP snooping là cơ chế tối ưu chuyển tiếp ở L2, không chuyển đổi sang giao thức PIM L3.",
      "IGMP snooping không chặn multicast mà giúp chuyển đúng tới những port có đăng ký nhận.",
      "Địa chỉ multicast do ứng dụng/nhóm quy định hoặc cấp riêng, không do DHCP hay switch gán.",
      "Switch nghe lén gói IGMP để chỉ đẩy multicast tới port có thành viên thay vì flood."
    ],
    "tip": "IGMP snooping: switch nghe lén bản tin IGMP để phát multicast đúng cổng cần, khỏi flood."
  },
  "c-452": {
    "choices": [
      "WS-ReliableMessaging dùng để đảm bảo truyền thông điệp tin cậy giữa các điểm.",
      "SOAP with Attachments (SwA) dùng MIME multipart/related đính file nhị phân ngoài SOAP XML.",
      "WS-Addressing bổ sung header định tuyến cho thông điệp SOAP độc lập tầng giao vận.",
      "XML Digital Signature dùng để ký số xác thực tính toàn vẹn của tài liệu XML."
    ],
    "tip": "Tiền nhiệm của MTOM đính nhị phân kiểu MIME multipart là SOAP with Attachments (SwA)."
  },
  "c-453": {
    "choices": [
      "Bước thời gian cố định giúp vật lý/logic ổn định, tất định, dễ replay và không phụ thuộc FPS.",
      "Fixed timestep không luôn nhẹ CPU hơn; khi giật lag nó phải chạy bù nhiều bước liên tiếp.",
      "Variable timestep là cách viết vòng lặp thông thường, chạy tốt trên mọi hệ điều hành.",
      "Mọi game server đều phải đọc và xử lý input người chơi ở mỗi chu kỳ cập nhật."
    ],
    "tip": "Fixed timestep = bước thời gian cố định → vật lý mượt, không xuyên tường, dễ đồng bộ."
  },
  "c-454": {
    "choices": [
      "Giữ cùng thuật toán congestion control (cùng CUBIC hoặc BBR) để cô lập biến giao thức.",
      "So với HTTP/1.1 không mã hóa sẽ lệch hoàn toàn vì thiếu cả TLS lẫn ghép kênh stream.",
      "Stack tương đương về tính năng với HTTP/3 (QUIC) là HTTP/2 chạy trên TCP + TLS 1.3.",
      "Chạy lặp nhiều lần và đo phân vị (median, p95) phản ánh ổn định hơn một lần đo đơn lẻ."
    ],
    "tip": "Benchmark công bằng QUIC vs TCP: cùng CC (CUBIC/BBR), ngang TLS 1.3 + H2, đo p50/p95."
  },
  "c-455": {
    "choices": [
      "Header của chính gói ICMP Time Exceeded đặt trường unused bằng 0, không chứa ID/Seq probe.",
      "IP nguồn chỉ cho biết router nào gửi lỗi về, không biết ứng với gói probe thứ mấy.",
      "Trích IP header + 8 byte payload gốc nhúng trong phần data để đọc lại ID và Sequence.",
      "Gói mạng dễ mất hoặc đảo thứ tự nên không thể chỉ đoán khớp theo thứ tự phản hồi."
    ],
    "tip": "Khớp probe traceroute bằng cách moi 8 byte gốc trong Time Exceeded để đọc ID/Seq."
  },
  "c-456": {
    "choices": [
      "64 là TTL mặc định thường thấy ở gói unicast, không phải mặc định của multicast socket.",
      "255 là mức TTL tối đa; mặc định không cho phát rộng khắp mạng để tránh bão multicast.",
      "Mặc định là 1 nên gói chạm router đầu tiên bị giảm về 0 và rớt, chỉ đi trong subnet.",
      "TTL = 0 chỉ giữ gói nội bộ trên chính máy gửi (loopback), không phải giá trị mặc định."
    ],
    "tip": "IP_MULTICAST_TTL mặc định = 1 → đụng router đầu là hết xăng, gói chỉ quẩn quanh LAN."
  },
  "c-457": {
    "choices": [
      "Tăng heap JVM lên 16 GB chỉ ném tiền vào RAM và tăng áp lực GC mà không bỏ lãng phí.",
      "Chỉ mượn buffer từ pool khi socket thực sự có dữ liệu đến rồi trả lại ngay sau khi đọc.",
      "AdaptiveRecvByteBufAllocator bắt đầu nhỏ và tự co giãn kích thước theo lượng đọc thực tế.",
      "Mỗi event loop thread dùng chung một read buffer (hoặc io_uring provided buffers) rất gọn."
    ],
    "tip": "Chống ngốn RAM 100k kết nối idle: mượn khi đọc, tự co giãn hoặc dùng chung theo thread."
  },
  "c-458": {
    "choices": [
      "java.rmi.ConnectException báo lỗi không mở được kết nối TCP tới RMI Registry/server.",
      "NotBoundException xảy ra khi đã kết nối tới Registry nhưng không tìm thấy tên đã đăng ký.",
      "ClassCastException là lỗi ép kiểu sai khi stub trả về không khớp interface mong đợi.",
      "NullPointerException là lỗi lập trình truy cập tham chiếu null, không phải lỗi mạng RMI."
    ],
    "tip": "Server RMI chưa bật hoặc bị chặn cổng → client văng java.rmi.ConnectException ngay."
  },
  "c-459": {
    "choices": [
      "uvloop là event loop cấp thấp thay thế cho asyncio, không phải web framework như Tornado.",
      "Event loop thay thế cho asyncio, viết bằng Cython bọc libuv nên đạt thông lượng rất cao.",
      "uvloop tăng tốc vòng lặp I/O cho asyncio, không phải thư viện mã hóa dữ liệu.",
      "uvloop sinh ra cho chuẩn asyncio trên CPython, không phải bản port của Twisted lên PyPy."
    ],
    "tip": "uvloop = event loop siêu tốc cho Python asyncio, bọc quanh libuv (động cơ của Node.js)."
  },
  "c-460": {
    "choices": [
      "MAC nằm ở tầng 2 (Ethernet) do NIC/kernel xử lý, ứng dụng trên UDP không cần.",
      "Seq number giúp đánh số, phát hiện mất gói, xếp lại thứ tự và khớp ACK.",
      "TTL thuộc header tầng 3 (IP) để router đếm hop, tầng ứng dụng không dùng.",
      "Trường loại gói giúp phân biệt dữ liệu, xác nhận ACK và tín hiệu đóng phiên FIN."
    ],
    "tip": "Reliable UDP tự lo Seq + Type (DATA/ACK/FIN), còn MAC/TTL đã có tầng dưới."
  },
  "c-461": {
    "choices": [
      "Join theo (source, group) là chế độ SSM chỉ nhận mỗi nguồn đó, ngược yêu cầu.",
      "TTL = 0 chỉ giới hạn gói gửi đi từ host cục bộ chứ không chặn nguồn gửi đến.",
      "IP_MULTICAST_LOOP chỉ bật/tắt việc loopback gói multicast do chính host mình gửi.",
      "IGMPv3 cho phép join any-source rồi EXCLUDE bằng block(IP) để lọc ngay ở kernel."
    ],
    "tip": "Nhận tất trừ X = IGMPv3 chế độ EXCLUDE: join nhóm trước rồi gọi block(X)."
  },
  "c-462": {
    "choices": [
      "Cần đảm bảo client đối tác hỗ trợ MTOM/XOP để đọc được phần đính kèm MIME.",
      "Payload rất nhỏ và hiếm gửi thì overhead MIME của MTOM nặng hơn Base64.",
      "Phải cân đối CPU đóng gói MIME/XOP với chi phí băng thông phình 33% của Base64.",
      "File nhị phân càng lớn và gửi càng nhiều thì lợi ích tối ưu của MTOM càng rõ."
    ],
    "tip": "Dùng MTOM phải xét 3 điểm: client hỗ trợ, cân đối CPU/băng thông, cỡ & tần suất."
  },
  "c-463": {
    "choices": [
      "Thuật toán dựa vào số kết nối thời gian thực chứ không dựa vào ID tĩnh.",
      "Least connections luôn chọn server có ít active connections nhất để tránh dồn tải.",
      "Thứ tự thêm vào pool không phản ánh mức độ bận hiện tại của backend.",
      "Least connections thuần không xét cấu hình CPU (việc đó của bản Weighted)."
    ],
    "tip": "Least connections = đúng nghĩa đen: ít kết nối đang mở nhất thì chọn."
  },
  "c-464": {
    "choices": [
      "Queue dài dần và buffer đầy lên là dấu hiệu trực tiếp consumer xử lý không kịp.",
      "Số dòng code là thông số tĩnh, không phản ánh lưu lượng hay ùn ứ runtime.",
      "Phiên bản JVM là thông tin môi trường tĩnh, không đo được tình trạng tắc nghẽn.",
      "Consumer lag tăng và độ trễ đầu-cuối vọt lên chứng tỏ luồng dữ liệu đang bị ứ."
    ],
    "tip": "Bắt bài backpressure cứ soi 2 thứ động: buffer/queue đầy và lag/latency tăng."
  },
  "c-465": {
    "choices": [
      "State machine bắt buộc phải định nghĩa tập hữu hạn các trạng thái (States).",
      "Port mạng là chi tiết hạ tầng server, không thuộc khái niệm cốt lõi của FSM.",
      "FSM có thể giữ trạng thái trong RAM, không hề bắt buộc phải lưu vào database.",
      "FSM cần sự kiện kích hoạt và quy tắc chuyển đổi từ trạng thái này sang khác."
    ],
    "tip": "Cốt lõi State Machine chỉ gồm 2 thứ: Trạng thái (State) và Sự kiện chuyển tiếp."
  },
  "c-466": {
    "choices": [
      "lookup() chỉ tra cứu danh bạ Registry chứ không tự khởi tạo object trên server.",
      "Nếu tên đã đăng ký, Registry trả về stub đại diện để client gọi hàm từ xa.",
      "Kết nối được Registry nhưng không thấy tên thì ném NotBoundException.",
      "Lỗi mạng hoặc không liên lạc được tới RMI Registry sẽ ném RemoteException."
    ],
    "tip": "lookup() trên RMI chỉ đọc: có thì trả stub, thiếu tên NotBound, rớt mạng Remote."
  },
  "c-467": {
    "choices": [
      "Echo Reply là dấu hiệu của ping hoặc traceroute -I/tracert, không phải UDP probe.",
      "Time Exceeded Code 1 báo hết thời gian ghép mảnh IP, không phải báo đã tới đích.",
      "Đích nhận gói UDP vào cổng lạ không mở nên trả ICMP Port Unreachable (Type 3/3).",
      "UDP probe dùng gói UDP nên không thể sinh phản hồi bắt tay TCP SYN-ACK."
    ],
    "tip": "Traceroute Linux gửi UDP cổng cao → tới đích bị đóng cổng → ICMP Port Unreachable."
  },
  "c-468": {
    "choices": [
      "Watermark là ngưỡng dung lượng buffer, không gắn nhãn ưu tiên cho message.",
      "Hai ngưỡng tạo độ trễ (hysteresis) giúp trạng thái đọc/dừng không nhấp nháy.",
      "Watermark đo tổng lượng byte đang chờ trong buffer, không giới hạn cỡ 1 message.",
      "Watermark chỉ kiểm soát bộ đệm cục bộ, không dùng để đo RTT giữa các node."
    ],
    "tip": "High thì phanh, tụt dưới Low mới chạy tiếp → chống bật/tắt giật cục."
  },
  "c-469": {
    "choices": [
      "Tăng timeout khiến client treo lâu hơn và giữ tài nguyên vô ích khi nghẽn.",
      "Worker kiểm tra deadline và hủy sớm request quá hạn để nhường CPU cho việc còn kịp.",
      "Đảo thứ tự ngẫu nhiên không loại bỏ được các request đã quá timeout của client.",
      "Tăng hàng đợi làm request chờ lâu hơn, tăng tỉ lệ quá hạn và tốn thêm RAM."
    ],
    "tip": "Gắn deadline để worker bỏ qua việc đã quá hạn (load shedding), đừng chờ vô ích."
  },
  "c-470": {
    "choices": [
      "ACK kiểu next expected nghĩa là đang chờ gói N, chứ chưa hề nhận được gói N.",
      "Cumulative ACK = N xác nhận đã nhận trọn mọi gói trước N và mong đợi gói N.",
      "ACK xác nhận dữ liệu đã nhận thành công, không phải lệnh gửi lại từ gói 0.",
      "Số slot trống trong bộ đệm là rwnd (receive window), không phải giá trị ACK."
    ],
    "tip": "Cumulative ACK = N kiểu TCP đọc là: đã nhận đủ < N, hãy gửi tiếp gói N."
  },
  "c-471": {
    "choices": [
      "TCP dùng chung 1 rwnd nên 1 stream chậm làm đầy cửa sổ chung; cần flow control riêng.",
      "TCP có flow control qua rwnd nhưng ở mức toàn kết nối, không tách từng stream.",
      "TTL là số hop định tuyến IP, hoàn toàn không liên quan tới tốc độ consumer.",
      "Kernel chỉ thấy một luồng byte TCP chung, không hề biết stream ID tầng ứng dụng."
    ],
    "tip": "TCP chỉ có 1 cửa sổ chung → ghép nhiều luồng phải thêm flow control từng stream."
  },
  "c-472": {
    "choices": [
      "Để bằng 0 khiến pool đóng hết kết nối nhàn rỗi, gặp tải đột biến sẽ khựng.",
      "Số kết nối nhàn rỗi tối thiểu không thể lớn hơn tổng giới hạn tối đa của pool.",
      "Co giãn liên tục làm tốn chi phí bắt tay TCP/TLS/DB và gây trễ khi traffic tăng.",
      "Pool kích thước cố định giúp có sẵn kết nối ngay lập tức khi lưu lượng tăng vọt."
    ],
    "tip": "HikariCP thích pool cố định: đừng chỉnh minimumIdle để mặc định = maximumPoolSize."
  },
  "c-473": {
    "choices": [
      "Bounded queue và trả 503 giúp bảo vệ RAM, fail fast và tránh sập server khi quá tải.",
      "newCachedThreadPool tạo thread không giới hạn, dễ gây OOM khi gặp burst lớn.",
      "Timeout giúp thu hồi socket treo im lặng, tránh cạn kiệt kết nối và Slowloris.",
      "Giám sát thread, hàng đợi và độ trễ giúp tinh chỉnh cỡ pool sát tải thực tế."
    ],
    "tip": "Lên production nhớ: bounded queue + trả 503, đặt timeout, theo dõi metric; né CachedPool."
  },
  "c-474": {
    "choices": [
      "UDP chỉ truyền best-effort, không tự đảm bảo thứ tự hay truyền lại gói mất.",
      "TCP vẫn gửi được gói nhỏ (nhất là khi tắt thuật toán Nagle bằng TCP_NODELAY).",
      "UDP thuần gửi dữ liệu thô không mã hóa; muốn mã hóa phải dùng thêm DTLS.",
      "TCP bắt chờ gửi lại vị trí cũ đã lỗi thời, chặn đứng các gói mới (HoL blocking)."
    ],
    "tip": "Game cần vị trí mới nhất ngay lập tức; TCP kẹt chờ gói cũ (HoL) gây giật lag."
  },
  "c-475": {
    "choices": [
      "Client đã bỏ đi sau 2s nhưng thread vẫn kẹt chờ 30s, gây ùn tắc dây chuyền.",
      "Tăng lên 60s làm giữ thread kẹt càng lâu hơn khi DB nghẽn, hệ thống dễ treo.",
      "Chờ vô hạn khiến mọi thread đứng cứng khi pool cạn, sập toàn bộ web server.",
      "Đặt connectionTimeout nhỏ hơn SLA để fail fast, giải phóng thread sớm tránh domino."
    ],
    "tip": "Connection timeout phải nhỏ hơn SLA để fail fast, tránh kẹt thread kéo sập dây chuyền."
  },
  "c-476": {
    "choices": [
      "Token OAuth 2.0 thay mật khẩu tĩnh, giới hạn quyền/thời hạn, thu hồi dễ và hỗ trợ MFA.",
      "Bearer token gửi qua mạng vẫn bắt buộc có TLS, nếu không sẽ bị nghe lén cướp token.",
      "Token vẫn cấp cho một tài khoản cụ thể sau khi xác thực, không phải ẩn danh.",
      "Đây là cơ chế xác thực bảo mật SASL, không làm tăng tốc độ truyền tải thư."
    ],
    "tip": "XOAUTH2/OAUTHBEARER = dùng OAuth2 access token thay password (có hạn, thu hồi, MFA)."
  },
  "c-477": {
    "choices": [
      "Nó trả kết quả theo thứ tự hoàn thành thực tế, không ép theo thứ tự submit.",
      "ExecutorCompletionService không có cơ chế tự động thử lại khi task ném lỗi.",
      "Giới hạn đồng thời là việc của Executor/ThreadPool hoặc Semaphore bên ngoài.",
      "Task nào xong trước được đẩy vào queue trước để take() xử lý ngay, tránh bị kẹt."
    ],
    "tip": "ExecutorCompletionService: xong trước lấy trước, không phải chờ ông đầu tiên chậm."
  },
  "c-478": {
    "choices": [
      "Khoảng cách XOR là đặc trưng của giao thức Kademlia, không phải vòng Chord.",
      "Chord ánh xạ key k vào successor(k), node đầu tiên có ID ≥ k theo chiều kim đồng hồ.",
      "Node ID nhỏ nhất chỉ nhận key khi vượt quá ID lớn nhất (vòng lại đầu vòng).",
      "Vị trí lưu phải cố định theo hàm băm trên vòng để mọi node đều tra cứu được."
    ],
    "tip": "Chord là vòng tròn kim đồng hồ: key k giao cho successor(k) đầu tiên ≥ k."
  },
  "c-479": {
    "choices": [
      "@WebService gắn ở mức class/interface để đánh dấu cả dịch vụ, không cho 1 hàm.",
      "@XmlMimeType thuộc JAXB dùng khai báo kiểu MIME nhị phân (MTOM), không tạo operation.",
      "@Endpoint dùng trong Spring WS ở mức lớp, không phải annotation JAX-WS cho hàm.",
      "@WebMethod gắn trực tiếp lên phương thức trong JAX-WS để phơi bày thành operation."
    ],
    "tip": "Class dùng @WebService, từng hàm gọi từ xa (operation) gắn @WebMethod."
  },
  "c-480": {
    "choices": [
      "BBRv1 bỏ qua tín hiệu mất gói, không giảm tốc như Reno nên rất hung hãn với TCP cũ.",
      "Mỗi ~10s BBRv1 hạ inflight xuống 4 gói để đo RTprop, làm thông lượng tụt định kỳ.",
      "BBRv2/v3 thêm loss và ECN để nhường băng thông công bằng hơn và tránh rớt gói.",
      "Mức trần 2 × BDP khiến các luồng BBRv1 giữ gói dư trên mạng tạo thành hàng đợi đứng."
    ],
    "tip": "BBRv1 phớt lờ mất gói, sụt ProbeRTT & giữ queue 2×BDP → BBRv2/v3 thêm loss + ECN."
  },
  "c-481": {
    "choices": [
      "MTOM chỉ tối ưu truyền tải nhị phân, không phải cơ chế mã hóa hay tăng bảo mật.",
      "Thông điệp MTOM vẫn là SOAP chuẩn có Envelope, chỉ tách phần binary ra MIME.",
      "Gửi raw binary trong phần MIME đính kèm giúp bỏ encode Base64 (tiết kiệm 33% size & CPU).",
      "MTOM vẫn dùng tầng HTTP/HTTPS thông thường chứ không tự chuyển sang UDP."
    ],
    "tip": "MTOM tách binary thô ra MIME đính kèm → né phình 33% Base64 và đỡ tốn CPU."
  },
  "c-482": {
    "choices": [
      "Vòng while không hề chạy nhanh hơn if; nó chỉ bắt buộc kiểm tra lại điều kiện.",
      "Trong khối synchronized vẫn chỉ giữ một monitor, dùng while không giảm số lần lấy.",
      "Phải kiểm tra lại bằng while để chống spurious wakeup và trường hợp thread khác lấy mất.",
      "Java cho phép viết wait() trong if về mặt cú pháp, nhưng sẽ sai logic đồng bộ."
    ],
    "tip": "Luôn viết while (!cond) wait() để chống thức dậy giả (spurious wakeup) và bị hớt tay trên."
  },
  "c-483": {
    "choices": [
      "Round-robin thuần chỉ xoay vòng theo thứ tự danh sách tĩnh, không cần đo trạng thái.",
      "LB phải liên tục đếm số kết nối đang mở tới từng backend theo thời gian thực.",
      "Random chỉ chọn ngẫu nhiên backend trong pool mà không theo dõi tải hiện tại.",
      "LB phải liên tục đo và cập nhật thời gian phản hồi thực tế của từng backend."
    ],
    "tip": "Thuật toán động phải đo thời gian thực: Least connections & Least response time."
  },
  "c-484": {
    "choices": [
      "Gửi không kiểm soát sẽ làm sập mạng; QUIC bắt buộc có điều khiển tắc nghẽn.",
      "RFC 9002 cho phép dùng BBR hoặc CUBIC nhưng không bắt buộc BBR làm mặc định.",
      "RFC 9002 chọn kiểu NewReno làm chuẩn tham chiếu mặc định và cho phép thay bằng CUBIC/BBR.",
      "RFC 9002 không chọn TCP Vegas làm thuật toán điều khiển tắc nghẽn mặc định."
    ],
    "tip": "RFC 9002 (QUIC) lấy NewReno làm chuẩn mặc định, thư viện tự chọn CUBIC/BBR."
  },
  "c-485": {
    "choices": [
      "MTOM gửi dữ liệu nhị phân dưới dạng raw binary đính kèm MIME thay cho Base64.",
      "MTOM chỉ là tùy chọn tối ưu khi có binary lớn, không bắt buộc cho mọi thông điệp SOAP.",
      "Trong JAX-WS bật MTOM dễ dàng bằng annotation @MTOM hoặc hằng số BindingType.",
      "Truyền byte thô giúp tránh bước encode/decode Base64 tốn kém CPU với file lớn."
    ],
    "tip": "MTOM là tùy chọn (không bắt buộc), bật bằng @MTOM/BindingType để né Base64."
  },
  "c-486": {
    "choices": [
      "Đó là nghĩa trong message broker (DLQ), không phải mẫu thiết kế Producer-Consumer.",
      "Producer bỏ vật đánh dấu đặc biệt vào queue để consumer gặp nó sẽ thoát vòng lặp sạch sẽ.",
      "Poison pill là tín hiệu kết thúc (sentinel), không phải message nghiệp vụ ưu tiên cao.",
      "Thuật ngữ này chỉ đối tượng báo dừng nội bộ, không phải gói tấn công mạng."
    ],
    "tip": "Poison pill trong Producer-Consumer = viên thuốc kết thúc để báo consumer dừng êm."
  },
  "c-487": {
    "choices": [
      "LB chặn request mới tới backend sắp gỡ, giữ các kết nối đang chạy đến khi xong.",
      "Đóng ngang sẽ làm đứt request đang xử lý dở của user và gây lỗi 502/504.",
      "Connection draining quản lý luồng kết nối mạng chứ không liên quan tới xóa cache.",
      "Kết nối TCP và trạng thái đang xử lý không thể bứng sang server khác giữa chừng."
    ],
    "tip": "Draining = khóa van đầu vào (ngừng kết nối mới), xả nốt nước cũ (chờ xong hẳn)."
  },
  "c-488": {
    "choices": [
      "Async vẫn phải giữ socket/FD cho cả 50.000 kết nối, chỉ không tạo OS thread riêng.",
      "Mô hình xử lý đồng thời async/thread không tự động bật nén dữ liệu WebSocket.",
      "50.000 coroutine chỉ tốn vài trăm MB RAM, còn 50.000 thread sẽ ngốn hàng chục GB.",
      "Thread vẫn chạy được WebSocket bình thường, chỉ tốn kém bộ nhớ khi số kết nối quá lớn."
    ],
    "tip": "50k kết nối idle: coroutine tốn vài KB, thread tốn hàng MB → chọn async tiết kiệm RAM."
  },
  "c-489": {
    "choices": [
      "Khác phiên bản Python làm thay đổi tốc độ thông dịch, khiến kết quả đo sai lệch.",
      "Cố định giao thức và logic handler để mọi framework xử lý khối lượng công việc như nhau.",
      "Phải giữ chung số worker và loại event loop (vd cùng dùng/không dùng uvloop) để công bằng.",
      "Chạy trên phần cứng khác nhau không thể biết sự chênh lệch do code hay do CPU/RAM."
    ],
    "tip": "Benchmark công bằng: chỉ đổi framework, cố định phần cứng, Python, loop, worker & logic."
  },
  "c-490": {
    "choices": [
      "UDS giao tiếp qua file trên filesystem, không dùng số port mạng như TCP.",
      "Vì là file đặc biệt trên Linux, admin dùng chmod/chown để kiểm soát user được truy cập.",
      "Theo chuẩn POSIX/Linux, client phải có quyền ghi (w) trên file socket mới gọi connect() được.",
      "Linux kiểm tra chặt quyền file UDS và thư mục cha; thiếu quyền sẽ bị Permission denied."
    ],
    "tip": "UDS pathname là file Linux: giới hạn bằng chmod/chown, muốn connect() cần quyền write."
  },
  "c-491": {
    "choices": [
      "Gọi reactor.run() trong coroutine sẽ làm block hoặc xung đột event loop của asyncio.",
      "Deferred.fromFuture và asFuture giúp cầu nối qua lại giữa asyncio Future và Deferred.",
      "asyncioreactor gắn Twisted lên chung một event loop với asyncio để chạy song song.",
      "Twisted hỗ trợ chính thức chạy chung với asyncio thông qua asyncioreactor và Future."
    ],
    "tip": "Ghép Twisted + asyncio: cài asyncioreactor chung loop và đổi Deferred ↔ Future."
  },
  "c-492": {
    "choices": [
      "binding chỉ quy định giao thức truyền tải cụ thể (như SOAP over HTTP) cho các hàm.",
      "service gom các endpoint kèm địa chỉ URL thực tế để client kết nối tới.",
      "portType trong WSDL giống interface, liệt kê danh sách các operation và input/output.",
      "types chỉ dùng XML Schema (XSD) để định nghĩa các kiểu dữ liệu trao đổi."
    ],
    "tip": "WSDL: types = kiểu dữ liệu, portType = interface hàm, binding = giao thức, service = URL."
  },
  "c-493": {
    "choices": [
      "gRPC ghép nhiều RPC vào 1 kết nối TCP dài qua HTTP/2 nên L4 chỉ trỏ mãi về 1 backend.",
      "Dù đổi L4 round-robin thì 1 kết nối TCP dài vẫn chỉ bám chặt vào đúng 1 backend.",
      "Lỗi lệch tải do multiplexing trên 1 kết nối TCP lâu dài, không phải do trọng số CPU.",
      "gRPC hoàn toàn cân bằng tải được nếu dùng L7 LB hiểu HTTP/2 hoặc client-side LB."
    ],
    "tip": "gRPC/HTTP2 dùng 1 kết nối dài → L4 LB bị dính 1 backend → đổi sang L7 LB."
  },
  "c-494": {
    "choices": [
      "Marshalling tuần tự hóa tham số và đối tượng thành luồng byte để truyền qua socket.",
      "Skeleton phía server nhận luồng byte, giải mã tham số và gọi hàm thật (Java cũ).",
      "Stub đóng vai trò proxy phía client, nhận lời gọi cục bộ rồi đóng gói gửi lên server.",
      "RMI Registry chỉ là danh bạ ánh xạ tên với stub, không lưu dữ liệu nghiệp vụ."
    ],
    "tip": "RMI: Stub ở client, Skeleton ở server, Marshalling đóng gói byte, Registry chỉ giữ tên."
  },
  "c-495": {
    "choices": [
      "ICMP chạy ở tầng IP nên không có số port; port 7 là của dịch vụ Echo trên TCP/UDP.",
      "RFC 792 quy định bên nhận phải trả về nguyên vẹn dữ liệu payload của Echo Request.",
      "RFC 792 không ép buộc lấy PID; đó chỉ là cách cài đặt quen thuộc của ping trên Unix.",
      "Trong ICMPv4, Echo Request có Type = 8 còn Echo Reply có Type = 0."
    ],
    "tip": "Ping ICMP: Request Type 8, Reply Type 0, trả nguyên payload, không có port."
  },
  "c-496": {
    "choices": [
      "Server-initiated bidirectional có 2 bit cuối là 01 (tương ứng ID 1, 5, 9...).",
      "Client-initiated unidirectional có 2 bit cuối là 10 (tương ứng ID 2, 6, 10...).",
      "Số 4 là 100₂ có 2 bit cuối là 00: bit 0 = 0 (Client) và bit 1 = 0 (Bidirectional).",
      "Server-initiated unidirectional có 2 bit cuối là 11 (tương ứng ID 3, 7, 11...)."
    ],
    "tip": "QUIC ID mod 4: bit0(0=Client,1=Server), bit1(0=2chiều,1=1chiều) → 4 là 00."
  },
  "c-497": {
    "choices": [
      "Không chờ ngắt phần cứng giúp giảm độ trễ tối đa, đổi lại CPU phải liên tục thăm dò.",
      "IOPOLL liên tục kiểm tra hàng đợi phần cứng chủ động thay vì chờ hardware interrupt.",
      "Chế độ này chỉ chạy với I/O trực tiếp O_DIRECT trên thiết bị khối hỗ trợ như NVMe.",
      "IOPOLL không hỗ trợ socket mạng TCP/UDP (socket mạng dùng SQPOLL hoặc multishot)."
    ],
    "tip": "IOPOLL (io_uring): chỉ cho block O_DIRECT (NVMe), busy poll giảm trễ, cấm socket mạng."
  },
  "c-498": {
    "choices": [
      "mmap() gắn nội dung file vào vùng nhớ ảo để truy cập trực tiếp qua con trỏ, tránh copy.",
      "Mở file trả về fd là việc của open(); mmap() nhận fd đã mở để ánh xạ vào bộ nhớ.",
      "mmap() không hề thực hiện nén dữ liệu mà ánh xạ trực tiếp các page của file.",
      "mmap() nạp lười theo page fault và dùng chung page cache, không copy cả file vào heap."
    ],
    "tip": "mmap = Memory Map: ánh xạ thẳng file vào địa chỉ ảo, truy cập như RAM (zero-copy)."
  },
  "c-499": {
    "choices": [
      "Phân tích cú pháp văn bản là nhiệm vụ của các lớp Protocol như LineReceiver.",
      "Reactor là vòng lặp sự kiện cốt lõi lắng nghe socket và kích hoạt callback/Deferred.",
      "Quản lý tiến trình con chỉ là một API phụ (spawnProcess), không phải bản chất Reactor.",
      "Reactor chạy đơn luồng bất đồng bộ theo sự kiện, trái ngược với mô hình thread pool."
    ],
    "tip": "Twisted Reactor = trái tim event loop đơn luồng điều phối mọi I/O và callback."
  },
  "c-500": {
    "choices": [
      "-Xss chỉnh cỡ stack và Unified Logging -Xlog không có tag ssl=handshake.",
      "System property javax.net.debug=ssl:handshake là cờ chuẩn JVM để in log bắt tay TLS.",
      "JAVA_TLS_LOG không phải biến môi trường chuẩn được JDK hỗ trợ để bật log TLS.",
      "setSoTimeout(0) chỉ đặt thời gian chờ đọc socket vô hạn, không bật log debug."
    ],
    "tip": "Debug TLS trong Java cứ nhớ đúng system property: -Djavax.net.debug=ssl:handshake."
  },
  "c-501": {
    "choices": [
      "Slice dùng chung vùng nhớ nền (zero-copy) nên ghi vào slice sẽ sửa thẳng buffer gốc.",
      "Slice còn tham chiếu tới buffer gốc nên dễ giữ cả mảng lớn không được GC giải phóng.",
      "Tuy chung vùng nhớ nhưng ByteBuf slice vẫn cấp cặp readerIndex/writerIndex độc lập.",
      "slice() không copy byte và không tự đồng bộ lock nên nhanh hơn copy rất nhiều."
    ],
    "tip": "slice() = chung ruột (sửa nhau, giữ cả buffer lớn), nhưng riêng chỉ số đọc/ghi."
  },
  "c-502": {
    "choices": [
      "Bơm tối đa không phanh sẽ làm tràn hàng đợi router, mất gói dây chuyền và sập mạng.",
      "Sequence number vẫn bắt buộc có để phát hiện mất gói, trùng gói và xếp đúng thứ tự.",
      "Header UDP chỉ có 8 byte (port, length, checksum), không có trường congestion window.",
      "Các cơ chế ARQ/truyền lại vẫn chạy độc lập mà không bắt buộc phải có cwnd."
    ],
    "tip": "Retransmission lo đủ gói, Congestion Control phanh tốc độ tránh tràn router."
  },
  "c-503": {
    "choices": [
      "javac chỉ là trình biên dịch file nguồn .java thành bytecode .class thông thường.",
      "wsgen đi chiều ngược lại: sinh WSDL và artifact từ mã nguồn Java đã viết sẵn.",
      "wsimport đọc file WSDL có sẵn để sinh tự động các lớp client stub và kiểu dữ liệu.",
      "jarsigner dùng để ký số và xác minh chữ ký cho các file lưu trữ JAR."
    ],
    "tip": "wsimport = nhập (import) WSDL để sinh stub; wsgen = xuất (generate) WSDL từ code."
  },
  "c-504": {
    "choices": [
      "ICMP Type 3 Code 4 không liên quan lỗi offset mà là cơ chế dò MTU trên đường truyền.",
      "Gói bật DF=1 lớn hơn MTU chặng tới nên router hủy gói và báo kèm Next-Hop MTU.",
      "Quá hạn ghép mảnh ở đích là ICMP Type 11 Code 1, không phải Type 3 Code 4.",
      "Chính nguồn bật DF=1 và router chỉ biết Next-Hop MTU tại chặng của nó chứ không cả tuyến."
    ],
    "tip": "ICMP 3/4 (cần cắt nhưng DF=1): router báo lại Next-Hop MTU để nguồn hạ cỡ gói (PMTUD)."
  },
  "c-505": {
    "choices": [
      "TLS 1.3 chỉ mất 1 RTT bắt tay nên nhanh hơn TLS 1.2 (2 RTT), không thể cùng 300 ms.",
      "TCP chỉ tốn 1 RTT trước khi gửi ClientHello chung gói ACK thứ ba, không tốn 2 RTT.",
      "TCP (1 RTT) + TLS 1.2 (2 RTT) = 300 ms; TCP (1 RTT) + TLS 1.3 (1 RTT) = 200 ms.",
      "Số liệu 200 ms và 100 ms đã bỏ sót mất 1 RTT bắt tay TCP 3-way ban đầu."
    ],
    "tip": "TCP = 1 RTT; TLS 1.2 full = 2 RTT (tổng 3); TLS 1.3 full = 1 RTT (tổng 2)."
  },
  "c-506": {
    "choices": [
      "Tầng Async giữ hàng nghìn socket nhẹ nhàng, đẩy việc blocking sang tầng Sync worker pool.",
      "Gọi hàm blocking trực tiếp trên event loop sẽ làm treo đứng toàn bộ các kết nối khác.",
      "Dùng thread riêng cho mọi kết nối sẽ ngốn RAM khổng lồ khi đa số kết nối chỉ ngồi chờ.",
      "Fork/Join tối ưu cho tác vụ CPU-bound chia để trị, không hợp để giữ tác vụ I/O blocking."
    ],
    "tip": "I/O nhẹ giữ nhiều kết nối + logic blocking = Half-Sync/Half-Async nối qua queue."
  },
  "c-507": {
    "choices": [
      "Gộp chung 1 thread làm việc xử lý chậm kéo tụt tốc độ đọc socket, dễ rớt gói.",
      "Queue trung gian giúp hấp thụ xung đột biến và để bên đọc/xử lý chạy độc lập tốc độ.",
      "Bản thân hàng đợi chia sẻ giữa các thread vẫn phải đồng bộ hóa (lock/lock-free).",
      "Producer-Consumer là mẫu kiến trúc điều phối luồng, không liên quan tới mã hóa dữ liệu."
    ],
    "tip": "Producer-Consumer = nhét queue ở giữa để bên sinh và bên tiêu thụ chạy tách rời."
  },
  "c-508": {
    "choices": [
      "Bỏ qua rwnd khi receiver xử lý chậm sẽ làm tràn buffer đầu nhận và mất gói.",
      "Cộng hai cửa sổ vượt quá cả sức chứa mạng lẫn đầu nhận, chắc chắn gây tắc nghẽn.",
      "Lượng dữ liệu đang bay phải bị chặn bởi ngưỡng nhỏ hơn giữa mạng (cwnd) và nhận (rwnd).",
      "Chọn max sẽ vượt quá giới hạn an toàn của bên yếu hơn, gây tràn buffer hoặc nghẽn."
    ],
    "tip": "An toàn là trên hết: cửa sổ gửi tối đa = min(cwnd của mạng, rwnd của người nhận)."
  },
  "c-509": {
    "choices": [
      "Consumer báo ngược để producer giảm nhịp hoặc tạm ngưng đẩy khi xử lý không kịp.",
      "Backpressure điều tiết tốc độ lưu lượng, không phải cơ chế mã hóa bảo mật.",
      "Nén chỉ giảm kích thước payload, không phải tín hiệu điều tiết giữa consumer và producer.",
      "Tăng tốc producer càng làm chênh lệch tốc độ trầm trọng và tràn bộ đệm nhanh hơn."
    ],
    "tip": "Backpressure (áp suất ngược) = consumer nói với producer: Chậm lại, tôi xử lý chưa kịp!"
  },
  "c-510": {
    "choices": [
      "Client thuê tham chiếu có hạn và renew định kỳ; hết hạn không renew thì server thu hồi.",
      "RMI chạy trên TCP và dùng cơ chế lease dài hạn (vài phút), không ping UDP mỗi giây.",
      "Server không tự đi poll từng client và chu kỳ 24 giờ quá lâu gây rò rỉ bộ nhớ.",
      "RMI có DGC để tự giải phóng remote object khi không còn client nào giữ tham chiếu."
    ],
    "tip": "RMI DGC dùng hợp đồng thuê (Lease): còn xài thì gia hạn, client crash hết hạn tự dọn."
  },
  "c-511": {
    "choices": [
      "Cấm sinh ICMP error cho chính ICMP error để tránh vòng lặp báo lỗi vô tận.",
      "Fragment đầu (offset = 0) vẫn đủ header giao vận nên vẫn sinh ICMP error.",
      "Cấm gửi lỗi cho đích broadcast/multicast để tránh bão phản hồi khuếch đại.",
      "Echo Request là ICMP query, không phải error nên vẫn trả ICMP error bình thường."
    ],
    "tip": "Tránh bão và lặp: bỏ qua ICMP error khác và gói broadcast/multicast."
  },
  "c-512": {
    "choices": [
      "Rendezvous Point chỉ dùng trong ASM (PIM-SM), SSM không cần RP.",
      "TTL chỉ giới hạn số chặng hop, không phải thành phần định danh kênh SSM.",
      "SSM nhận đúng một nguồn S gửi vào nhóm G nên định danh bằng cặp (S, G).",
      "Port UDP thuộc tầng giao vận/socket, không định danh channel SSM ở tầng mạng."
    ],
    "tip": "SSM là Source-Specific: nhớ ngay cặp (Nguồn S, Nhóm G)."
  },
  "c-513": {
    "choices": [
      "RMI gắn chặt với Java và không phải công nghệ duy nhất đảm bảo nhất quán.",
      "Luồng đồng bộ (RPC/HTTP) hay bất đồng bộ (queue/event) quyết định giao thức chọn.",
      "Hệ thống đa ngôn ngữ cần giao thức mở như REST hoặc gRPC thay vì khóa một ngôn ngữ.",
      "Khả năng mở rộng, chịu lỗi và hệ sinh thái công cụ quyết định vận hành lâu dài."
    ],
    "tip": "Chọn công nghệ phân tán: xét đồng bộ, đa ngôn ngữ, mở rộng & hệ sinh thái."
  },
  "c-514": {
    "choices": [
      "C10K là bài toán một server phục vụ đồng thời khoảng 10.000 kết nối mạng.",
      "10K là 10.000 kết nối đồng thời, không liên quan kích thước file UDP 10 KB.",
      "Port 16-bit có tới 65.535 giá trị, không phải giới hạn 10.000 port mỗi host.",
      "10.000 request/s là thông lượng RPS, khác với 10.000 kết nối mở đồng thời."
    ],
    "tip": "C10K = Concurrent 10.000 connections trên một máy chủ."
  },
  "c-515": {
    "choices": [
      "CPU DB đã chạm 100%, tăng pool lên 500 chỉ càng gây nghẽn và sập DB nhanh hơn.",
      "DB đã bão hòa CPU; pool lớn chỉ dồn queue vào DB, cần giảm pool và tối ưu query.",
      "Web thread chỉ đang chờ DB phản hồi, tăng thread pool web không giải quyết nút cổ chai.",
      "CPU DB đạt 100% chứng tỏ nghẽn tính toán/I/O tại DB, không phải nghẽn băng thông mạng."
    ],
    "tip": "DB CPU 100% → giảm connection pool, tối ưu query/index thay vì bơm thêm kết nối."
  },
  "c-516": {
    "choices": [
      "Độ bền chống mất message phụ thuộc lưu trữ và ACK, không phải hàm drainTo.",
      "drainTo chỉ rút các phần tử theo thứ tự sẵn có, không tự sắp xếp theo thời gian.",
      "Cách consumer lấy dữ liệu không làm thay đổi số lượng producer cần thiết.",
      "drainTo lấy tối đa 256 phần tử chỉ với một lần khóa, giảm lock và xử lý theo batch."
    ],
    "tip": "drainTo = một lần khóa rút cả lô, giảm tranh chấp lock và xử lý batch nhanh."
  },
  "c-517": {
    "choices": [
      "Switch chưa bật IGMP snooping sẽ flood gói multicast tới mọi port, làm CPU các server không đăng ký tăng vọt.",
      "VLAN thiếu IGMP querier khiến bảng snooping hết hạn và quay lại flood, cần cấu hình querier để duy trì.",
      "TTL chỉ giới hạn số router hop ở tầng 3, hoàn toàn không chặn được switch L2 flood multicast trong VLAN.",
      "Ánh xạ IP multicast sang MAC theo tỷ lệ 32:1 nên cần chọn nhóm tránh trùng MAC để NIC lọc đúng."
    ],
    "tip": "Chặn multicast flood làm nóng CPU: bật IGMP snooping + cấu hình IGMP querier + tránh trùng MAC 32:1."
  },
  "c-518": {
    "choices": [
      "Mã hóa mà bỏ xác thực danh tính vẫn bị kẻ tấn công đứng giữa giả mạo hoàn toàn.",
      "Tắt kiểm tra hostname hoặc tin mọi chứng chỉ đều mở toang cửa cho tấn công MITM.",
      "Tin mọi chứng chỉ sẽ dính MITM; cách đúng là nạp CA/chứng chỉ tự ký vào truststore.",
      "Tắt TLS chuyển sang HTTP khiến toàn bộ dữ liệu đi dạng rõ, mất luôn bảo mật."
    ],
    "tip": "Gặp lỗi PKIX thì nạp chứng chỉ vào truststore, tuyệt đối không tin bừa mọi cert."
  },
  "c-519": {
    "choices": [
      "io_uring hỗ trợ đa kiến trúc gồm cả ARM64 (nền tảng của chính Android).",
      "io_uring hoạt động bình thường trên các hệ thống tệp phổ biến như ext4, XFS.",
      "Nhiều opcode và ring buffer chia sẻ kernel-user làm rộng bề mặt tấn công.",
      "io_uring giảm syscall nên thường nhanh hơn epoll khi I/O tải lớn."
    ],
    "tip": "io_uring bị siết vì bề mặt tấn công kernel lớn và nhiều lỗ hổng bảo mật."
  },
  "c-520": {
    "choices": [
      "Chuyển buffer từ ghi sang đọc: khóa limit = position và đưa position về 0.",
      "flip() chỉ chỉnh con trỏ vị trí/giới hạn, không đảo ngược mảng byte.",
      "Đổi thứ tự byte BIG/LITTLE_ENDIAN do phương thức order() thực hiện.",
      "Đặt limit = capacity và position = 0 là thao tác của clear() để ghi lại."
    ],
    "tip": "Ghi xong muốn đọc → flip() (limit = position, position = 0); ghi lại → clear()."
  },
  "c-521": {
    "choices": [
      "Thu hồi kết nối TCP nhàn rỗi là việc của IdleStateHandler hoặc connection pool.",
      "Recycler là object pool nhẹ dùng stack thread-local để tái sử dụng object, giảm GC.",
      "Quản lý direct memory là việc của PooledByteBufAllocator và Cleaner, không phải Recycler.",
      "Tái sử dụng port nguồn là tùy chọn SO_REUSEADDR/SO_REUSEPORT của socket hệ điều hành."
    ],
    "tip": "Netty Recycler = tái chế object ngắn hạn theo thread-local, giảm áp lực GC."
  },
  "c-522": {
    "choices": [
      "Khi đủ core thread đang bận và queue còn chỗ, task mới vào hàng đợi trước khi mở rộng.",
      "Thread vượt mức core chỉ được tạo khi hàng đợi 100 chỗ đã đầy hoàn toàn.",
      "RejectedExecutionException chỉ ném khi cả queue đã đầy và thread chạm mức max 8.",
      "Chạy trên thread gọi execute() chỉ xảy ra khi pool quá tải và dùng CallerRunsPolicy."
    ],
    "tip": "Thứ tự ThreadPoolExecutor: Core bận → vào Queue trước → Queue đầy mới tạo thêm tới Max."
  },
  "c-523": {
    "choices": [
      "maximumPoolSize là giới hạn cứng bảo vệ DB, pool không tự tạo kết nối vượt trần.",
      "Thread block chờ tới connectionTimeout; hết hạn sẽ ném SQLTransientConnectionException.",
      "JDBC Connection không thể chia sẻ đồng thời cho thread khác vì sẽ hỏng transaction.",
      "HikariCP không im lặng bỏ qua request mà luôn ném exception rõ ràng khi quá hạn chờ."
    ],
    "tip": "HikariCP hết kết nối → chờ đến connectionTimeout → quá hạn ném SQLTransientConnectionException."
  },
  "c-524": {
    "choices": [
      "TCP checksum vẫn được tính bình thường (thường offload sang NIC), không bị bỏ qua.",
      "Gửi không copy user→kernel; trả 2 CQE gồm kết quả gửi và thông báo rảnh buffer.",
      "Zero-copy giảm sao chép bộ nhớ giữa user và kernel, không liên quan việc nén dữ liệu.",
      "IORING_OP_SEND_ZC dùng được cho socket TCP và UDP thông thường, không riêng broadcast."
    ],
    "tip": "SEND_ZC trong io_uring = zero-copy + 2 CQE (1 kết quả, 1 báo trả buffer)."
  },
  "c-525": {
    "choices": [
      "rwnd và ssthresh là biến của kiểm soát luồng/tắc nghẽn cổ điển, không phải công thức BBR.",
      "Tăng cwnd 1 MSS mỗi RTT là hành vi Congestion Avoidance của TCP Reno theo mất gói.",
      "Phát ở line rate NIC sẽ làm nghẽn nút cổ chai, còn Wmax là tham số của CUBIC.",
      "BBR bám băng thông nút cổ chai BtlBw và BDP = BtlBw × RTprop với các hệ số gain."
    ],
    "tip": "BBR ổn định: pacing theo BtlBw, cwnd theo BDP (BtlBw × RTprop)."
  },
  "c-526": {
    "choices": [
      "UDDI là danh bạ cho phép publish dịch vụ, tìm kiếm (find) và lấy WSDL để bind tự động.",
      "SOAP Header mang metadata trong từng gói tin khi đã biết địa chỉ, không phải danh bạ tìm kiếm.",
      "SOAP Fault chỉ dùng để báo lỗi khi thực thi dịch vụ chứ không hỗ trợ tìm kiếm đối tác.",
      "XML Schema chỉ mô tả cấu trúc kiểu dữ liệu, không lưu hay cho phép tra cứu dịch vụ."
    ],
    "tip": "Tam giác SOA: Publish lên UDDI → Find trên UDDI → lấy WSDL để Bind."
  },
  "c-527": {
    "choices": [
      "Tắt kiểm tra chứng chỉ trên Java client sẽ mở lỗ hổng giả mạo MITM nghiêm trọng.",
      "Đổi sang chứng chỉ tự ký làm mất chuỗi tin cậy từ CA và càng khiến client từ chối.",
      "Server phải gửi đủ chuỗi (leaf + intermediate) để Java nối về Root CA trong cacerts.",
      "Cài leaf cert vào từng máy client khó bảo trì và sẽ lỗi đồng loạt khi server gia hạn."
    ],
    "tip": "Trình duyệt tự tải intermediate, Java thì cần server gửi đủ leaf + intermediate."
  },
  "c-528": {
    "choices": [
      "Buffer không giới hạn sẽ tích tụ tin cũ gây lag màn hình và tràn bộ nhớ OOM.",
      "Chặn nguồn phát khi UI vẽ chậm sẽ làm nghẽn ngược toàn bộ hệ thống phân phối giá.",
      "Conflation chỉ giữ giá mới nhất theo từng mã, bỏ giá trung gian nên không tràn RAM.",
      "Gửi lại toàn bộ lịch sử giá mỗi lần cập nhật làm lãng phí băng thông và tải xử lý."
    ],
    "tip": "Giá chứng khoán chỉ cần số mới nhất → dùng Conflation (gộp đè theo key)."
  },
  "c-529": {
    "choices": [
      "java.rmi.activation.Activatable là lớp cơ sở giúp kích hoạt remote object theo yêu cầu.",
      "UnicastRemoteObject dùng cho remote object phải chạy thường trực trong tiến trình server.",
      "RMIClassLoader dùng để nạp bytecode class động qua mạng từ codebase, không kích hoạt object.",
      "NamingContext là dịch vụ định danh của CORBA, không thuộc Java RMI Activation."
    ],
    "tip": "Kích hoạt lười (activate on demand) trong RMI → kế thừa ngay Activatable."
  },
  "c-530": {
    "choices": [
      "RSA không dùng mã hóa dữ liệu ứng dụng; việc đó do AES-GCM hoặc ChaCha20 đảm nhiệm.",
      "RSA tĩnh thiếu forward secrecy: lộ private key là giải mã sạch mọi phiên đã ghi trước đó.",
      "RSA vẫn hỗ trợ khóa 2048/4096 bit bình thường, không bị giới hạn ở 1024 bit.",
      "TLS 1.3 vẫn dùng chứng chỉ RSA để ký xác thực server, chỉ bỏ bước trao đổi khóa tĩnh."
    ],
    "tip": "TLS 1.3 bỏ trao đổi khóa RSA tĩnh vì mất Forward Secrecy khi lộ private key."
  },
  "c-531": {
    "choices": [
      "Nhiều LB dùng least connections dựa trên số liệu cục bộ dễ cùng dồn vào một backend vừa rảnh (hiệu ứng herd).",
      "P2C (Power of Two Choices) chọn ngẫu nhiên 2 backend rồi lấy bên nhẹ hơn nên giảm hẳn hiệu ứng herd.",
      "Round-robin chạy cục bộ ở từng LB nên hoàn toàn không cần đồng bộ trạng thái giữa các LB.",
      "Số liệu toàn cục luôn có độ trễ đồng bộ (stale), không thể chính xác tuyệt đối theo thời gian thực."
    ],
    "tip": "Nhiều LB độc lập: least-conn cục bộ gây herd, P2C giảm herd, round-robin không cần sync, global không thể tuyệt đối."
  },
  "c-532": {
    "choices": [
      "Java không bắt buộc các lớp thường không remote phải có interface mới biên dịch được.",
      "Interface chỉ là hợp đồng trừu tượng ở tầng thiết kế, không tự động tăng tốc độ mạng.",
      "Remote interface tách hợp đồng API khỏi cài đặt server, giúp nâng cấp không vỡ client.",
      "Lớp thường vẫn khai báo throws RemoteException bình thường, không phải đặc quyền interface."
    ],
    "tip": "Remote interface = bản hợp đồng API giúp client độc lập với code cài đặt trên server."
  },
  "c-533": {
    "choices": [
      "CPU đang rảnh tới 70% nên thêm core CPU không giải quyết việc thread chờ mạng.",
      "Giảm pool xuống 50 thread càng làm ít request được phục vụ song song, hàng đợi tăng.",
      "Nghẽn I/O-bound thiếu thread; cần dùng virtual threads/async I/O hoặc tăng pool hợp lý.",
      "Thêm synchronized sẽ tuần tự hóa mọi lời gọi backend, làm độ trễ tăng thê thảm hơn."
    ],
    "tip": "CPU thấp + thread kẹt socket read → I/O-bound → dùng virtual threads / async I/O."
  },
  "c-534": {
    "choices": [
      "Sequence number giúp phát hiện mất gói, loại gói trùng và xếp lại đúng thứ tự nhận.",
      "Chuyển datagram tới đúng socket là nhiệm vụ của port đích trong UDP header.",
      "Phát hiện sai bit trong payload là việc của checksum hoặc CRC, không phải số thứ tự.",
      "Giới hạn số chặng hop qua các router là vai trò của trường TTL/Hop Limit ở tầng IP."
    ],
    "tip": "Sequence number làm 3 việc: phát hiện mất gói, lọc trùng, xếp lại thứ tự."
  },
  "c-535": {
    "choices": [
      "io_uring giảm chi phí syscall nên hữu ích cho cả I/O nhỏ, không chỉ riêng file lớn.",
      "epoll vẫn hoạt động bình thường với 10.000 kết nối mạng, chỉ kém ở file I/O và syscall.",
      "io_uring mạnh ở gom syscall và async file I/O thật; tải nhẹ có cache nên chênh ít.",
      "Page cache không làm io_uring chậm đi, mà chỉ giúp epoll đọc RAM nhanh nên thu hẹp cách biệt."
    ],
    "tip": "io_uring bứt phá khi tải lớn + đọc đĩa thật nhờ gom syscall và async file I/O."
  },
  "c-536": {
    "choices": [
      "Chia tải đều giữa các máy chủ là load balancing, không phải load shedding.",
      "Nén dữ liệu để giảm băng thông truyền tải là kỹ thuật compression.",
      "Load shedding là chủ động từ chối hoặc bỏ bớt request khi quá tải để cứu hệ thống.",
      "Tăng số replica khi lưu lượng tăng là cơ chế mở rộng tự động (autoscaling)."
    ],
    "tip": "Shedding = xả tải: thà bỏ bớt request thừa còn hơn để sập cả hệ thống."
  },
  "c-537": {
    "choices": [
      "20 ms tương ứng với 50 tick mỗi giây (1000 ÷ 20 = 50 Hz), không phải 20 Hz.",
      "1 giây = 1000 ms chia 20 tick/giây cho ngân sách đúng 50 ms mỗi tick.",
      "100 ms ứng với tần số 10 Hz (1000 ÷ 100 = 10 tick/giây).",
      "200 ms ứng với tần số 5 Hz (1000 ÷ 200 = 5 tick/giây)."
    ],
    "tip": "Ngân sách mỗi tick (ms) = 1000 ÷ TickRate (Hz) → 1000 ÷ 20 = 50 ms."
  },
  "c-538": {
    "choices": [
      "WebSocket chạy trên TCP tin cậy nên không tự ý vứt bỏ tin cũ khi đường truyền chậm.",
      "Client đọc chậm làm TCP send buffer đầy, đẩy buffer ứng dụng phình to dễ gây OOM.",
      "TCP chỉ hãm tốc độ gửi và truyền lại gói mất chứ không tự drop message ứng dụng.",
      "Server phải theo dõi buffer gửi từng client để drop/conflate hoặc ngắt client quá chậm."
    ],
    "tip": "WebSocket trên TCP không tự drop → client chậm sẽ làm đầy RAM server nếu không giám sát."
  },
  "c-539": {
    "choices": [
      "Nạp cả file lớn vào byte[] trên heap sẽ gây GC nặng và dễ tràn bộ nhớ OOM.",
      "sendfile/transferTo giúp zero-copy đẩy thẳng từ page cache ra socket, giảm tải CPU.",
      "HTTP Range hỗ trợ tải tiếp khi rớt mạng (206 Partial Content) và tải đa đoạn song song.",
      "Giới hạn luồng tải đồng thời và giám sát I/O tránh thrashing làm trôi sạch page cache."
    ],
    "tip": "Tải file lớn chuẩn: zero-copy (sendfile) + HTTP Range + giới hạn luồng tránh thrashing."
  },
  "c-540": {
    "choices": [
      "GRTT ước lượng độ trễ lớn nhất của cả nhóm, không đo băng thông từng máy nhận.",
      "GRTT ước lượng RTT lớn nhất nhóm để chỉnh timer NACK backoff và gói sửa lỗi repair.",
      "TTL giới hạn số hop của gói multicast được cấu hình riêng ở tầng IP, không do GRTT.",
      "GRTT đo độ trễ khứ hồi nhóm để căn timer, không dùng đồng bộ đồng hồ hệ thống."
    ],
    "tip": "NORM dùng GRTT (Group RTT lớn nhất) để canh timer NACK backoff tránh bão NACK."
  },
  "c-541": {
    "choices": [
      "Hệ điều hành 64-bit ánh xạ được file lớn hơn 4 GB qua mmap hoàn toàn bình thường.",
      "Đọc tuần tự một lượt với read(1MB)+readahead đã tối ưu; mmap lại tốn page fault/TLB.",
      "read() vẫn dùng DMA nạp từ đĩa vào page cache trước khi copy ra buffer ứng dụng.",
      "mmap ánh xạ trực tiếp vùng nhớ ảo vào page cache chứ không copy hai lần trước khi đọc."
    ],
    "tip": "Đọc tuần tự 1 lượt → read() buffer lớn thắng vì mmap tốn page fault & TLB."
  },
  "c-542": {
    "choices": [
      "Producer đẩy liên tục bất chấp khả năng xử lý của consumer là mô hình push-based.",
      "Broker áp đặt tốc độ cho mọi consumer không phản ánh đúng tải riêng từng consumer.",
      "Gửi theo lịch cố định là cơ chế batch định kỳ, không phải pull theo độ sẵn sàng.",
      "Consumer chủ động kéo dữ liệu khi sẵn sàng (như Kafka poll), tạo backpressure tự nhiên."
    ],
    "tip": "Pull-based = consumer tự kéo khi rảnh → kiểm soát nhịp và backpressure tự nhiên."
  },
  "c-543": {
    "choices": [
      "Thay công thức RFC 6298: RTO = 100 + 4 × 20 = 180 ms.",
      "120 ms tương ứng lấy 100 + 1 × 20, thiếu hệ số 4 nhân với RTTVAR.",
      "140 ms tương ứng lấy 100 + 2 × 20, sai hệ số 4 chuẩn của RFC 6298.",
      "200 ms không khớp phép tính 100 + 4 × 20 = 180 ms."
    ],
    "tip": "RTO = SRTT + 4 × RTTVAR → 100 + 4 × 20 = 180 ms."
  },
  "c-544": {
    "choices": [
      "MTOM vẫn giữ nguyên thẻ SOAP Envelope, chỉ tách phần nhị phân sang đính kèm MIME.",
      "MTOM tránh mã hóa Base64 phình 33% trong XML bằng cách gửi binary thô kèm tham chiếu XOP.",
      "MTOM tối ưu đóng gói dữ liệu trên SOAP/HTTP, không đổi giao thức truyền tải sang FTP.",
      "MTOM tối ưu kích thước truyền tải chứ không phải cơ chế mã hóa bảo mật AES."
    ],
    "tip": "MTOM + XOP = gửi binary thô thay vì Base64 trong SOAP XML, đỡ phình 33%."
  },
  "c-545": {
    "choices": [
      "Lệnh tạo cặp khóa trong PKCS12 và khai báo đủ SAN dns:localhost, ip:127.0.0.1.",
      "-list chỉ xem danh sách chứng chỉ trong cacerts chứ không tạo keystore mới cho server.",
      "Khóa RSA 512 bit quá yếu bị TLS chặn và lệnh này thiếu hẳn phần mở rộng SAN.",
      "-importcert chỉ nhập public cert không có private key nên server không handshake được."
    ],
    "tip": "HTTPS localhost → keytool -genkeypair PKCS12 + -ext SAN=dns:localhost,ip:127.0.0.1."
  },
  "c-546": {
    "choices": [
      "JAX-WS không viết tắt cho Extended Web Security mà gắn với dịch vụ web XML/SOAP.",
      "JAX-WS là viết tắt chuẩn của Java API for XML Web Services.",
      "XSLT Web Systems là tên sai; JAX-WS dùng SOAP/WSDL chứ không phải XSLT.",
      "Chữ J đầu tiên là Java, không phải JSON (JAX-WS thuộc bộ API XML/SOAP)."
    ],
    "tip": "JAX-WS = Java API for XML Web Services (làm SOAP trong Java)."
  },
  "c-547": {
    "choices": [
      "So sánh SHA-256 toàn file ở cuối phiên xác nhận toàn vẹn mật mã học sau khi ghép.",
      "UDP checksum 16-bit quá yếu (có thể tắt ở IPv4) và không bắt được lỗi ghép chunk.",
      "Sequence number chỉ kiểm tra thứ tự và thiếu/trùng gói, không phát hiện bit hỏng.",
      "CRC32 từng chunk giúp phát hiện lỗi bit ngay tại chỗ để yêu cầu gửi lại chunk hỏng."
    ],
    "tip": "Toàn vẹn file reliable UDP: CRC32 cho từng chunk + SHA-256 cho cả file."
  },
  "c-548": {
    "choices": [
      "Hai fd chỉ độc lập offset nếu hai process tự gọi open() riêng, không phải gửi qua SCM_RIGHTS.",
      "fd 5 và fd 7 trỏ chung một open file description nên chung offset; A đọc tiếp sau 100 byte.",
      "Gửi fd qua SCM_RIGHTS chỉ chia sẻ tham chiếu chứ không tự đóng fd 5 bên A (không EBADF).",
      "Kernel chia sẻ trực tiếp đối tượng file đang mở chứ không tạo bản sao snapshot dữ liệu."
    ],
    "tip": "SCM_RIGHTS gửi fd → hai process dùng chung 1 open file description và chung offset."
  },
  "c-549": {
    "choices": [
      "UsernameToken là token chuẩn của WS-Security mang username và mật khẩu hoặc password digest.",
      "X.509 Certificate dùng chứng chỉ số và chữ ký khóa bất đối xứng, không mang cặp mật khẩu.",
      "SAML Assertion truyền thông tin xác thực/ủy quyền SSO dạng XML, không mang trực tiếp password.",
      "Kerberos Ticket mang vé xác thực phiên Kerberos chứ không chứa trực tiếp username/password."
    ],
    "tip": "WS-Security mang username + password → dùng ngay UsernameToken."
  },
  "c-550": {
    "choices": [
      "Địa chỉ MAC thuộc header tầng Ethernet L2, không nằm trong payload của gói IP.",
      "HTTP header nằm sau TCP header (tối thiểu byte thứ 20+), không lọt vào 8 byte đầu.",
      "8 byte đầu TCP mới chứa 2 port và sequence number, chưa tới trường window size.",
      "4 byte đầu header TCP/UDP là port nguồn và đích, ghép IP/protocol thành đủ 5-tuple socket."
    ],
    "tip": "8 byte đầu TCP/UDP luôn có Source Port + Dest Port → ghép IP thành đủ 5-tuple."
  },
  "c-551": {
    "choices": [
      "RMI Stub là đối tượng proxy của Java RMI, không phải định dạng trao đổi của REST.",
      "Java Serialized Object gắn chặt với JVM và khó đọc, không dùng phổ biến cho REST.",
      "CORBA IDL là ngôn ngữ định nghĩa giao diện của CORBA, không phải payload REST.",
      "JSON gọn nhẹ, đa nền tảng và chuẩn hóa nên là định dạng phổ biến nhất của REST API."
    ],
    "tip": "REST API thời nay gần như mặc định đi cặp với JSON."
  },
  "c-552": {
    "choices": [
      "Đặt server gần người chơi rút ngắn quãng đường truyền vật lý, giúp giảm trực tiếp RTT.",
      "Một datacenter duy nhất khiến người chơi ở châu lục khác chịu ping hàng trăm ms.",
      "CDN chỉ cache tài nguyên tĩnh ở biên, không xử lý logic game thời gian thực.",
      "Matchmaking cần đo ping tới các region để ghép người chơi vào server có độ trễ thấp nhất."
    ],
    "tip": "Game multi-region: đặt server gần user giảm RTT + matchmaking chọn region ping thấp."
  },
  "c-553": {
    "choices": [
      "REST và gRPC hỗ trợ đa ngôn ngữ (Go, Python, JS, Java), còn RMI bị khóa chặt vào Java.",
      "Trong nội bộ thuần JVM, giao thức nhị phân của RMI vẫn có thể nhanh hơn REST/JSON.",
      "REST/gRPC có hệ sinh thái mạnh như OpenAPI, Swagger, API gateway và công cụ tracing.",
      "Chạy trên HTTP/HTTP2 giúp REST/gRPC tích hợp mượt với web, mobile, firewall và microservices."
    ],
    "tip": "REST/gRPC thắng RMI nhờ: đa ngôn ngữ + hệ sinh thái lớn + thân thiện web/microservices."
  },
  "c-554": {
    "choices": [
      "Ethernet header chỉ dài 14 byte (tầng L2), không cộng vào tổng kích thước gói IP 84 byte.",
      "ping dùng giao thức ICMP trực tiếp trên IP, không sử dụng header UDP hay TCP.",
      "84 byte chỉ là kích thước gói ping mặc định, không phải MTU tối thiểu của đường truyền.",
      "Tổng gói IP của ping = 56 byte payload + 8 byte ICMP header + 20 byte IPv4 header = 84."
    ],
    "tip": "Ping 56(84) = 56 payload + 8 ICMP + 20 IPv4 = 84 byte."
  },
  "c-555": {
    "choices": [
      "java.lang.Exception quá chung chung, chuẩn RMI yêu cầu ngoại lệ chuyên biệt cho gọi từ xa.",
      "IOException là lớp cha nhưng không đặc tả rõ ngoại lệ của tầng gọi phương thức từ xa.",
      "NotBoundException chỉ ném khi lookup tên dịch vụ không tồn tại trên RMIRegistry.",
      "Mọi phương thức trong Remote interface bắt buộc phải khai báo throws java.rmi.RemoteException."
    ],
    "tip": "Remote interface trong Java RMI → mọi method bắt buộc throws RemoteException."
  },
  "c-556": {
    "choices": [
      "Thời gian giữ gói đến lệch thứ tự thuộc về bộ đệm reorder buffer bên nhận.",
      "RTO tính cho từng gói đang chờ xác nhận, không phải tổng thời lượng cả phiên truyền.",
      "Khoảng cách thời gian giữa hai lần phát gói liên tiếp là pacing interval, không phải RTO.",
      "RTO là khoảng thời gian sender chờ nhận ACK trước khi coi như mất gói và gửi lại."
    ],
    "tip": "RTO = Retransmission Timeout: hết giờ chờ ACK thì phát lại gói."
  },
  "c-557": {
    "choices": [
      "IPv6 bỏ checksum ở IP header nên ICMPv6 phải gộp thêm pseudo-header IPv6 vào checksum.",
      "Cả ICMPv4 và ICMPv6 đều dùng tổng bù 1 16-bit, không dùng CRC-32 hay SHA-1.",
      "Chỉ IPv6 header mới bỏ checksum, còn ICMPv6 bắt buộc phải tính checksum đầy đủ.",
      "ICMPv4 chỉ tính checksum trên phần ICMP message chứ không gộp IPv4 header."
    ],
    "tip": "IPv6 bỏ header checksum → ICMPv6 phải gánh thêm pseudo-header IPv6 khi tính checksum."
  },
  "c-558": {
    "choices": [
      "TCP Reno bị thiên vị RTT (RTT unfairness), không chia đều 50%–50% khi RTT chênh lệch.",
      "Throughput tỉ lệ nghịch với RTT nên luồng A (20 ms) nhanh gấp 200 ÷ 20 = 10 lần luồng B.",
      "Luồng RTT lớn nhận ACK chậm nên mở cửa sổ cwnd chậm hơn nhiều, throughput thấp hơn.",
      "RTT nằm ngoài dấu căn trong công thức nên tỉ lệ thông lượng là 10 lần, không phải √10."
    ],
    "tip": "Throughput TCP Reno tỉ lệ nghịch với RTT (không căn) → RTT nhỏ 10 lần thì nhanh gấp 10."
  },
  "c-559": {
    "choices": [
      "Nộp lại SQE mới cho mỗi gói là cơ chế oneshot thông thường, trái ngược multishot.",
      "Cờ IORING_CQE_F_MORE báo yêu cầu multishot vẫn còn hiệu lực và sẽ tiếp tục sinh CQE.",
      "Multishot recv thực tế gần như luôn kết hợp với provided buffers để cấp vùng nhớ động.",
      "Multishot dùng provided buffers để kernel tự lấy vùng nhớ riêng cho mỗi lần nhận."
    ],
    "tip": "Multishot recv = 1 SQE sinh nhiều CQE (cờ F_MORE) + dùng chung provided buffers."
  },
  "c-560": {
    "choices": [
      "200 kết nối keep-alive nhàn rỗi giữ cứng toàn bộ 200 thread blocking, làm client 201 treo chờ.",
      "Backlog của ServerSocket cấu hình được và không liên quan việc 200 worker thread bị khóa.",
      "JVM không đặt giới hạn cứng 200 socket; giới hạn ở đây chính là kích thước thread pool.",
      "Thuật toán Nagle chỉ gom gói ghi nhỏ trên một kết nối, không chặn kết nối TCP thứ 201."
    ],
    "tip": "Blocking thread-per-connection + keep-alive rảnh = hết sạch pool dù CPU 0%."
  },
  "c-561": {
    "choices": [
      "Mở rộng seq lên 32 bit không giải quyết việc client crash rồi reset seq về 0 ở phiên mới.",
      "Giảm RTO chỉ làm gửi lại nhanh hơn chứ không phân biệt được gói lạc từ phiên cũ.",
      "Dùng session ID hoặc ISN ngẫu nhiên giúp server phát hiện và vứt bỏ gói lạc của phiên cũ.",
      "Đổi port server sau mỗi gói tin là phi thực tế và phá vỡ cơ chế định tuyến/NAT."
    ],
    "tip": "Chống gói lạc phiên cũ sau crash: gắn session ID ngẫu nhiên hoặc ISN ngẫu nhiên."
  },
  "c-562": {
    "choices": [
      "Dùng một cửa sổ chung như TCP sẽ gây nghẽn chéo giữa các stream trong một kết nối.",
      "Dù chạy trên UDP, QUIC tự cài đặt cơ chế flow control đầy đủ ở tầng transport riêng.",
      "QUIC kiểm soát luồng 2 cấp: theo stream (MAX_STREAM_DATA) và kết nối (MAX_DATA) + MAX_STREAMS.",
      "Nếu chỉ giới hạn số stream mà không giới hạn số byte thì một stream vẫn làm tràn RAM."
    ],
    "tip": "Flow control QUIC 2 cấp: MAX_STREAM_DATA (stream) + MAX_DATA (connection) + MAX_STREAMS."
  },
  "c-563": {
    "choices": [
      "Các phiên dùng trao đổi khóa tạm (ECDHE) vẫn an toàn dù private key lâu dài bị lộ.",
      "TLS 1.2 vẫn hỗ trợ RSA tĩnh không có forward secrecy; lên TLS 1.3 mới bắt buộc PFS.",
      "Chỉ phiên dùng RSA tĩnh bị giải mã; phiên ECDHE vẫn an toàn nếu khóa tạm đã bị hủy.",
      "AES-GCM là thuật toán mã hóa đối xứng dữ liệu, không quyết định tính chất trao đổi khóa."
    ],
    "tip": "Lộ private key: RSA tĩnh toang hết quá khứ, ECDHE vẫn an toàn nhờ khóa tạm (PFS)."
  },
  "c-564": {
    "choices": [
      "Đóng gói tham số và kết quả thành luồng byte để truyền qua mạng RMI.",
      "Biên dịch mã nguồn thành bytecode, không phải đóng gói dữ liệu mạng.",
      "Gắn tên định danh cho remote object vào RMIRegistry để tra cứu.",
      "Đăng ký dịch vụ vào danh bạ, không chuyển đổi tham số khi gọi hàm."
    ],
    "tip": "Marshal = đóng gói qua mạng; Bind/Register = ghi tên vào danh bạ."
  },
  "c-565": {
    "choices": [
      "BDP ~19 MB nên buffer 1 MB bóp nghẽn; cần tăng rmem/wmem và bật window scaling.",
      "Reno tăng chậm hơn CUBIC trên BDP lớn và vẫn bị trần rwnd chặn lại.",
      "Giảm initial cwnd về 1 MSS chỉ làm kết nối khởi động chậm hơn nữa.",
      "Mở ICMP không giải quyết giới hạn socket buffer hay cửa sổ nhận rwnd."
    ],
    "tip": "Không mất gói mà kẹt in-flight → do rwnd/buffer nhỏ hơn BDP (~19 MB)."
  },
  "c-566": {
    "choices": [
      "Chỉ định cổng của RMIRegistry (mặc định 1099), không chỉ đường dẫn class.",
      "Không phải thuộc tính chuẩn; chính sách bảo mật dùng java.security.policy.",
      "Thuộc tính giả, không tồn tại trong cấu hình chuẩn của Java RMI.",
      "Thuộc tính chuẩn khai báo URL codebase để JVM tải động các file .class."
    ],
    "tip": "Tải động class trong RMI nhớ ngay từ khóa java.rmi.server.codebase."
  },
  "c-567": {
    "choices": [
      "Event loop đơn luồng chỉ chạy trên 1 core nên dễ bão hòa dù CPU tổng thấp.",
      "Coroutine không tự chứa nhiều thread; tác vụ chặn phải đẩy ra executor.",
      "Code blocking/CPU nặng làm đứng loop; bật debug mode để đo loop lag.",
      "Nhân bản nhiều process worker giúp phân tải sang toàn bộ các core CPU."
    ],
    "tip": "1 process asyncio = 1 core; tránh blocking loop và chạy nhiều worker."
  },
  "c-568": {
    "choices": [
      "Chuẩn token trong WS-Security dùng truyền thông tin xác thực người dùng.",
      "UDDI là danh bạ đăng ký và tra cứu Web Service, không phải chuẩn mã hóa.",
      "Ký số phần tử XML giúp phát hiện sửa đổi, đảm bảo toàn vẹn thông điệp.",
      "Mã hóa từng phần hoặc toàn bộ XML để bảo vệ bí mật dữ liệu SOAP."
    ],
    "tip": "WS-Security = Token xác thực + XML Signature (toàn vẹn) + XML Encryption (bí mật)."
  },
  "c-569": {
    "choices": [
      "Direct buffer lớn tốn bộ nhớ ngoài heap và syscall nên rất đáng pool.",
      "TLAB cấp phát cực nhanh và Young GC dọn rẻ; pool chỉ thêm lock và rủi ro.",
      "Kết nối DB/TCP tốn handshake và xác thực nên luôn cần connection pool.",
      "Tài nguyên nặng sống lâu dùng chung nhiều thread là ca hợp lý để pool."
    ],
    "tip": "JVM hiện đại có TLAB + Young GC siêu nhanh: chỉ pool thứ nặng (DB, buffer lớn)."
  },
  "c-570": {
    "choices": [
      "Thời gian sống lâu không đồng nghĩa node cũ luôn có băng thông cao hơn.",
      "Kademlia vẫn phải ping kiểm tra node cũ khi bucket đầy, không bỏ ping.",
      "Node sống lâu thường bền vững hơn và chống kẻ xấu tung node giả chiếm chỗ.",
      "k-bucket chia theo dải khoảng cách XOR, không ưu tiên theo ID gần hơn."
    ],
    "tip": "Kademlia giữ người cũ còn sống: vừa ổn định lâu dài, vừa chống Sybil."
  },
  "c-571": {
    "choices": [
      "Giữ sẵn kết nối mở để tái dùng, bỏ qua chi phí handshake và xác thực DB.",
      "Mã hóa đường truyền là nhiệm vụ của TLS, không phải của connection pool.",
      "Tối ưu câu SQL do query optimizer của DBMS làm, pool không sửa truy vấn.",
      "Pool giới hạn và điều phối kết nối phía client, không nới trần của DB."
    ],
    "tip": "Connection pool = mượn-trả kết nối có sẵn, né TCP/TLS handshake lặp lại."
  },
  "c-572": {
    "choices": [
      "Nếu nhiều client chung IP NAT sẽ dồn vào một backend, gây lệch tải.",
      "Chọn theo độ trễ thấp nhất là thuật toán least-response-time, không phải IP hash.",
      "Hàm băm ở load balancer dùng để định tuyến, không nhằm mã hóa bảo mật IP.",
      "Băm IP nguồn giúp mọi request của cùng client vào đúng một backend cũ."
    ],
    "tip": "IP hash = băm IP client để giữ sticky session (session affinity)."
  },
  "c-573": {
    "choices": [
      "Đặt ngắn hơn một chút giúp pool chủ động đóng và thay mới trước khi bị DB cắt.",
      "Dài hơn khiến DB hoặc firewall ngắt ngầm trước, ứng dụng dính lỗi kết nối.",
      "Bằng đúng ngưỡng dễ gặp race condition khiến hạ tầng cắt ngay trước pool.",
      "Đặt 0 tức sống vô hạn nên chắc chắn bị timeout hạ tầng ngắt bất ngờ."
    ],
    "tip": "maxLifetime phải ngắn hơn wait_timeout vài chục giây để pool tự thay êm."
  },
  "c-574": {
    "choices": [
      "Đúng luồng RMI: client → stub marshal → mạng → server unmarshal → thực thi → trả về.",
      "Registry chỉ là danh bạ để lookup stub ban đầu, không thực thi hàm hộ server.",
      "Client gọi stub (không phải skeleton) và RMI dùng TCP/JRMP chứ không dùng UDP.",
      "Client không tải mã nguồn server về biên dịch mà gọi thực thi từ xa."
    ],
    "tip": "Luồng RMI: Client → Stub (marshal) → Mạng → Server/Skeleton (unmarshal) → Thực thi."
  },
  "c-575": {
    "choices": [
      "Callback lồng nhau dễ gây callback hell, đã bị thay thế bởi async/await.",
      "TaskGroup gom lỗi và tự hủy task con rõ ràng theo structured concurrency.",
      "Tornado dùng loop asyncio còn Twisted có asyncioreactor chạy async def.",
      "Thư viện async-native thực hiện I/O bất đồng bộ nên không làm đứng event loop."
    ],
    "tip": "Python async hiện đại: dùng async/await + TaskGroup + lib async-native, né callback."
  },
  "c-576": {
    "choices": [
      "SSLSocket mặc định chỉ kiểm tra CA ký chứng chỉ, không đối chiếu tên miền.",
      "setNeedClientAuth(true) dùng phía server để bắt client gửi chứng chỉ (mTLS).",
      "Thêm chứng chỉ vào keystore không tự bật bước đối chiếu hostname (SAN/CN).",
      "Đặt thuật toán HTTPS qua SSLParameters để bắt buộc kiểm tra hostname khi handshake."
    ],
    "tip": "SSLSocket không tự check domain → setEndpointIdentificationAlgorithm(\"HTTPS\")."
  },
  "c-577": {
    "choices": [
      "Nhiều consumer kéo từ 1 queue sẽ xử lý lệch tốc độ và không thể tự sắp lại.",
      "Hash theo sessionId đẩy mọi message cùng phiên vào 1 partition/worker tuần tự.",
      "Một consumer cho toàn hệ thống tạo nút cổ chai, mất khả năng mở rộng ngang.",
      "Gắn timestamp lúc nhận không ngăn được worker khác chạy nhanh vượt mặt."
    ],
    "tip": "Giữ thứ tự theo phiên mà vẫn song song: shard/partition bằng hash(sessionId)."
  },
  "c-578": {
    "choices": [
      "Tính nhầm QUIC 0-RTT thành 2 RTT (300 ms) thay vì chỉ 1 RTT (150 ms).",
      "TCP+TLS 1.3 mới = 3 RTT (450); QUIC mới = 2 RTT (300); QUIC 0-RTT = 1 RTT (150).",
      "Gửi request và nhận byte đầu tiên luôn tốn ít nhất 1 RTT, không thể 0 ms.",
      "600 ms (4 RTT) là của TCP + TLS 1.2 cũ, không phải TLS 1.3."
    ],
    "tip": "TTFB lần đầu: TCP+TLS1.3 = 3 RTT, QUIC mới = 2 RTT, QUIC 0-RTT = 1 RTT."
  },
  "c-579": {
    "choices": [
      "Đóng mở lại kết nối gây gián đoạn và kích hoạt rebalance nhóm liên tục.",
      "Xóa offset đã commit làm mất vị trí đọc, gây đọc lặp hoặc mất dữ liệu.",
      "Kafka chạy mô hình pull nên consumer không ra lệnh cho producer ngừng gửi.",
      "pause() dừng kéo dữ liệu nhưng vẫn gọi poll() giữ heartbeat, rồi resume() khi rảnh."
    ],
    "tip": "Kafka backpressure: pause() để ngừng fetch, vẫn poll() giữ nhóm, xong gọi resume()."
  },
  "c-580": {
    "choices": [
      "Bên gửi ký số header + body bằng private key; bên nhận lấy public key ở DNS.",
      "DKIM xác thực qua chữ ký và DNS, không gửi ngược thư lại cho người gửi.",
      "DKIM ký xác thực toàn vẹn và nguồn gốc, không mã hóa nội dung như TLS/PGP.",
      "Kiểm tra IP nằm trong danh sách đen là cơ chế DNSBL/RBL, không phải DKIM."
    ],
    "tip": "DKIM = chữ ký số gắn trên email + public key tra từ DNS _domainkey."
  },
  "c-581": {
    "choices": [
      "Nhờ header Alt-Svc quảng cáo nâng cấp h3 hoặc bản ghi DNS HTTPS/SVCB.",
      "HTTP/3 chạy trên QUIC/UDP cổng 443, không dùng kết nối TCP tới port 3.",
      "Chứng chỉ TLS không chứa trường version để thông báo hỗ trợ HTTP/3.",
      "ICMP Echo không dùng để phát hiện giao thức HTTP/3 trên cổng UDP 443."
    ],
    "tip": "Trình duyệt biết HTTP/3 nhờ Alt-Svc (từ HTTP cũ) hoặc DNS HTTPS/SVCB."
  },
  "c-582": {
    "choices": [
      "Pool 200 thread bị chặn trần ở 200 ÷ 0,05 s = 4.000 req/s khi I/O blocking.",
      "Tạo 10.000 platform thread tốn hàng GB RAM stack và chi phí context switch.",
      "Virtual thread tự unmount khi block I/O, xử lý 10.000 luồng nhẹ và tuần tự.",
      "Pool 200 thread nghẽn sớm trước khi chạm ngưỡng chịu tải của backend."
    ],
    "tip": "Blocking I/O đông client + code tuần tự → Virtual thread per task vô địch."
  },
  "c-583": {
    "choices": [
      "Chọn nhóm đường cong elliptic là vai trò của extension supported_groups.",
      "ALPN đàm phán giao thức ứng dụng, không dùng xác thực mật khẩu client.",
      "Kiểm tra thu hồi chứng chỉ là việc của OCSP stapling (status_request).",
      "Thống nhất giao thức ứng dụng (h2, http/1.1) ngay lúc bắt tay TLS, đỡ tốn RTT."
    ],
    "tip": "ALPN = Application-Layer Protocol Negotiation → chốt h2 hay http/1.1 trong TLS."
  },
  "c-584": {
    "choices": [
      "Chuỗi Base64 ghép từ authzId rỗng, \\0, username, \\0 và password gốc.",
      "AUTH PLAIN không băm mật khẩu; cơ chế băm là CRAM-MD5 hoặc SCRAM.",
      "Gửi chứng chỉ X.509 để xác thực là cơ chế SASL EXTERNAL, không phải PLAIN.",
      "AUTH PLAIN chỉ encode Base64 nên phải chạy trong TLS, không tự mã hóa khóa công khai."
    ],
    "tip": "AUTH PLAIN = Base64(\\0user\\0pass), dễ giải ngược nên bắt buộc chạy qua TLS."
  },
  "c-585": {
    "choices": [
      "Vẫn còn phần byte dư khi làm tròn lên size class nên không hết phân mảnh trong.",
      "Slab quản lý nhiều size class (64 B, 128 B...), không chỉ một kích thước.",
      "Slot cùng cỡ tái dùng ngay nên giảm phân mảnh ngoài, nhưng làm tròn gây phân mảnh trong.",
      "Không cắt đúng từng byte lẻ mà làm tròn lên kích thước slot gần nhất."
    ],
    "tip": "Slab theo size class cố định: hết phân mảnh ngoài, còn phân mảnh trong."
  },
  "c-586": {
    "choices": [
      "Phần tử types chứa XML Schema (XSD) định nghĩa các kiểu dữ liệu trao đổi.",
      "portType mô tả tập các operation trừu tượng (tương tự interface).",
      "message định nghĩa cấu trúc thông điệp dựa trên kiểu đã khai báo ở types.",
      "binding quy định giao thức truyền tải và định dạng mã hóa như SOAP/HTTP."
    ],
    "tip": "WSDL: types = kiểu XSD, message = gói tin, portType = hàm, binding = giao thức."
  },
  "c-587": {
    "choices": [
      "ByteBuffer.allocate() tạo heap buffer, không có phương thức map(path).",
      "Files.readAllBytes() trả về byte[] nạp thẳng vào heap, không có asMapped().",
      "Thư viện chuẩn Java NIO không có lớp nào tên là MappedFile.",
      "FileChannel.map() ánh xạ vùng tệp qua mmap và trả về MappedByteBuffer."
    ],
    "tip": "Java mmap file: mở FileChannel rồi gọi FileChannel.map(mode, pos, size)."
  },
  "c-588": {
    "choices": [
      "Capability chuyên cấp quyền mở SOCK_RAW hoặc SOCK_PACKET trên Linux.",
      "CAP_NET_ADMIN dùng để cấu hình interface, định tuyến và tường lửa.",
      "CAP_NET_BIND_SERVICE chỉ cho phép bind các cổng đặc quyền dưới 1024.",
      "CAP_SYS_RAWIO liên quan truy cập cổng I/O phần cứng cấp thấp, không phải socket."
    ],
    "tip": "Mở SOCK_RAW trên Linux → nhớ ngay capability CAP_NET_RAW."
  },
  "c-589": {
    "choices": [
      "Tạo độ trễ chống rung (hysteresis), tránh bật/tắt trạng thái vì lỗi nhất thời.",
      "Đợi nhiều lần liên tiếp làm chậm hơn chứ không phát hiện chết nhanh hơn.",
      "Ngưỡng health check không liên quan đến cấu hình trọng số của backend.",
      "Tần suất mở kết nối kiểm tra phụ thuộc interval, không phụ thuộc fall/rise."
    ],
    "tip": "fall/rise = chống flapping, không để lỗi vặt làm đảo trạng thái backend."
  },
  "c-590": {
    "choices": [
      "Cả L4 và L7 đều phải biết IP/endpoint của backend để chuyển tiếp.",
      "L7 phải parse HTTP nên overhead cao hơn chứ không nhanh hơn L4.",
      "L7 không thể rút ngắn số RTT cơ bản của TCP 3-way handshake.",
      "L7 đọc được giao thức ứng dụng nên định tuyến theo path, header, cookie."
    ],
    "tip": "L4 chỉ thấy IP/port; L7 đọc hiểu HTTP nên chia đường theo URL, header, cookie."
  },
  "c-591": {
    "choices": [
      "Kernel cho phép gửi datagram tới địa chỉ multicast bằng sendto() bình thường.",
      "sendto() chỉ gửi gói đi, hoàn toàn không tự động đăng ký join nhóm.",
      "Router chuyển tiếp gói multicast từ nguồn mà không đòi nguồn phải join.",
      "Chỉ bên muốn nhận gói mới cần join (IP_ADD_MEMBERSHIP / IGMP) để mở bộ lọc."
    ],
    "tip": "Multicast: chỉ phía NGHE (receiver) cần join nhóm; phía GỬI cứ sendto()."
  },
  "c-592": {
    "choices": [
      "Để trống để HikariCP gọi Connection.isValid() nhanh và tối ưu hơn qua JDBC4.",
      "Dùng truy vấn nghiệp vụ làm test query gây thừa tải và dễ lỗi tham số.",
      "SELECT 1 chỉ dùng cho driver cũ chưa có JDBC4, kém hiệu quả hơn isValid().",
      "Truy vấn nặng làm tốn tài nguyên DB và tăng độ trễ mỗi lần kiểm tra."
    ],
    "tip": "HikariCP + JDBC4: bỏ trống connectionTestQuery để tự dùng Connection.isValid()."
  },
  "c-593": {
    "choices": [
      "Client tự dự đoán phản hồi cho input của chính mình, không phải server đoán.",
      "Client chạy input ngay cho mượt, khi nhận state chuẩn từ server sẽ đối chiếu sửa sai.",
      "Chờ server xác nhận mới hiển thị là không dùng prediction, gây lag điều khiển.",
      "Tin state do client gửi sẽ mất tính authoritative và dễ bị hack/gian lận."
    ],
    "tip": "Client prediction = chạy trước cho mượt; reconciliation = sửa theo state server."
  },
  "c-594": {
    "choices": [
      "Gửi thư là việc của giao thức SMTP, IMAP chỉ dùng để truy cập hộp thư.",
      "Lệnh IDLE dùng thông báo trạng thái, không nén dung lượng email tải về.",
      "Server giữ kết nối và đẩy thông báo ngay khi có thư mới, không cần polling.",
      "IDLE không tự động xóa thư đã đọc trên mailbox."
    ],
    "tip": "IMAP IDLE = mở kết nối chờ server chủ động push báo có thư mới."
  },
  "c-595": {
    "choices": [
      "HTTP Basic Auth chỉ gửi tài khoản xác thực ở tầng HTTP, không kiểm toàn vẹn.",
      "SOAP Header rỗng không cung cấp cơ chế bảo mật hay kiểm tra dữ liệu nào.",
      "Tạo chữ ký số XML giúp phát hiện mọi thay đổi trái phép trên thông điệp.",
      "XML Encryption mã hóa để giữ bí mật (confidentiality), không chuyên kiểm toàn vẹn."
    ],
    "tip": "Toàn vẹn (Integrity) trong WS-Security → XML Signature; Bí mật → XML Encryption."
  },
  "c-596": {
    "choices": [
      "Định kỳ ping kết nối đang rảnh để giữ phiên sống trước NAT/firewall.",
      "Chỉ áp dụng cho kết nối idle trong pool, không tác động lên transaction.",
      "Chính pool phía ứng dụng chủ động kiểm tra DB, không phải DB tự đẩy heartbeat.",
      "Không kéo dài maxLifetime; kết nối quá tuổi vẫn bị thu hồi thay mới."
    ],
    "tip": "keepaliveTime = định kỳ ping kết nối rảnh để NAT/firewall khỏi cắt ngầm."
  },
  "c-597": {
    "choices": [
      "F_SETPIPE_SZ chỉ đổi cỡ đệm, không đóng các fd đầu ghi để phát EOF.",
      "Cha và con cần đóng ngay đầu pipe thừa sau fork() để tránh giữ mở nhầm.",
      "Con còn giữ fd đầu ghi nên kernel thấy vẫn có writer và chặn mãi ở read().",
      "Chỉ khi mọi fd đầu ghi (gồm cả ở cha) đóng hết thì con mới đọc được EOF."
    ],
    "tip": "Pipe chỉ báo EOF khi TẤT CẢ đầu ghi ở cả cha và con đều đã close()."
  },
  "c-598": {
    "choices": [
      "Server gửi HelloRetryRequest yêu cầu client gửi lại key_share cho P-256.",
      "Server không hỗ trợ X25519 nên không thể dùng thuật toán đó để trao đổi khóa.",
      "TLS 1.3 không hạ cấp xuống TLS 1.2 chỉ vì đoán sai key_share ban đầu.",
      "TLS 1.3 đã loại bỏ hoàn toàn cơ chế trao đổi khóa RSA tĩnh."
    ],
    "tip": "TLS 1.3 đoán lệch key_share → server phản hồi HelloRetryRequest xin nhóm khác."
  },
  "c-599": {
    "choices": [
      "Sender gửi lại FIN khi mất, receiver giữ trạng thái chờ để ACK lại FIN trùng.",
      "Đóng ngay theo seq cuối không đảm bảo sender biết receiver đã nhận đủ.",
      "Đóng theo đồng hồ cố định dễ ngắt nhầm phiên đang truyền chậm hoặc nghẽn.",
      "Gửi FIN một lần rồi đóng ngay sẽ kẹt mất đồng bộ nếu gói FIN bị rớt."
    ],
    "tip": "Kết thúc an toàn: Sender retransmit FIN; Receiver chờ thêm (TIME_WAIT) để ACK lại."
  },
  "c-600": {
    "choices": [
      "cwnd vẫn nhân đôi từ 8 lên 16 rồi mới tăng +1 nên ssthresh đầu là 16.",
      "Từ 16 lên 17 chỉ là chạm ngưỡng ssthresh chuyển pha, không phải mất gói.",
      "Nếu timeout ở cwnd = 20 thì cửa sổ phải tụt hẳn về 1 MSS chứ không còn 10.",
      "cwnd giảm nửa từ 20 xuống 10 rồi tăng +1 là dấu hiệu 3 dup ACK của Reno."
    ],
    "tip": "Reno: chạm ssthresh đổi sang +1; 3 dup ACK giảm nửa cwnd; timeout tụt về 1."
  },
  "c-601": {
    "choices": [
      "Xảy ra khi JVM không tìm thấy file .class cần nạp, không phải thiếu tên bind.",
      "Phát sinh khi gọi thao tác bị cấm trên registry (như bind từ máy ngoài).",
      "Lỗi giải tuần tự hóa luồng byte khi truyền nhận dữ liệu qua mạng.",
      "Ném ra khi tra cứu một tên logic chưa từng bind hoặc đã bị unbind."
    ],
    "tip": "Lookup tên chưa bind trên RMIRegistry → ném ngay NotBoundException."
  },
  "c-602": {
    "choices": [
      "Không phải tên đối tượng đại diện remote object nằm ở phía client.",
      "Stub nằm ở client, đóng vai trò proxy nhận lời gọi và gửi qua mạng tới server.",
      "Skeleton nằm phía server (Java cũ) để nhận và giải mã yêu cầu từ stub.",
      "Không phải thuật ngữ chỉ đối tượng đại diện cho remote object ở client."
    ],
    "tip": "Client ôm Stub (proxy đi gửi); Server ôm Skeleton (xương sống đón nhận)."
  },
  "c-603": {
    "choices": [
      "Timer nổ trước khi ACK kịp về khiến sender gửi lại oan, tốn băng thông.",
      "Phát lại giả gây lãng phí băng thông và dễ kích hoạt giảm tốc nghẽn oan.",
      "Gói gốc vẫn tới nơi cùng bản gửi lại làm receiver nhận nhiều gói trùng.",
      "Phục hồi chậm khi mất gói là hậu quả của RTO đặt quá lớn, không phải quá nhỏ."
    ],
    "tip": "RTO quá nhỏ < RTT → nổ hẹn giờ sớm → phát lại oan + receiver nhận trùng."
  },
  "c-604": {
    "choices": [
      "Router luôn giảm TTL mỗi chặng và không dùng TTL để báo hiệu nghẽn.",
      "ICMP Source Quench đã bị khai tử từ lâu và không phải cơ chế ECN.",
      "Router bật bit CE trong IP header thay vì vứt gói, giúp giảm tốc trước khi mất.",
      "rwnd điều khiển luồng theo bộ đệm nhận, không dùng báo nghẽn kiểu ECN."
    ],
    "tip": "ECN: Router đánh dấu bit CE thay cho drop gói → sender giảm cwnd sớm."
  },
  "c-605": {
    "choices": [
      "Token ngắn hạn dùng xác thực IP lúc announce, không dùng tự động republish.",
      "Mainline DHT không dùng token để mã hóa danh sách peer trả về.",
      "Chứng minh bên gửi thực sự nhận được phản hồi UDP tại IP đó, chống giả IP.",
      "Khoảng cách XOR chỉ tính từ hai Node ID, không liên quan tới token."
    ],
    "tip": "UDP dễ giả IP nguồn → phải lấy token từ get_peers rồi mới announce_peer."
  },
  "c-606": {
    "choices": [
      "Đẩy message từ socket vào queue đầu tiên nên là producer của tầng 1.",
      "Lấy từ queue 1 xong đẩy kết quả vào queue 2 nên là producer cho tầng ghi DB.",
      "Hàng đợi chỉ là bộ đệm trung gian truyền dữ liệu, không tự sinh message.",
      "Thread ghi DB là consumer cuối cùng (sink) chứ không phải producer."
    ],
    "tip": "Pipeline nhiều chặng: ai đẩy dữ liệu vào queue kế tiếp thì là producer."
  },
  "c-607": {
    "choices": [
      "Giữ cố định 5-tuple/checksum để ECMP không chia nhánh tạo liên kết ảo.",
      "Traceroute cổ điển vốn hỗ trợ IPv6, không phải lý do tạo Paris traceroute.",
      "Traceroute cổ điển đo được RTT bình thường dựa trên thời gian gửi nhận.",
      "Router vẫn trả ICMP Time Exceeded; Paris traceroute không dùng Record Route."
    ],
    "tip": "Paris traceroute giữ nguyên flow ID để ECMP không bẻ nhánh tạo link giả."
  },
  "c-608": {
    "choices": [
      "Chỉ kích hoạt remote object khi có client gọi (lazy), giảm hẳn RAM thường trực.",
      "RMI Activation vẫn chỉ dành riêng cho Java, không hỗ trợ đa ngôn ngữ.",
      "Mọi remote object kích hoạt được vẫn bắt buộc phải khai báo Remote interface.",
      "Không tăng tốc độ mạng; lần gọi đầu còn có độ trễ khởi động đối tượng."
    ],
    "tip": "RMI Activation = khởi tạo theo yêu cầu (on-demand), tiết kiệm RAM server."
  }
};
