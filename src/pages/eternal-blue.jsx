const { useState, useRef, useEffect, useCallback, memo } = React;
    const { motion } = window.Motion;

    // 引用公共组件
    const ArrowUpRight = window.ArrowUpRight;
    const FadingVideo = window.FadingVideo;
    const BlurText = window.BlurText;
    const Navbar = window.Navbar;
    const fadeUp = window.fadeUp;

    // Suppress benign Framer Motion list-key warnings
    const _origError = console.error;
    console.error = function (...args) {
      if (typeof args[0] === 'string' && args[0].includes('Each child in a list')) return;
      return _origError.apply(console, args);
    };

    // 视口内入场动画配置
    const inView = { once: true, margin: '-80px' };

    /* ---------- Hero ---------- */
    const Hero = () => {
      return (
        <section className="relative min-h-screen w-full overflow-hidden bg-black">
          <FadingVideo
            src="load_source/videos/capabilities-bg-1400.mp4"
            poster="load_source/videos/capabilities-bg-1400.jpg"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar current="eternal-blue.html" />

            <div className="hero-stack flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Vuln Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
              >
                <span className="vuln-badge">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400" />
                  Critical Vulnerability
                </span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="永恒之蓝 EternalBlue"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="hero-sub mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
              >
                <span className="cve-id">CVE-2017-0144</span>{' · '}
                <span className="cve-id">MS17-010</span>{' — '}
                SMBv1 协议缓冲区溢出漏洞深度分析
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 1.1 }}
                className="flex items-stretch gap-4 mt-8 justify-center flex-wrap"
              >
                <div className="liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col">
                  <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">8.1</div>
                  <div className="text-xs text-white font-body font-light mt-2">CVSS 评分 · High</div>
                </div>
                <div className="liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col">
                  <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">RCE</div>
                  <div className="text-xs text-white font-body font-light mt-2">远程代码执行</div>
                </div>
                <div className="liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col">
                  <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">2017</div>
                  <div className="text-xs text-white font-body font-light mt-2">披露年份 · 4 月</div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 1.3 }}
              className="flex flex-col items-center gap-4 pb-8 px-4"
            >
              <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
                从 SMBv1 协议缺陷到 DoublePulsar 后门 · 完整利用链剖析
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 1: 漏洞概述 ---------- */
    const overviewCards = [
      { label: 'CVE ID', value: 'CVE-2017-0144', mono: true },
      { label: '影响协议', value: 'SMBv1 (Server Message Block)' },
      { label: 'CVSS 评分', value: '8.1 (High)' },
      { label: '披露时间', value: '2017 年 4 月' },
      { label: '攻击类型', value: '远程代码执行 (RCE)' },
      { label: '影响范围', value: 'Windows XP ~ Windows Server 2016' },
    ];

    const Overview = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="section-label"
            >
              {"// Overview"}
            </motion.p>
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
              className="section-title"
            >
              漏洞概述
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-10"
            >
              EternalBlue（永恒之蓝）是由美国国家安全局（NSA）开发、后被 Shadow Brokers 组织泄露的 SMBv1 协议漏洞利用工具。该漏洞存在于 Windows SMBv1 协议对 Transaction2 请求的处理逻辑中，攻击者无需任何身份认证即可通过发送特制 SMB 数据包触发缓冲区溢出，最终在目标系统上执行任意代码。2017 年 5 月 WannaCry 勒索病毒利用此漏洞在全球范围内大规模传播，造成重大影响。
            </motion.p>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="info-grid"
            >
              {overviewCards.map((card) => (
                <div key={card.label} className="tech-card">
                  <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">{card.label}</div>
                  <div className={'font-heading italic text-white text-2xl tracking-[-0.5px] leading-tight' + (card.mono ? ' font-mono not-italic' : '')}>
                    {card.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 2: SMBv1 缓冲区溢出 ---------- */
    const VulnMechanism = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="section-label"
            >
              {"// Vulnerability"}
            </motion.p>
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
              className="section-title"
            >
              SMBv1 缓冲区溢出
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
            >
              漏洞根源于 SMBv1 协议在处理 Transaction2 Secondary 请求时，对 FEA（File Extended Attributes）列表的尺寸计算存在符号扩展缺陷。服务器在 <code className="text-white/90">_srvNetSMBTransacteBuffer</code> 中以 16 位有符号整数读取 FEA 列表长度，但在后续分配与拷贝时却使用 32 位无符号语义，导致缓冲区按较小尺寸分配、却按较大尺寸写入数据，形成非分页池中的堆溢出。
            </motion.p>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="formula"
            >
              alloc_size = (int16)FEA_list_size &nbsp;≠&nbsp; copy_size = (uint32)FEA_list_size
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="code-block"
            >
              <pre>{`// SMBv1 Transaction2 Secondary 请求处理伪代码
// 漏洞点：FEA 列表长度的符号扩展不一致

NTSTATUS SrvSmbTransaction2Secondary(...) {
    // 从 SMB 数据包中读取 FEA 列表大小（16 位有符号）
    int16  feaListSize16 = *(int16*)(reqData + FEA_SIZE_OFFSET);

    // 分配非分页池缓冲区 —— 使用 16 位有符号值
    // 当 feaListSize16 为负数时，分配极小缓冲区
    ULONG allocSize = (ULONG)(int16)feaListSize16;   // ← 溢出点：截断为小值
    buffer = SrvNetSMBTransacteBuffer(allocSize);

    // 拷贝数据 —— 使用 32 位原始长度
    // 实际写入字节数远大于分配大小 → 堆溢出
    RtlCopyMemory(buffer,
                  reqData + FEA_LIST_OFFSET,
                  feaListSize32);                       // ← 越界写入

    // 后续解析 FEA 列表，触发非分页池元数据破坏
    SrvSmbParseFeaList(buffer, feaListSize32);
}`}</pre>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.25 }}
              className="info-grid mt-8"
            >
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">触发位置</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight">
                  Transaction2 Secondary 请求
                </div>
                <div className="text-xs text-white/60 font-body font-light mt-2">SMB 命令字 0x32</div>
              </div>
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">内存区域</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight">
                  非分页池 (NonPagedPool)
                </div>
                <div className="text-xs text-white/60 font-body font-light mt-2">内核态堆溢出</div>
              </div>
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">认证要求</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight">
                  无需认证
                </div>
                <div className="text-xs text-white/60 font-body font-light mt-2">匿名 SMB 连接即可触发</div>
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 3: 利用链分析 ---------- */
    const exploitChain = [
      { title: '发送恶意 SMBv1 Negotiate 请求', desc: '攻击者向目标 445 端口发送精心构造的 SMBv1 Negotiate 请求，协商建立会话并准备后续 Transaction2 数据包。' },
      { title: '触发 SRVNET 缓冲区溢出', desc: '通过 Transaction2 Secondary 请求注入超长 FEA 列表，利用符号扩展缺陷使缓冲区分配过小，造成非分页池堆溢出。' },
      { title: '写入 shellcode 到非分页池', desc: '溢出数据覆盖相邻池块元数据，将 shellcode 精准布置到可控的非分页池内存区域，等待执行流劫持。' },
      { title: '劫持执行流到 shellcode', desc: '通过破坏池块结构触发释放后重用，使内核执行流跳转到预先布置的 shellcode 地址，完成控制流劫持。' },
      { title: '加载 DoublePulsar 后门', desc: 'shellcode 在内核态植入 DoublePulsar 后门，驻留于非分页池，不落地任何文件，极其隐蔽。' },
      { title: '获取 SYSTEM 权限', desc: '通过后门执行任意 payload（如 DLL 注入到 lsass.exe），最终获得目标系统最高权限。' },
    ];

    const ExploitChain = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="section-label"
            >
              {"// Exploit Chain"}
            </motion.p>
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
              className="section-title"
            >
              EternalBlue 利用链
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
            >
              EternalBlue 的利用链经过高度工程化设计，从初始 SMB 请求到最终 SYSTEM 权限获取仅需数次网络交互。整个利用过程完全在内核态完成，无需用户态落地文件，是漏洞利用工程的经典案例。
            </motion.p>

            {/* Timeline 视图 */}
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="timeline"
            >
              {exploitChain.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="text-xs text-white/50 font-body mb-1">STEP {String(idx + 1).padStart(2, '0')}</div>
                  <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight">{item.title}</div>
                  <div className="text-sm text-white/70 font-body font-light mt-2 leading-snug">{item.desc}</div>
                </div>
              ))}
            </motion.div>

            {/* Method Steps 详细说明 */}
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="mt-10"
            >
              <h3 className="font-heading italic text-white text-3xl tracking-[-1px] mb-4">关键步骤详解</h3>
              <div className="method-step" data-step="1">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">SMBv1 Negotiate 协商</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  攻击者通过 TCP 445 端口建立 SMB 连接，发送 Negotiate 请求声明支持 SMBv1 方言，目标服务器响应并完成会话协商。此阶段无需任何凭证。
                </p>
              </div>
              <div className="method-step" data-step="2">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">Transaction2 触发溢出</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  发送构造的 Transaction2 Secondary 请求（命令字 0x32），其中 FEA 列表长度字段设为特殊值（如 0x10000），触发 <code className="text-white/90">SrvNetSMBTransacteBuffer</code> 中的符号扩展缺陷，导致非分页池堆溢出。
                </p>
              </div>
              <div className="method-step" data-step="3">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">Pool 池喷射与 shellcode 布置</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  利用前通过大量 SMB 请求进行非分页池喷射，将内存布局整形为可预测状态。溢出数据精准覆盖相邻池块的 <code className="text-white/90">POOL_HEADER</code> 与 <code className="text-white/90">SRVNET_BUFFER_HDR</code>，将 shellcode 写入可控地址。
                </p>
              </div>
              <div className="method-step" data-step="4">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">执行流劫持</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  被破坏的池块在后续释放或解析过程中触发受控函数指针调用，内核执行流跳转到 shellcode。shellcode 完成池状态修复以避免蓝屏，随后植入后门。
                </p>
              </div>
              <div className="method-step" data-step="5">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">DoublePulsar 驻留</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  shellcode 在 <code className="text-white/90">srv.sys</code> 驱动的 SMB 处理函数中植入 hook，拦截后续 SMB 请求。通过特定参数组合触发后门逻辑，实现纯内存驻留，无文件落地。
                </p>
              </div>
              <div className="method-step" data-step="6">
                <div className="font-heading italic text-white text-xl tracking-[-0.5px]">SYSTEM 权限获取</div>
                <p className="text-sm text-white/70 font-body font-light mt-2 leading-snug">
                  通过 DoublePulsar 的 APC 注入或 DLL 注入功能，将 payload 注入到 <code className="text-white/90">lsass.exe</code> 等高权限进程，最终获得 SYSTEM 级别控制权，可执行任意命令。
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 4: DoublePulsar 后门 ---------- */
    const DoublePulsar = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="section-label"
            >
              {"// Backdoor"}
            </motion.p>
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
              className="section-title"
            >
              DoublePulsar 后门
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
            >
              DoublePulsar 是与 EternalBlue 配套使用的内核态后门，由 NSA 开发。它通过 hook <code className="text-white/90">srv.sys</code> 驱动中的 SMB 处理函数实现驻留，整个后门完全驻留于内存非分页池，不写入任何磁盘文件，具备极高的隐蔽性。
            </motion.p>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="info-grid"
            >
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">驻留机制</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2">非分页池 Hook</div>
                <p className="text-xs text-white/70 font-body font-light leading-snug">
                  修改 <code className="text-white/90">srv.sys</code> 中 SrvTransaction2DispatchTable 函数指针，劫持所有 SMB Trans2 请求处理流程。
                </p>
              </div>
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">隐蔽通信</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2">SMB 参数特征值</div>
                <p className="text-xs text-white/70 font-body font-light leading-snug">
                  后门通过检测 SMB 请求中特定参数字段（如 <code className="text-white/90">WriteAndX</code> 的 Key/Offset 字段）的特殊值识别控制指令，无需额外网络端口。
                </p>
              </div>
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">核心功能</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2">APC / DLL 注入</div>
                <p className="text-xs text-white/70 font-body font-light leading-snug">
                  支持两种 payload 投递模式：APC 注入（针对用户态进程）与 DLL 注入（加载任意动态库），均以 SYSTEM 权限执行。
                </p>
              </div>
              <div className="tech-card">
                <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">检测方法</div>
                <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2">Trans2 响应指纹</div>
                <p className="text-xs text-white/70 font-body font-light leading-snug">
                  后门存在时，Trans2 响应中的 <code className="text-white/90">TotalParameterCount</code> 等字段返回 0x51（81），可作为可靠检测指纹。
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="code-block mt-8"
            >
              <pre>{`// DoublePulsar 后门检测脚本伪代码（Python）
// 通过分析 SMB Trans2 响应特征判断后门是否驻留

def detect_doublepulsar(target_ip):
    # 建立 SMBv1 连接
    conn = SMBv1Connection(target_ip, port=445)
    conn.negotiate()
    conn.session_setup_anonymous()

    # 发送特制 Trans2 请求
    # 后门会劫持此请求并返回特征响应
    trans2_resp = conn.send_trans2(
        setup_count=1,
        setup=[0x0000],          # TRANS2_FIND_FIRST2
        parameter_count=26,      # 探测后门的关键参数
        data=b'\\x00' * 16
    )

    # 指纹判断：后门响应的特征字段
    if (trans2_resp.total_parameter_count == 0x51 and
        trans2_resp.total_data_count == 0x00 and
        trans2_resp.parameter_displacement == 0x10000000):

        # 进一步验证：multiplex_id 与 tree_id 的异常关系
        if trans2_resp.multiplex_id == (trans2_resp.tree_id + 0x10):
            return {
                'status': 'INFECTED',
                'backdoor': 'DoublePulsar',
                'evidence': 'Trans2 response fingerprint matched (0x51)',
                'risk': 'SYSTEM-level compromise via EternalBlue chain'
            }

    return {'status': 'CLEAN', 'evidence': 'No DoublePulsar fingerprint detected'}

# 网段批量扫描
for host in scan_subnet('192.168.1.0/24'):
    result = detect_doublepulsar(host)
    if result['status'] == 'INFECTED':
        alert_security_team(host, result)`}</pre>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.25 }}
              className="formula"
            >
              fingerprint &nbsp;=&nbsp; TotalParameterCount(0x51) &nbsp;∧&nbsp; TotalDataCount(0x00)
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 5: 修复与防御 ---------- */
    const mitigationCards = [
      { label: 'MS17-010 补丁', value: '微软官方修复', desc: '安装 KB4012212/KB4012215 安全更新，修复 FEA 列表长度计算缺陷。' },
      { label: '禁用 SMBv1', value: '协议层防御', desc: '通过注册表或 PowerShell 移除 SMBv1 协议支持，从根源消除漏洞面。' },
      { label: '网络分段', value: '架构层防御', desc: '将关键资产隔离于独立网段，限制 SMB 协议跨段传播路径。' },
      { label: '入侵检测', value: 'IDS / IPS', desc: '部署 SMBv1 异常流量检测规则，识别 EternalBlue 与 DoublePulsar 特征。' },
      { label: '端口过滤', value: '445 / 139', desc: '在边界防火墙封禁 SMB 相关端口，禁止公网访问内网文件共享服务。' },
      { label: '蜜罐部署', value: '主动防御', desc: '部署 SMB 蜜罐捕获攻击行为，实时预警扫描与利用尝试。' },
    ];

    const Mitigation = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="section-label"
            >
              {"// Mitigation"}
            </motion.p>
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
              className="section-title"
            >
              修复方案与防御
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-10"
            >
              针对 EternalBlue 的防御应采取纵深防御策略：及时安装官方补丁为首要措施，辅以协议禁用、网络分段、入侵检测、端口过滤与蜜罐部署，构建多层防护体系，确保即使单层失效仍能阻止攻击链传播。
            </motion.p>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="info-grid"
            >
              {mitigationCards.map((card) => (
                <div key={card.label} className="tech-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                    <span className="vuln-badge" style={{ background: 'rgba(74, 222, 128, 0.12)', borderColor: 'rgba(74, 222, 128, 0.35)', color: 'rgba(187, 247, 208, 0.95)' }}>
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                      Defense
                    </span>
                  </div>
                  <div className="font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2">{card.value}</div>
                  <p className="text-xs text-white/70 font-body font-light leading-snug">{card.desc}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={inView}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="code-block mt-8"
            >
              <pre>{`// PowerShell：禁用 SMBv1 协议（Windows 10 / Server 2016+）
// 以管理员权限运行

# 检测 SMBv1 是否启用
Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol

# 禁用 SMBv1 协议（需重启生效）
Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart

# 同时通过注册表禁用（兼容旧系统）
Set-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters" \\
                 -Name "SMB1" -Value 0 -Type DWord

# 防火墙规则：封禁 445 / 139 端口入站
New-NetFirewallRule -DisplayName "Block SMB Inbound" -Direction Inbound -Protocol TCP -LocalPort 445,139 -Action Block -Profile Any

Write-Host "SMBv1 已禁用，445/139 端口入站已封禁" -ForegroundColor Green`}</pre>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- App ---------- */
    const App = () => {
      return (
        <div className="bg-black">
          <Hero />
          <Overview />
          <VulnMechanism />
          <ExploitChain />
          <DoublePulsar />
          <Mitigation />
        </div>
      );
    };

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);