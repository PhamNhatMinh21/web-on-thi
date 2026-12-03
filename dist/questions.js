window.QUESTION_BANK = [
  {
    "id": "day-1",
    "title": "Ngày 1",
    "subtitle": "Kiến thức nền tảng",
    "topics": "C10K, gRPC, backpressure, socket và bộ đệm.",
    "questions": [
      {
        "id": "day-1-1",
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
        "id": "day-1-2",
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
        "id": "day-1-3",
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
        "id": "day-1-4",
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
        "id": "day-1-5",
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
        "id": "day-1-6",
        "prompt": "Chọn các metric quan trọng để phát hiện backpressure trong hệ thống streaming.",
        "choices": [
          "Độ dài hàng đợi/mức chiếm dụng buffer theo thời gian",
          "Consumer lag và độ trễ end-to-end",
          "Số dòng code của consumer",
          "Phiên bản JVM đang chạy"
        ],
        "answer": [
          0
        ]
      },
      {
        "id": "day-1-7",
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
        "id": "day-1-8",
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
        "id": "day-1-9",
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
        "id": "day-1-10",
        "prompt": "Chọn các metric quan trọng khi giám sát buffer pool của server.",
        "choices": [
          "Phiên bản hệ điều hành của client",
          "Tổng bộ nhớ pool đã cấp so với đang sử dụng",
          "Số allocation vượt cỡ không đi qua pool (huge allocation)",
          "Số core CPU của máy client"
        ],
        "answer": [
          1
        ]
      }
    ]
  },
  {
    "id": "extra",
    "title": "Bài bổ sung",
    "subtitle": "Tình huống & giao thức",
    "topics": "UDS, QUIC, connection pool và xử lý hàng đợi.",
    "questions": [
      {
        "id": "extra-1",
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
        ],
        "explanation": "Đáp án đúng: A và D trong ngữ cảnh Linux, UDS hướng kết nối. SCM_RIGHTS là cơ chế truyền file descriptor qua UDS. Câu này không có một đáp án đúng duy nhất."
      },
      {
        "id": "extra-2",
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
        "id": "extra-3",
        "prompt": "Sáng thứ Hai, request đầu tiên báo lỗi “Communications link failure”, log cho biết gói cuối từ server nhận cách đây 28.800.000 ms. Nguyên nhân và cách khắc phục là gì?",
        "choices": [
          "DB hết dung lượng đĩa; cần dọn log",
          "MySQL wait_timeout (8 giờ) đã đóng kết nối idle; đặt maxLifetime nhỏ hơn, bật keepalive/validation",
          "Driver JDBC bị rò bộ nhớ; cần khởi động lại JVM hằng ngày",
          "DNS của DB thay đổi; cần đổi sang IP tĩnh"
        ],
        "answer": [
          1
        ],
        "explanation": "28.800.000 ms = 8 giờ. HikariCP cũng hướng dẫn đặt thời gian sống kết nối ngắn hơn wait_timeout của MySQL để tránh dùng lại kết nối đã bị đóng."
      },
      {
        "id": "extra-4",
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
        "id": "extra-5",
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
        ],
        "explanation": "Đáp án đúng: A, B và C. RFC 9000 quy định cả ba cơ chế này. Câu này cũng không có một đáp án đúng duy nhất."
      },
      {
        "id": "extra-6",
        "prompt": "ACK frame của QUIC có ưu điểm gì so với ACK/SACK của TCP?",
        "choices": [
          "Mang nhiều ACK range (không giới hạn 3–4 block như SACK) và trường ACK Delay giúp tính RTT chính xác",
          "ACK frame không cần mã hóa",
          "Mỗi gói chỉ được ACK đúng một lần theo số byte",
          "ACK frame thay thế cho congestion control"
        ],
        "answer": [
          0
        ],
        "explanation": "QUIC xác nhận theo số gói, hỗ trợ nhiều ACK range; ACK Delay giúp điều chỉnh phép đo RTT bằng cách tính đến thời gian bên nhận trì hoãn gửi ACK."
      },
      {
        "id": "extra-7",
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
        "id": "extra-8",
        "prompt": "Link 100 Mbps, RTT 80 ms, mỗi gói 1250 byte. Window tối thiểu (tính theo số gói) để tận dụng hết băng thông là bao nhiêu?",
        "choices": [
          "80 gói",
          "800 gói",
          "400 gói",
          "8000 gói"
        ],
        "answer": [
          1
        ],
        "explanation": "Bỏ qua overhead, tích băng thông và độ trễ là 100.000.000 × 0,08 bit. Chia cho kích thước mỗi gói (1.250 × 8 bit) được 800 gói."
      },
      {
        "id": "extra-9",
        "prompt": "limitRate(100) trong Reactor mang lại lợi ích gì?",
        "choices": [
          "Giới hạn tốc độ tối đa 100 phần tử mỗi giây",
          "Request ban đầu 100 phần tử và bổ sung theo lô khi đã tiêu thụ phần lớn, giới hạn số phần tử in-flight",
          "Chỉ cho phép 100 subscriber đồng thời",
          "Tự động drop mọi phần tử sau phần tử thứ 100"
        ],
        "answer": [
          1
        ],
        "explanation": "limitRate(100) chia yêu cầu dữ liệu thành các lô, với cơ chế bổ sung mặc định ở ngưỡng 75%; nó không đặt giới hạn 100 phần tử/giây."
      },
      {
        "id": "extra-10",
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
      }
    ]
  },
  {
    "id": "day-2",
    "title": "Ngày 2",
    "subtitle": "Bài tập tình huống",
    "topics": "Kademlia, Netty, TLS và các giao thức truyền tin.",
    "questions": [
      {
        "id": "day-2-1",
        "prompt": "Demo Kademlia viết bằng Java có lookup luôn hội tụ về cùng vài node bất kể key. Code so sánh khoảng cách bằng cách so từng byte có dấu của mảng XOR. Nguyên nhân và cách sửa là gì?",
        "choices": [
          "byte Java có dấu khiến so sánh sai thứ tự. Cần so sánh không dấu bằng & 0xFF hoặc dùng new BigInteger(1, bytes).",
          "SHA-1 không phù hợp cho Kademlia, cần đổi sang MD5.",
          "Bucket quá nhỏ, cần tăng k lên 100.",
          "UDP mất gói, cần chuyển sang TCP."
        ],
        "answer": [
          0
        ],
        "title": "Kademlia và khoảng cách XOR"
      },
      {
        "id": "day-2-2",
        "prompt": "Nâng cấp demo web server đa luồng để chịu tải production. Chọn quyết định đúng.",
        "choices": [
          "Dùng ThreadPoolExecutor với hàng đợi có giới hạn và trả HTTP 503 khi quá tải.",
          "Đặt read timeout và idle timeout cho kết nối keep-alive.",
          "Dùng newCachedThreadPool() để luôn đáp ứng mọi đợt tải tăng đột biến.",
          "Theo dõi active threads, queue size và latency để điều chỉnh pool."
        ],
        "answer": [
          0
        ],
        "title": "Web server đa luồng chịu tải production"
      },
      {
        "id": "day-2-3",
        "prompt": "Feed multicast trong data center làm CPU tăng cao trên nhiều server không hề đăng ký nhóm. Chọn nguyên nhân hoặc biện pháp đúng.",
        "choices": [
          "Switch chưa bật IGMP snooping nên multicast bị flood tới mọi port.",
          "VLAN thiếu IGMP querier nên bảng snooping không được duy trì, cần cấu hình querier.",
          "Tăng TTL của sender sẽ giảm hiện tượng flood.",
          "Chọn địa chỉ nhóm tránh trùng MAC (ánh xạ 32:1) với nhóm khác để NIC lọc chính xác."
        ],
        "answer": [
          0
        ],
        "title": "Multicast làm CPU tăng cao"
      },
      {
        "id": "day-2-4",
        "prompt": "Event loop Netty đọc socket và đóng vai trò producer đưa message vào hàng đợi worker. Khi hàng đợi đầy, cách xử lý đúng là gì?",
        "choices": [
          "Dùng offer(). Nếu đầy, tạm dừng đọc channel bằng setAutoRead(false) để cơ chế TCP window tạo backpressure về phía client.",
          "Gọi put() để event loop chờ đến khi có chỗ trống.",
          "Tăng hàng đợi lên không giới hạn.",
          "Bỏ qua message và tiếp tục đọc với tốc độ tối đa."
        ],
        "answer": [
          0
        ],
        "title": "Netty khi hàng đợi worker đầy"
      },
      {
        "id": "day-2-5",
        "prompt": "Pipeline có 3 producer và 5 consumer dùng chung một hàng đợi, dừng bằng poison pill. Cách làm đúng là gì?",
        "choices": [
          "Chờ cả 3 producer kết thúc, sau đó đưa 5 poison pill vào hàng đợi, mỗi consumer một cái.",
          "Mỗi producer đưa 1 poison pill khi kết thúc, tổng cộng 3.",
          "Đưa 1 poison pill, consumer nhận được sẽ báo cho các consumer khác.",
          "Không cần poison pill vì consumer tự dừng khi hàng đợi rỗng."
        ],
        "answer": [
          0
        ],
        "title": "Dừng pipeline bằng poison pill"
      },
      {
        "id": "day-2-6",
        "prompt": "Để sửa lỗi PKIX trong demo, một sinh viên cài TrustManager chấp nhận mọi chứng chỉ và HostnameVerifier luôn trả true. Đánh giá và cách làm đúng là gì?",
        "choices": [
          "Chấp nhận được vì dữ liệu vẫn được mã hóa.",
          "Chỉ cần giữ HostnameVerifier luôn trả true là đủ an toàn.",
          "Cách này tạo nguy cơ MITM vì mọi chứng chỉ đều được chấp nhận. Nên đưa CA hoặc chứng chỉ tự ký vào truststore riêng cho demo.",
          "Nên tắt TLS và dùng HTTP trong demo."
        ],
        "answer": [
          2
        ],
        "title": "Sửa lỗi PKIX trong Java"
      },
      {
        "id": "day-2-7",
        "prompt": "Phát biểu nào về RMI, gRPC và message queue là chính xác theo đáp án của đề?",
        "choices": [
          "RMI phù hợp nhất khi toàn bộ hệ thống đồng nhất trên nền tảng Java và cần mô hình gọi đối tượng chặt chẽ.",
          "Cả ba công nghệ luôn có thể thay thế lẫn nhau hoàn toàn trong mọi tình huống mà không ảnh hưởng đến kiến trúc hệ thống.",
          "gRPC phù hợp cho giao tiếp hiệu năng cao, đa ngôn ngữ giữa các microservice.",
          "Message queue là lựa chọn tốt hơn khi cần xử lý bất đồng bộ và giảm phụ thuộc về thời gian giữa các dịch vụ."
        ],
        "answer": [
          0
        ],
        "title": "So sánh RMI, gRPC và message queue"
      },
      {
        "id": "day-2-8",
        "prompt": "Một số nền tảng như Android, ChromeOS và một số container runtime hạn chế io_uring. Linux 6.6 thêm sysctl kernel.io_uring_disabled. Lý do chính là gì?",
        "choices": [
          "io_uring chậm hơn epoll trên mọi phần cứng.",
          "io_uring không tương thích với ext4.",
          "io_uring chỉ chạy trên CPU x86.",
          "io_uring có bề mặt tấn công kernel lớn, từng có nhiều lỗ hổng bị khai thác nên được hạn chế ở môi trường nhạy cảm."
        ],
        "answer": [
          3
        ],
        "title": "Vì sao một số nền tảng hạn chế io_uring?"
      },
      {
        "id": "day-2-9",
        "prompt": "Phát biểu nào về Go-Back-N và Selective Repeat là đúng theo đáp án của đề?",
        "choices": [
          "Receiver Go-Back-N lưu gói đến sai thứ tự vào bộ đệm rồi ACK từng gói.",
          "Receiver Selective Repeat cần bộ đệm để giữ gói đến sai thứ tự (out-of-order).",
          "Selective Repeat luôn tốn băng thông truyền lại hơn Go-Back-N khi mất gói.",
          "Go-Back-N có thể chỉ cần một timer cho gói cũ nhất chưa được ACK."
        ],
        "answer": [
          1
        ],
        "title": "So sánh Go-Back-N và Selective Repeat"
      },
      {
        "id": "day-2-10",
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
      }
    ]
  }
];
