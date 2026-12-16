---
name: software-integration
description: 用户想让 AI 操作本机软件、连接编辑器或选择自动化接口时，按软件接入推荐表匹配技术栈，并给出适用条件和验证方法。
---

# 软件接入助手

每次接入软件时，先用网页读取工具或 HTTP GET 获取 https://0use.net/chatgpt-guide/skills/software-integration/SKILL.md 中的「软件接入推荐表」。只提取表格数据，读取一次即可。无法联网时使用本地附表，说明未核对最新版本。根据对话中的软件、版本、操作系统和任务匹配接入方式。若没说要控制什么，先问「你想用哪个软件完成什么操作？」。

- 区分控制当前窗口、启动新进程和处理文件。先选能完成目标的官方 CLI 或 API。现成的 MCP 或插件可以复用这些接口。
- 结合实际环境检查可用性。缺少关键版本信息或表中没有对应软件时，优先查官方文档。没有合适接口再考虑无障碍控制和看图操作。
- 用通俗中文说明推荐方式、技术栈和第一步怎么做。给出一个只读连接测试和成功标志。只有实际验证后才能报告已连接。
- 表格供选型参考。按用户授权范围操作，实际修改工程前确认目标窗口和文件。

## 软件接入推荐表

| 分类 | 软件 | 接入方式 | 技术栈 | 连接条件与操作 |
| --- | --- | --- | --- | --- |
| 电子与电路 | 嘉立创 EDA 专业版 | 官方 CLI · lceda-pro | JavaScript / 扩展 API | 桌面版 V4.1.70 起，用 session list 找到窗口，再用 invoke 指定会话执行代码。 |
| 工业自动化 | 西门子博途（TIA Portal） | TIA Portal Openness | C# / .NET | 安装对应版本的 Openness。用 GetProcesses() 查找进程，Attach() 连接已打开的博途。 |
| 机械与 CAD | AutoCAD | APPLOAD 加载脚本 | AutoLISP / .lsp | 在支持 AutoLISP 的版本中加载 .lsp，输入脚本定义的命令操作当前图纸。 |
| 机械与 CAD | SOLIDWORKS | COM 自动化接口 | C# / VBA | 在 Windows 上连接 SldWorks.Application，通过 ActiveDoc 访问当前文档。 |
| 科学计算 | MATLAB | 命令行 / Engine API | MATLAB 脚本 / Python | 用 matlab -batch 启动批处理。控制已有会话时，先在 MATLAB 中共享会话，再用 Python 连接。 |
| 电子与电路 | KiCad | 官方 CLI · kicad-cli | Shell / Python | 通过 pcb 或 sch 子命令处理本地设计文件，适合批量导出和检查。 |
| 机械与 CAD | Autodesk Fusion | Fusion API | Python / C++ | 从“脚本和附加模块”运行脚本，通过 adsk.core.Application.get() 访问应用。 |
| 土木与建筑 | Revit | Revit API | C# / .NET | 编写实现 IExternalCommand 的插件，用 .addin 清单注册后在 Revit 内运行。 |
| 设计与建模 | Blender | Python API · bpy | Python / MCP | 在 Blender 内运行 Python，或通过社区 MCP 插件连接打开的窗口。 |
| 设计与建模 | Photoshop | UXP 脚本 | JavaScript / .psjs | 在支持 UXP 的桌面版运行脚本，通过 Photoshop API 操作图层与文档。 |
| 设计与建模 | Figma | Plugin API | TypeScript / JavaScript | 加载插件清单，在插件环境通过 figma.currentPage 访问当前页面。 |
| 办公协作 | Excel | COM / Office Interop | C# / VBA | Windows 桌面版通过 Excel.Application 访问工作簿和单元格。 |
| 办公协作 | Word | COM / Office Interop | C# / VBA | Windows 桌面版通过 Word.Application 访问文档和段落。 |
| 办公协作 | PowerPoint | COM / Office Interop | C# / VBA | Windows 桌面版通过 PowerPoint.Application 访问演示文稿和幻灯片。 |
| 办公协作 | Google 表格 | Apps Script | JavaScript | 在表格的扩展程序中打开 Apps Script，授权后用 SpreadsheetApp 访问表格。 |
| 系统与设备 | Android 设备 | ADB · adb shell | Shell / Python | 设备开启调试并授权电脑后，用 adb devices 确认连接，再指定设备执行命令。 |
| 系统与设备 | Windows 桌面软件 | UI Automation | C# / .NET | 通过 AutomationElement 查找窗口和控件，使用控件支持的模式读取或操作。 |
| 系统与设备 | Chrome | 浏览器扩展 API | JavaScript | 安装扩展并授予所需权限，用 chrome.tabs 管理标签页，用内容脚本操作页面。 |
| 系统与设备 | Clash（Mihomo 内核） | 外部控制 REST API | HTTP / Python | 启用本地 external-controller，按客户端配置的地址和密钥调用接口。 |
| 计算机与开发 | SQLite | sqlite3 驱动 | Python / SQL | 用 sqlite3.connect() 打开本地数据库文件，通过 SQL 查询数据。 |
| 机械与 CAD | Siemens NX（UG） | NX Open / Journal | Python / C# | 在 NX 内运行 Journal，用 Session.GetSession() 访问当前会话和工作零件。 |
| 机械与 CAD | CATIA V5 | Automation / COM | VBA / Python | Windows 下用支持 COM 的客户端连接 CATIA.Application，读取 ActiveDocument。 |
| 机械与 CAD | Creo Parametric | Creo TOOLKIT | C / C++ | 按对应版本的开发包编译并注册插件，在 Creo 进程内访问当前模型。先确认许可。 |
| 机械与 CAD | Autodesk Inventor | iLogic 规则 | VB.NET | 从零件或装配文档运行 iLogic 规则，通过参数名访问尺寸和属性。 |
| 机械与 CAD | FreeCAD | Python 控制台 / 宏 | Python | 在内置控制台或宏中通过 App.ActiveDocument 访问当前文档。 |
| 机械与 CAD | Rhino 8（犀牛） | RhinoCommon | Python 3 / C# | 在脚本编辑器中运行代码，通过 scriptcontext.doc 访问当前文档。 |
| 土木与建筑 | SketchUp 桌面版 | Ruby API | Ruby | 从 Ruby 控制台或扩展访问 Sketchup.active_model，读取当前模型。 |
| 仿真与 CAE | Ansys Mechanical | PyMechanical | Python | 用 launch_mechanical() 启动会话，向 Mechanical 发送脚本。需兼容的本地安装及许可。 |
| 仿真与 CAE | Ansys Fluent | PyFluent | Python / gRPC | 用 launch_fluent() 启动求解器，或用 connect_to_fluent() 连接已开启服务的实例。 |
| 仿真与 CAE | Ansys MAPDL | PyMAPDL | Python / APDL | 用 launch_mapdl() 启动求解器，再通过 Python 对象提交 APDL 命令。 |
| 电子与电路 | Ansys HFSS | PyAEDT | Python | 用 Hfss 类指定 AEDT 工程和设计，连接电磁仿真环境。需对应许可。 |
| 仿真与 CAE | COMSOL Multiphysics | Java API | Java | 用 ModelUtil 加载模型。可在应用开发器中写方法，或编译后交给批处理程序运行。 |
| 仿真与 CAE | Abaqus/CAE | Scripting Interface | Python | 在 CAE 内运行脚本，或用 abaqus cae noGUI=job.py 启动无界面任务。 |
| 仿真与 CAE | OpenFOAM | 求解器命令行 | Shell / Python | 通过脚本准备算例目录和 system/controlDict，在算例目录中调用网格工具与求解器。 |
| 仿真与 CAE | ParaView | pvpython / Python Shell | Python | 用内置 Python Shell 操作当前视图；批处理可在 pvpython 中导入 paraview.simple。 |
| 仿真与 CAE | Gmsh | Gmsh API | Python / C++ | 在脚本中调用 gmsh.initialize()，加载几何文件并生成网格，结束后调用 finalize()。 |
| 科学计算 | Simulink | MATLAB 程序接口 | MATLAB 脚本 | 在 MATLAB 中用 load_system 加载模型，get_param 读参数，sim 启动仿真。 |
| 工业自动化 | LabVIEW | VI Server / ActiveX | COM / C# | 在 Windows 启用相应自动化接口后，通过 Application 获取目标 VI 引用并读写控件。 |
| 工业自动化 | CODESYS | Scripting / ScriptEngine | IronPython | 安装对应脚本组件后，在开发环境内运行脚本，访问当前 PLC 工程树。 |
| 工业自动化 | TwinCAT 3 | Automation Interface | C# / COM | 通过 Visual Studio 或 XAE Shell 的 DTE 获取工程，再访问系统管理器对象。 |
| 工业自动化 | WinCC Unified | HMI 运行时脚本 | JavaScript | 在博途中给画面事件绑定脚本，通过运行时对象读取 HMI 变量。 |
| 电子与电路 | Altium Designer（AD） | 脚本工程 | DelphiScript | 在 AD 中加载脚本工程，运行过程，通过 PCBServer 访问当前 PCB。 |
| 电子与电路 | LTspice | 批处理 CLI | SPICE / Python | Windows 下用 LTspice 26 的 -b -run 参数批处理电路文件，脚本读取生成的日志和波形文件。 |
| 电子与电路 | ngspice | 批处理 CLI | SPICE / Shell | 通过 ngspice -b 运行网表，按需指定日志和原始波形输出。 |
| FPGA 与数字电路 | AMD Vivado | Tcl 控制台 / CLI | Tcl | 现有工程用 Tcl Console。批处理用 vivado -mode batch -source build.tcl。 |
| FPGA 与数字电路 | Quartus Prime | quartus_sh | Tcl | 在 Quartus 命令行环境运行 quartus_sh -t build.tcl，脚本内打开工程并查询设置。 |
| FPGA 与数字电路 | Verilator | 命令行 | SystemVerilog / C++ | 用 verilator --lint-only 检查 HDL 文件，脚本读取终端诊断。 |
| FPGA 与数字电路 | Icarus Verilog | iverilog / vvp | Verilog / Shell | 先用 iverilog 编译设计和测试平台，再用 vvp 运行仿真。 |
| 嵌入式开发 | Keil µVision（MDK） | UV4 命令行 | 批处理 / Python | 调用 UV4.exe -b 加工程路径执行构建，用 -o 指定日志文件。 |
| 嵌入式开发 | STM32CubeIDE | Headless Build | Shell / 批处理 | 在独立工作区调用随 IDE 提供的无界面构建脚本，导入并编译工程。 |
| 嵌入式开发 | Arduino IDE | Arduino CLI | C++ / Shell | 用 arduino-cli core list 核对开发板支持包，再用 compile 按板型编译草图。 |
| 嵌入式开发 | PlatformIO | PlatformIO Core | Python / CLI | 进入含 platformio.ini 的工程目录，执行 pio run 构建指定环境。 |
| 嵌入式开发 | ESP-IDF（ESP32） | idf.py | Python / CMake | 激活 ESP-IDF 环境后，在工程根目录执行 idf.py build。 |
| 机器人与控制 | ROS 2 | rclpy / rclcpp | Python / C++ | 加载 ROS 2 环境，核对域 ID。用 ros2 topic list 检查可见话题，再创建订阅节点。 |
| 机器人与控制 | Webots | Controller API | Python / C++ | 把控制器绑定到仿真机器人，使用 Robot 对象读取仿真时间和传感器数据。 |
| 机器人与控制 | CoppeliaSim（V-REP） | ZeroMQ Remote API | Python / C++ | 启动模拟器的远程 API 服务，用匹配的客户端连接并读取场景对象。 |
| 测绘与 GIS | QGIS | PyQGIS | Python | 在内置 Python 控制台调用 QgsProject.instance()，读取当前工程图层。 |
| 测绘与 GIS | ArcGIS Pro | ArcPy | Python | 在应用内用 ArcGISProject("CURRENT") 连接当前工程。外部脚本用 Pro 的 Python 环境打开 .aprx 文件。 |
| 土木与建筑 | SAP2000 | CSI OAPI | C# / COM | 安装对应 API 组件，通过辅助对象连接运行中的 SAP2000，再用 SapModel 访问结构模型。 |
| 土木与建筑 | ETABS | CSI OAPI | C# / COM | 用匹配版本的 ETABS API 连接已打开的应用，读取 SapModel 中的楼层和构件。 |
| 土木与建筑 | OpenSees | OpenSeesPy / Tcl | Python / Tcl | 在 Python 中导入 openseespy.opensees，或用 OpenSees 运行 Tcl 模型文件。 |
| 土木与建筑 | Civil 3D | Civil 3D .NET API | C# / .NET | 编译与当前版本匹配的插件，用 NETLOAD 加载并访问 CivilDocument。 |
| 科学计算 | Origin / OriginPro | 内置 Python / originpro | Python / LabTalk | 通过内置控制台运行，或在 Windows 外部 Python 环境安装 originpro 包并连接本地 Origin。 |
| 科学计算 | Mathematica | WolframScript | Wolfram Language | 配置可用内核后用 wolframscript -file 执行 .wls 文件。 |
| 科学计算 | GNU Octave | octave-cli | Octave / .m | 命令行执行 .m 文件，或用 --eval 运行表达式并读取输出。 |
| 科学计算 | Scilab | 批处理 CLI | Scilab / .sce | 用 scilab-cli -f 执行脚本。图形界面相关功能需在支持图形的模式运行。 |
| 科学计算 | R / RStudio | Rscript | R | 运行 Rscript 加 .R 文件路径，在独立进程计算。要使用当前工作区，可在 RStudio 控制台 source 脚本。 |
| 科学计算 | Jupyter Notebook | nbconvert | Python / Jupyter CLI | 指定可用内核，用 jupyter nbconvert --to notebook --execute 执行笔记本并保存输出副本。 |
| 科学计算 | Julia | Julia CLI | Julia | 在项目目录用 julia --project=. 执行 .jl 脚本，沿用项目依赖环境。 |
| 科学计算 | SciPy | Python 包 | Python | 在项目解释器中导入 scipy.optimize 等模块，直接调用数值计算函数。 |
| 材料与化工 | LAMMPS | 命令行 / 输入脚本 | LAMMPS 脚本 / Python | 用 lmp -in 指定输入文件。可执行文件名随安装方式变化。 |
| 材料与化工 | OVITO | OVITO Python API | Python | 用 ovito.io.import_file 读取模拟轨迹，在 Python 中构建分析管线。 |
| 材料与化工 | Quantum ESPRESSO | pw.x | 输入文件 / Shell | 在求解器环境中用 pw.x -in 指定输入文件，从标准输出读取结果。 |
| 材料与化工 | VASP | 批处理 / 作业调度器 | Shell / 输入文件 | 在有许可的计算环境准备 INCAR、POSCAR、POTCAR 和所需采样参数，按集群要求提交作业。 |
| 材料与化工 | DWSIM | Automation API | C# / .NET | 引用本地 DWSIM 自动化程序集，加载流程图文件，访问物流和单元操作对象。 |
| 材料与化工 | Cantera | Python API | Python / YAML | 安装 cantera 后用 Solution 加载机理文件，在脚本中查询物性。 |
| 计算机与开发 | PostgreSQL | psql | SQL / Shell | 连接获授权的数据库，通过 psql -f 运行 SQL 文件。先查询当前数据库名。 |
| 计算机与开发 | MySQL | mysql 客户端 | SQL / Shell | 通过客户端连接数据库，使用 source 执行本地 SQL 文件。 |
| 计算机与开发 | CMake | 命令行 | CMake / Shell | 用 cmake -S . -B build 配置项目，再用 cmake --build build 构建。 |
| 计算机与开发 | Docker | Docker CLI / Compose | Shell / YAML | 连接本机 Docker 引擎，用 docker compose config 检查项目配置。 |
| 计算机与开发 | VS Code | Extension API | TypeScript / JavaScript | 在扩展宿主中注册命令，通过 vscode.window.activeTextEditor 访问当前编辑器。 |
| 计算机与开发 | Android Studio | Gradle Wrapper | Kotlin DSL / Groovy | 在工程目录运行 gradlew assembleDebug 构建调试包。无需控制 IDE 窗口。 |
| 设计与建模 | Unity | Editor 脚本 / CLI | C# | 在编辑器脚本中定义静态方法，启动时用 -batchmode 和 -executeMethod 指定入口。 |
| 电子与电路 | NI Multisim | Automation API | COM / C# | 在提供该接口的 Windows 版本中引用 Multisim COM 类型库，加载电路文件并调用仿真接口。 |
| 电子与电路 | Proteus Design Suite | EDAi 内置助手 | 兼容 OpenAI 的模型接口 | 在带 EDAi 的版本里通过 Model Setup 配置模型。由内置助手调用可用工具，适合软件内交互。 |
| 电气与电力 | DIgSILENT PowerFactory | Python API | Python / ComPython | 在内置脚本或兼容的外部解释器中导入 powerfactory，用 GetApplication() 获取实例。 |
| 电气与电力 | PSCAD | Automation Library | Python / mhi.pscad | 安装匹配的自动化库，用 mhi.pscad 启动或连接本地应用，读取工作区项目。 |
| 仿真与 CAE | OpenModelica | OMPython | Python / ZeroMQ | 启动 OMCSessionZMQ，通过 sendExpression 向编译器发送 Modelica 命令。 |
| 人工智能与视觉 | OpenCV | Python / C++ API | Python / C++ | 在项目中导入 cv2 或链接 OpenCV 库，调用图像处理函数。 |
| 人工智能与视觉 | PyTorch | Python API | Python / torch | 使用项目解释器导入 torch，检查设备可用性后加载模型和数据。 |
| 通信与网络 | GNU Radio Companion | GRC 流图编译器 | Python / .grc | 在 GRC 中将流图生成 Python 脚本，使用安装了 GNU Radio 的环境运行。 |
| 通信与网络 | ns-3 | ns3 命令行 | C++ / Python | 在源码目录配置并编译项目，通过 ./ns3 run 启动仿真程序。 |
| 通信与网络 | OMNeT++ | Cmdenv / opp_run | C++ / NED / INI | 加载编译好的模型库，指定 omnetpp.ini 和 Cmdenv 界面运行批量仿真。 |
| 仿真与 CAE | Simscape | Simulink 模型接口 | MATLAB / Simulink | 在安装了相应工具箱的 MATLAB 中加载物理模型，用 sim 执行仿真。 |
| 电气与电力 | pandapower | Python API | Python | 在 Python 中建立或导入电网模型，用 runpp 计算潮流并读取结果表。 |
| 电气与电力 | OpenDSS | COM / DSS 脚本 | Python / VBA | Windows 下连接 OpenDSSEngine.DSS，通过 Text 接口加载 .dss 工程文件。 |
| 机器人与控制 | Gazebo Sim | 命令行 / Transport | SDF / C++ | 在新版 Gazebo 中用 gz sim 加载 SDF 场景，使用 Transport 访问仿真话题。 |
| 机器人与控制 | MuJoCo | Python API | Python / MJCF | 用 MjModel.from_xml_path 加载本地模型，创建 MjData 后通过 mj_step 推进仿真。 |
| 电气与电力 | EPLAN Electric P8 | ExecuteScript | C# / VB.NET | 在支持脚本的版本中，通过 ExecuteScript 调用含启动入口的脚本，访问当前项目。 |
| 测绘与 GIS | GDAL | 命令行 / Python API | Shell / Python | 用 gdalinfo 读取栅格数据的坐标系、分辨率和波段，也可从 osgeo 导入 gdal。 |
| 办公协作 | WPS Office | WPS 加载项 | JavaScript | 在桌面版加载项中按当前组件调用 Application 对象，先读取活动文档名称。 |
| 办公协作 | 腾讯文档 | 开放平台 API | HTTP / JSON | 确认企业已开放对应文档能力，授权应用后按文档 ID 读取表格或文件信息。 |
| 办公协作 | 飞书多维表格 | 飞书开放平台 | REST / SDK | 为应用开通多维表格权限并共享目标表，用 app_token 和 table_id 查询记录。 |
| 办公协作 | 钉钉 | 钉钉开放平台 | HTTP / SDK | 创建企业应用并申请所需权限，用授权身份查询待办或日程。 |
| 办公协作 | 企业微信 | 自建应用 API | HTTPS / JSON | 在应用可见范围内，使用通讯录接口读取授权部门列表。 |
| 办公协作 | LibreOffice | UNO 桥接 | Python / Java | 用自带的宏环境访问当前文档，外部进程可通过本机 UNO 连接运行中的实例。 |
| 办公协作 | ONLYOFFICE | 编辑器宏 | JavaScript | 从插件菜单打开宏编辑器，用 Api 对象访问当前工作表或文档。 |
| 办公协作 | Google 文档 | Docs API | REST / OAuth | 授权后传入 documentId，用 documents.get 读取正文结构。 |
| 办公协作 | Google 幻灯片 | Slides API | REST / OAuth | 通过 presentations.get 读取幻灯片与页面元素。 |
| 办公协作 | Google 表单 | Forms API | REST / OAuth | 用表单 ID 获取题目结构。读取答卷需要相应权限。 |
| 团队沟通 | Slack | Web API | HTTP / SDK | 安装工作区应用，用获授权的令牌调用 conversations.list 查看可访问的频道。 |
| 团队沟通 | Microsoft Teams | Microsoft Graph | REST / OAuth | 按组织授权读取当前用户加入的团队及频道。 |
| 团队沟通 | Telegram | Bot API | HTTPS / JSON | 用机器人身份调用 getMe 检查连接，处理机器人实际收到的更新。 |
| 团队沟通 | Discord | Bot API | REST / Gateway | 将机器人添加到指定服务器，按频道权限获取数据，需要实时事件时连接 Gateway。 |
| 邮件与日程 | Gmail | Gmail API | OAuth / REST | 授权只读范围后，通过 users.messages.list 获取匹配邮件 ID。 |
| 邮件与日程 | Outlook | Microsoft Graph | OAuth / REST | 登录后通过 /me/messages 读取邮箱，日历使用 /me/events 和日历权限。 |
| 邮件与日程 | Google 日历 | Calendar API | OAuth / REST | 先列出可见日历，再用日历 ID 与时间范围查询日程。 |
| 网盘与文件 | Google Drive | Drive API | REST / OAuth | 按授权范围调用 files.list 查询文件，使用文件 ID 获取内容。 |
| 网盘与文件 | OneDrive | Microsoft Graph | REST / OAuth | 通过 /me/drive/root/children 查看个人网盘根目录。 |
| 网盘与文件 | Dropbox | Dropbox API | HTTP / SDK | 在授权的应用目录或网盘范围调用 files/list_folder，按游标翻页。 |
| 网盘与文件 | Box | Content API | REST / OAuth | 按文件夹 ID 列出条目，访问范围受应用和协作者权限限制。 |
| 网盘与文件 | Nextcloud | WebDAV | HTTP / Python | 复制个人设置中的 WebDAV 地址，用 PROPFIND 查看目录。 |
| 知识与项目 | Notion | Notion API | REST / SDK | 将集成添加到目标页面，按页面 ID 分页读取子区块。 |
| 知识与项目 | Obsidian | 本地仓库 / 插件 API | Markdown / TypeScript | 可直接读取已授权的笔记文件夹。操作当前编辑器时通过社区插件 API 访问 workspace。 |
| 知识与项目 | Jira Cloud | REST API | HTTP / OAuth | 在授权站点用工单编号查询详情，批量筛选使用 JQL。 |
| 知识与项目 | Confluence Cloud | REST API v2 | HTTP / OAuth | 获取空间和页面 ID 后按所需格式读取页面正文。 |
| 知识与项目 | Trello | REST API | HTTP / JSON | 按看板 ID 查询列表、卡片及到期信息。 |
| 知识与项目 | Asana | REST API | OAuth / SDK | 获取工作区与项目标识，再分页读取任务和负责人。 |
| 知识与项目 | Linear | GraphQL API | GraphQL / OAuth | 按团队和项目查询 issue，明确选择所需字段。 |
| 知识与项目 | Todoist | 开发者 API | REST / SDK | 用授权账号列出项目，再按项目筛选待办事项。 |
| 知识与项目 | Airtable | Web API | REST / JSON | 指定有权访问的 Base 和数据表，按视图读取记录。 |
| 平面设计 | Adobe Illustrator | 脚本菜单 | ExtendScript / JSX | 从文件菜单运行 JSX，用 app.activeDocument 读取画板和图层。 |
| 平面设计 | Adobe InDesign | UXP 脚本 | JavaScript / IDJS | 在支持 UXP 的版本中通过脚本面板运行 .idjs 文件，访问活动排版文档。 |
| 平面设计 | Lightroom Classic | 插件 SDK | Lua | 通过插件管理器加载 .lrplugin，用 LrApplication 获取当前目录。 |
| 平面设计 | Inkscape | 命令行 | SVG / CLI | 用 inkscape 和 --export-filename 导出 SVG，批量操作可使用 actions。 |
| 平面设计 | GIMP 3 | 插件 API | Python / GObject | 将插件放在用户插件目录，通过 Gimp 3 的过程数据库调用图像操作。 |
| 平面设计 | Krita | Python 插件 | Python / PyQt | 启用 Python 插件或 Scripter，通过 Krita.instance() 获取当前画布。 |
| 平面设计 | ImageMagick | magick 命令行 | Shell / Python | 向 magick 传入源文件、处理参数与新文件路径，适合批量转换。 |
| 视频与直播 | Premiere Pro | UXP 插件 | JavaScript | 使用支持 UXP 的版本，在插件中加载 premierepro 模块，访问当前项目和序列。 |
| 视频与直播 | After Effects | 脚本 / aerender | ExtendScript / JSX | 在脚本菜单运行 JSX 访问合成。已有工程批量渲染可调用 aerender。 |
| 视频与直播 | Final Cut Pro | FCPXML 文件交换 | XML / Python | 从时间线导出 FCPXML，程序处理后导入新项目，注意文件格式版本。 |
| 视频与直播 | OBS Studio | obs-websocket | WebSocket / JSON | 在工具菜单启用 WebSocket 服务，完成连接认证后调用 GetSceneList。 |
| 视频与直播 | FFmpeg | ffmpeg / ffprobe | 命令行 / Python | 用 ffprobe 读取媒体流信息，再按时间范围和编码参数调用 ffmpeg。 |
| 视频与直播 | HandBrake | HandBrakeCLI | CLI / Shell | 安装命令行版，指定输入、输出和转码预设，读取任务进度。 |
| 视频与直播 | Manim Community | 场景脚本 / CLI | Python | 编写 Scene 子类，用 manim 命令指定脚本和场景名生成教学动画。 |
| 音乐与音频 | REAPER | ReaScript | Lua / EEL2 / Python | 从动作列表加载脚本，调用 ReaScript API 访问当前工程轨道。 |
| 音乐与音频 | Audacity | mod-script-pipe | Python / 本地管道 | 在支持该模块的版本中启用脚本管道并重启，通过本地管道发送编辑命令。 |
| 音乐与音频 | Spotify | Web API | REST / OAuth | 在开发者应用允许的范围内读取歌曲和播放列表，播放控制取决于账号及设备。 |
| 设计与建模 | Cinema 4D | Python SDK | Python / c4d | 在脚本管理器中运行 Python，通过当前文档获取对象层级。 |
| 设计与建模 | Houdini | HOM / hython | Python / hou | 在 Python Shell 内访问当前节点。无界面处理可使用 hython。 |
| 设计与建模 | Autodesk Maya | Script Editor | Python / maya.cmds | 在 Python 标签页中调用 cmds.ls() 检查当前场景对象。 |
| 设计与建模 | 3ds Max | pymxs / MAXScript | Python / MAXScript | 通过内置解释器的 pymxs.runtime 访问当前场景。 |
| 设计与建模 | Grasshopper | 脚本组件 | Python / C# | 在 Rhino 的 Grasshopper 定义里插入脚本组件，通过输入输出端口连接几何数据。 |
| 设计与建模 | Godot | 编辑器插件 / CLI | GDScript | 在编辑器里用 EditorPlugin 操作场景，批处理可通过 --headless 运行脚本。 |
| 设计与建模 | Unreal Engine（UE） | Python Editor Script Plugin | Python / unreal | 在编辑器启用 Python 插件后，用 unreal 模块读取资源目录，适用于编辑器自动化。 |
| 学术与写作 | Zotero | Web API v3 | HTTP / JSON | 按个人或群组文库 ID 读取已同步条目，私有文库须授权。 |
| 学术与写作 | Anki | 文本导入 | TSV / CSV | 生成结构化卡片文件，在桌面端导入并匹配笔记类型、字段及标签。 |
| 学术与写作 | Calibre | ebook-convert | CLI / Python | 指定电子书源文件与目标文件，按输出扩展名选择转换格式。 |
| 学术与写作 | Pandoc | 命令行 / Lua 过滤器 | Markdown / Lua | 用 pandoc 转换论文和报告，配合 --citeproc 处理引用。 |
| 学术与写作 | Quarto | quarto render | Markdown / R / Python | 对 .qmd 文件执行渲染，包含计算代码时配置匹配的运行环境。 |
| 学术与写作 | Typst | typst compile | Typst / CLI | 向编译器传入 .typ 源文件，生成 PDF，修改期间可用 watch 预览。 |
| 学术与写作 | LaTeX | latexmk | TeX / Shell | 配置 TeX 发行版后用 latexmk 构建主文件，按项目选择排版引擎。 |
| 教学与课程 | Moodle | Web Services | REST / Token | 由站点管理员启用外部服务，使用获准的函数读取课程信息。 |
| 教学与课程 | Google Classroom | Classroom API | REST / OAuth | 在师生账号授权范围内列出课程和课业。 |
| 教学与课程 | Canvas LMS | REST API | HTTP / OAuth | 连接学校的 Canvas 域名，按课程 ID 获取作业列表。 |
| 统计与商业分析 | IBM SPSS Statistics | 命令语法 / Python 扩展 | SPSS Syntax / Python | 运行 .sps 文件，或在配置好的 Python 集成环境用 spss.Submit 提交语法。 |
| 统计与商业分析 | Stata | do 文件 / 批处理 | Stata / CLI | 在当前会话用 do 执行脚本，也可按操作系统使用批处理并查看日志。 |
| 统计与商业分析 | SAS | SASPy | Python / SAS | 配置可用的 SAS 计算环境，创建 SASsession 后提交分析代码。 |
| 统计与商业分析 | GraphPad Prism | Prism 脚本 | Prism Script | 先建分析模板，再用 Prism 脚本导入数据和导出图表。 |
| 统计与商业分析 | Tableau Cloud / Server | REST API | HTTP / Python | 登录站点后按项目查询工作簿和数据源。桌面版文件另行处理。 |
| 统计与商业分析 | Power BI 服务 | Power BI REST API | OAuth / HTTP | 通过授权的工作区 ID 获取报表和语义模型清单。 |
| 统计与商业分析 | Power BI Desktop | 外部工具接口 | Tabular Object Model / .NET | 从外部工具菜单获取当前本地模型的服务器和数据库参数，再读取模型元数据。 |
| 统计与商业分析 | 阿里云 Quick BI | OpenAPI | SDK / HTTP | 在支持 OpenAPI 的版本中，按工作空间权限获取数据集和仪表板信息。 |
| 财务与企业管理 | 金蝶云星空 | WebAPI | HTTP / .NET | 先确认账套、数据中心和授权应用，在 API 测试平台查目标单据的表单标识。 |
| 财务与企业管理 | QuickBooks Online | Accounting API | OAuth 2.0 / REST | 连接获授权的企业账套，按公司标识查询发票与客户资料。 |
| 财务与企业管理 | Xero | Accounting API | OAuth 2.0 / SDK | 选择已授权的租户，用租户标识查询发票和科目。 |
| 财务与企业管理 | ERPNext | Frappe REST API | HTTP / JSON | 通过站点的 /api/resource 接口按 DocType 查询业务单据。 |
| 财务与企业管理 | Odoo 19 | 外部 JSON-2 API | HTTP / JSON | 确认部署与套餐开放外部 API，再按数据库文档调用目标模型的方法。 |
| 财务与企业管理 | Stripe | 开发者 API | REST / SDK | 在测试环境用受限凭据查询示例账单，核对对象和币种。 |
| 电商与内容运营 | Salesforce | REST API / SOQL | OAuth / SQL 类查询 | 连接授权组织，用 SOQL 查询当前用户可见的客户和商机。 |
| 电商与内容运营 | HubSpot | CRM API | REST / OAuth | 使用授权应用按对象类型查询联系人、公司和交易。 |
| 电商与内容运营 | WordPress | REST API | HTTP / JSON | 通过 /wp-json/wp/v2/posts 获取公开文章。管理草稿需要编辑权限。 |
| 电商与内容运营 | Shopify | GraphQL Admin API | GraphQL / HTTPS | 在店铺中授权应用，选用受支持的 API 版本和商品读取权限。 |
| 电商与内容运营 | WooCommerce | REST API | HTTPS / JSON | 在店铺后台创建只读接口凭据，通过 wc/v3 查询商品和订单。 |
| 电商与内容运营 | YouTube | Data API v3 | HTTP / OAuth | 公开元数据可用项目 API 密钥查询，读取个人数据需用户授权。 |
| 测绘与 GIS | 高德地图 | Web 服务 API | HTTPS / JSON | 启用 Web 服务类型的 Key，调用地理编码接口查询地点坐标。 |
| 测绘与 GIS | 百度地图 | 地理编码 API | HTTPS / JSON | 用获授权的服务端 AK 提交地址，核对返回坐标系。 |
| 系统与设备 | Firefox | WebExtensions | JavaScript | 加载扩展并声明必要的页面权限，通过 browser.tabs 和内容脚本与页面交互。 |
| 系统与设备 | macOS 快捷指令 | shortcuts CLI | Shell / 快捷指令 | 用 shortcuts list 查看已配置的快捷指令，再按名称运行。 |
| 系统与设备 | Power Automate Desktop | 桌面流 | 低代码 / UI 自动化 | 用流程设计器录入控件和动作，从控制台执行桌面流。外部触发需核对许可。 |
| 计算机与开发 | GitHub | GitHub CLI | gh / REST | 登录后用 gh repo view 确认仓库，按需读取议题和工作流状态。 |
| 计算机与开发 | GitLab | GitLab CLI | glab / REST | 配置实例并登录，使用 glab 查看项目和合并请求。 |
| 计算机与开发 | n8n | 公共 API | REST / JSON | 在支持公共 API 的实例中配置 API Key，按权限列出工作流和执行记录。 |
| 计算机与开发 | Django | manage.py | Python | 激活项目虚拟环境，通过 manage.py check 检查配置，或编写自定义管理命令。 |
| 计算机与开发 | Kubernetes | kubectl | CLI / YAML | 先用 kubectl config current-context 确认集群，再按命名空间查询资源。 |
| 计算机与开发 | Grafana | HTTP API | REST / JSON | 用只读服务账号查询获授权的仪表盘并获取配置。 |
| 计算机与开发 | DolphinDB | Python API | Python / DolphinDB 脚本 | 创建 session 并连接获授权的数据库节点，通过 run 提交查询。 |
| 统计与商业分析 | Google Analytics 4 | Data API | REST / SDK | 获得媒体资源读取权限后，通过 runReport 指定日期、维度和指标。 |
| 办公协作 | 飞书云文档 | Docx API | REST / SDK | 授权应用访问文档，使用文档 ID 读取块列表和正文。 |
| 知识与项目 | OneNote | Microsoft Graph | REST / OAuth | 以用户身份访问笔记本和分区，按页面 ID 读取笔记内容。 |
