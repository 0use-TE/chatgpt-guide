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
