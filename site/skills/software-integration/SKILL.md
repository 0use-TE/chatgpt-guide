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

平台指表中推荐路径的运行环境。难度按首次配置估计。链接检查仅反映资料入口的访问情况，所有条目均未在目标软件中逐项实测。未列明的接口能力请查对应版本文档。

| 分类 | 软件 | 接入方式 | 技术栈 | 连接条件与操作 | 平台 | 难度 | 官方资料 | 链接检查 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 电子与电路 | 嘉立创 EDA 专业版 | 官方 CLI · lceda-pro | JavaScript / 扩展 API | 桌面版 V4.1.70 起，用 session list 找到窗口，再用 invoke 指定会话执行代码。也可用 lceda-pro --mcp 启动官方 MCP 服务。 | Windows / macOS / Linux | 入门 | https://prodocs.lceda.cn/cn/api/guide/cli.html | 可访问 |
| 工业自动化 | 西门子博途（TIA Portal） | TIA Portal Openness | C# / .NET | 安装对应版本的 Openness。用 GetProcesses() 查找进程，Attach() 连接已打开的博途。 | Windows | 进阶 | https://docs.tia.siemens.cloud/ | 可访问 |
| 机械与 CAD | AutoCAD | APPLOAD 加载脚本 | AutoLISP / .lsp | 在支持 AutoLISP 的版本中加载 .lsp，输入脚本定义的命令操作当前图纸。 | Windows / macOS / Linux | 中等 | https://help.autodesk.com/view/ACD/2025/ENU/ | 可访问 |
| 机械与 CAD | SOLIDWORKS | COM 自动化接口 | C# / VBA | 在 Windows 上连接 SldWorks.Application，通过 ActiveDoc 访问当前文档。 | Windows | 进阶 | https://help.solidworks.com/2025/English/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks.html | 待核对 |
| 科学计算 | MATLAB | 命令行 / Engine API | MATLAB 脚本 / Python | 用 matlab -batch 启动批处理。控制已有会话时，先在 MATLAB 中共享会话，再用 Python 连接。 | Windows / macOS / Linux | 进阶 | https://www.mathworks.com/help/matlab/matlab-engine-for-python.html | 可访问 |
| 电子与电路 | KiCad | 官方 CLI · kicad-cli | Shell / Python | 通过 pcb 或 sch 子命令处理本地设计文件，适合批量导出和检查。 | Windows / macOS / Linux | 入门 | https://docs.kicad.org/9.0/en/cli/cli.html | 可访问 |
| 机械与 CAD | Autodesk Fusion | Fusion API | Python / C++ | 从“脚本和附加模块”运行脚本，通过 adsk.core.Application.get() 访问应用。 | Windows / macOS | 进阶 | https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/ | 待核对 |
| 土木与建筑 | Revit | Revit API | C# / .NET | 编写实现 IExternalCommand 的插件，用 .addin 清单注册后在 Revit 内运行。 | Windows | 进阶 | https://help.autodesk.com/view/RVT/2025/ENU/ | 可访问 |
| 设计与建模 | Blender | Python API · bpy | Python / MCP | 在 Blender 内运行 Python，或通过社区 MCP 插件连接打开的窗口。 | Windows / macOS / Linux | 中等 | https://docs.blender.org/api/current/ | 可访问 |
| 设计与建模 | Photoshop | UXP 脚本 | JavaScript / .psjs | 在支持 UXP 的桌面版运行脚本，通过 Photoshop API 操作图层与文档。 | Windows / macOS | 中等 | https://developer.adobe.com/photoshop/ | 可访问 |
| 设计与建模 | Figma | Plugin API | TypeScript / JavaScript | 加载插件清单，在插件环境通过 figma.currentPage 访问当前页面。另有官方 MCP 服务。 | Web / 云端 | 中等 | https://developers.figma.com/docs/plugins/ | 可访问 |
| 办公协作 | Excel | COM / Office Interop | C# / VBA | Windows 桌面版通过 Excel.Application 访问工作簿和单元格。 | Windows | 进阶 | https://learn.microsoft.com/en-us/office/vba/api/Excel.Application%28object%29 | 可访问 |
| 办公协作 | Word | COM / Office Interop | C# / VBA | Windows 桌面版通过 Word.Application 访问文档和段落。 | Windows | 进阶 | https://learn.microsoft.com/en-us/office/vba/api/word.application | 可访问 |
| 办公协作 | PowerPoint | COM / Office Interop | C# / VBA | Windows 桌面版通过 PowerPoint.Application 访问演示文稿和幻灯片。 | Windows | 进阶 | https://learn.microsoft.com/en-us/office/vba/api/powerpoint.application | 可访问 |
| 办公协作 | Google 表格 | Apps Script | JavaScript | 在表格的扩展程序中打开 Apps Script，授权后用 SpreadsheetApp 访问表格。 | Web / 云端 | 中等 | https://developers.google.com/apps-script/guides/sheets | 可访问 |
| 系统与设备 | Android 设备 | ADB · adb shell | Shell / Python | 设备开启调试并授权电脑后，用 adb devices 确认连接，再指定设备执行命令。 | Android + 电脑 | 中等 | https://developer.android.com/tools/adb | 可访问 |
| 系统与设备 | Windows 桌面软件 | UI Automation | C# / .NET | 通过 AutomationElement 查找窗口和控件，使用控件支持的模式读取或操作。 | Windows | 进阶 | https://learn.microsoft.com/en-us/dotnet/framework/ui-automation/ui-automation-overview | 可访问 |
| 系统与设备 | Chrome | 浏览器扩展 API | JavaScript | 安装扩展并授予所需权限，用 chrome.tabs 管理标签页，用内容脚本操作页面。 | Windows / macOS / Linux | 中等 | https://developer.chrome.com/docs/extensions/ | 可访问 |
| 系统与设备 | Clash（Mihomo 内核） | 外部控制 REST API | HTTP / Python | 启用本地 external-controller，按客户端配置的地址和密钥调用接口。 | Windows / macOS / Linux | 中等 | https://wiki.metacubex.one/en/config/general/ | 可访问 |
| 计算机与开发 | SQLite | sqlite3 驱动 | Python / SQL | 用 sqlite3.connect() 打开本地数据库文件，通过 SQL 查询数据。 | 跨平台运行环境 | 中等 | https://docs.python.org/3/library/sqlite3.html | 可访问 |
| 机械与 CAD | Siemens NX（UG） | NX Open / Journal | Python / C# | 在 NX 内运行 Journal，用 Session.GetSession() 访问当前会话和工作零件。 | Windows | 中等 | https://plm.sw.siemens.com/en-US/nx/ | 可访问 |
| 机械与 CAD | CATIA V5 | Automation / COM | VBA / Python | Windows 下用支持 COM 的客户端连接 CATIA.Application，读取 ActiveDocument。 | Windows | 中等 | https://www.3ds.com/support/documentation | 可访问 |
| 机械与 CAD | Creo Parametric | Creo TOOLKIT | C / C++ | 按对应版本的开发包编译并注册插件，在 Creo 进程内访问当前模型。先确认许可。 | Windows | 进阶 | https://support.ptc.com/help/creo_toolkit/protoolkit_plus/usascii/ | 可访问 |
| 机械与 CAD | Autodesk Inventor | iLogic 规则 | VB.NET | 从零件或装配文档运行 iLogic 规则，通过参数名访问尺寸和属性。 | Windows | 进阶 | https://help.autodesk.com/view/INVNTOR/2025/ENU/ | 可访问 |
| 机械与 CAD | FreeCAD | Python 控制台 / 宏 | Python | 在内置控制台或宏中通过 App.ActiveDocument 访问当前文档。 | Windows / macOS / Linux | 入门 | https://wiki.freecad.org/Python_scripting_tutorial | 可访问 |
| 机械与 CAD | Rhino 8（犀牛） | RhinoCommon | Python 3 / C# | 在脚本编辑器中运行代码，通过 scriptcontext.doc 访问当前文档。 | Windows / macOS | 中等 | https://developer.rhino3d.com/ | 可访问 |
| 土木与建筑 | SketchUp 桌面版 | Ruby API | Ruby | 从 Ruby 控制台或扩展访问 Sketchup.active_model，读取当前模型。 | Windows / macOS | 中等 | https://ruby.sketchup.com/ | 可访问 |
| 仿真与 CAE | Ansys Mechanical | PyMechanical | Python | 用 launch_mechanical() 启动会话，向 Mechanical 发送脚本。需兼容的本地安装及许可。 | Windows / Linux | 中等 | https://mechanical.docs.pyansys.com/ | 可访问 |
| 仿真与 CAE | Ansys Fluent | PyFluent | Python / gRPC | 用 launch_fluent() 启动求解器，或用 connect_to_fluent() 连接已开启服务的实例。 | Windows / Linux | 进阶 | https://fluent.docs.pyansys.com/ | 可访问 |
| 仿真与 CAE | Ansys MAPDL | PyMAPDL | Python / APDL | 用 launch_mapdl() 启动求解器，再通过 Python 对象提交 APDL 命令。 | Windows / Linux | 中等 | https://mapdl.docs.pyansys.com/ | 可访问 |
| 电子与电路 | Ansys HFSS | PyAEDT | Python | 用 Hfss 类指定 AEDT 工程和设计，连接电磁仿真环境。需对应许可。 | Windows / Linux | 中等 | https://aedt.docs.pyansys.com/ | 可访问 |
| 仿真与 CAE | COMSOL Multiphysics | Java API | Java | 用 ModelUtil 加载模型。可在应用开发器中写方法，或编译后交给批处理程序运行。 | Windows / macOS / Linux | 中等 | https://www.comsol.com/documentation | 可访问 |
| 仿真与 CAE | Abaqus/CAE | Scripting Interface | Python | 在 CAE 内运行脚本，或用 abaqus cae noGUI=job.py 启动无界面任务。 | Windows / Linux | 中等 | https://docs.software.vt.edu/ | 可访问 |
| 仿真与 CAE | OpenFOAM | 求解器命令行 | Shell / Python | 通过脚本准备算例目录和 system/controlDict，在算例目录中调用网格工具与求解器。 | Linux | 入门 | https://doc.openfoam.com/ | 待核对 |
| 仿真与 CAE | ParaView | pvpython / Python Shell | Python | 用内置 Python Shell 操作当前视图；批处理可在 pvpython 中导入 paraview.simple。 | Windows / macOS / Linux | 中等 | https://docs.paraview.org/ | 可访问 |
| 仿真与 CAE | Gmsh | Gmsh API | Python / C++ | 在脚本中调用 gmsh.initialize()，加载几何文件并生成网格，结束后调用 finalize()。 | Windows / macOS / Linux | 进阶 | https://gmsh.info/doc/texinfo/gmsh.html | 可访问 |
| 科学计算 | Simulink | MATLAB 程序接口 | MATLAB 脚本 | 在 MATLAB 中用 load_system 加载模型，get_param 读参数，sim 启动仿真。 | Windows / macOS / Linux | 中等 | https://www.mathworks.com/help/simulink/ | 可访问 |
| 工业自动化 | LabVIEW | VI Server / ActiveX | COM / C# | 在 Windows 启用相应自动化接口后，通过 Application 获取目标 VI 引用并读写控件。 | Windows | 进阶 | https://www.ni.com/docs/en-US/bundle/labview-api-ref/page/properties-and-methods/activex/application/getvireference.html | 可访问 |
| 工业自动化 | CODESYS | Scripting / ScriptEngine | IronPython | 安装对应脚本组件后，在开发环境内运行脚本，访问当前 PLC 工程树。 | Windows | 中等 | https://content.helpme-codesys.com/en/ScriptingEngine/ | 可访问 |
| 工业自动化 | TwinCAT 3 | Automation Interface | C# / COM | 通过 Visual Studio 或 XAE Shell 的 DTE 获取工程，再访问系统管理器对象。 | Windows | 进阶 | https://infosys.beckhoff.com/ | 可访问 |
| 工业自动化 | WinCC Unified | HMI 运行时脚本 | JavaScript | 在博途中给画面事件绑定脚本，通过运行时对象读取 HMI 变量。 | Windows | 中等 | https://docs.tia.siemens.cloud/ | 可访问 |
| 电子与电路 | Altium Designer（AD） | 脚本工程 | DelphiScript | 在 AD 中加载脚本工程，运行过程，通过 PCBServer 访问当前 PCB。 | Windows | 中等 | https://www.altium.com/documentation/altium-designer/scripting | 可访问 |
| 电子与电路 | LTspice | 批处理 CLI | SPICE / Python | Windows 下用 LTspice 26 的 -b -run 参数批处理电路文件，脚本读取生成的日志和波形文件。 | Windows | 入门 | https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html | 待核对 |
| 电子与电路 | ngspice | 批处理 CLI | SPICE / Shell | 通过 ngspice -b 运行网表，按需指定日志和原始波形输出。 | Windows / macOS / Linux | 入门 | https://ngspice.sourceforge.io/docs.html | 可访问 |
| FPGA 与数字电路 | AMD Vivado | Tcl 控制台 / CLI | Tcl | 现有工程用 Tcl Console。批处理用 vivado -mode batch -source build.tcl。 | Windows / Linux | 入门 | https://docs.amd.com/ | 可访问 |
| FPGA 与数字电路 | Quartus Prime | quartus_sh | Tcl | 在 Quartus 命令行环境运行 quartus_sh -t build.tcl，脚本内打开工程并查询设置。 | Windows / Linux | 中等 | https://www.intel.com/content/www/us/en/software/programmable/quartus-prime/documentation.html | 待核对 |
| FPGA 与数字电路 | Verilator | 命令行 | SystemVerilog / C++ | 用 verilator --lint-only 检查 HDL 文件，脚本读取终端诊断。 | 跨平台运行环境 | 进阶 | https://verilator.org/guide/latest/ | 可访问 |
| FPGA 与数字电路 | Icarus Verilog | iverilog / vvp | Verilog / Shell | 先用 iverilog 编译设计和测试平台，再用 vvp 运行仿真。 | 跨平台运行环境 | 中等 | https://steveicarus.github.io/iverilog/ | 可访问 |
| 嵌入式开发 | Keil µVision（MDK） | UV4 命令行 | 批处理 / Python | 调用 UV4.exe -b 加工程路径执行构建，用 -o 指定日志文件。 | Windows | 入门 | https://www.keil.com/support/man/docs/uv4/ | 可访问 |
| 嵌入式开发 | STM32CubeIDE | Headless Build | Shell / 批处理 | 在独立工作区调用随 IDE 提供的无界面构建脚本，导入并编译工程。 | Windows / macOS / Linux | 中等 | https://www.st.com/en/development-tools/stm32cubeide.html | 待核对 |
| 嵌入式开发 | Arduino IDE | Arduino CLI | C++ / Shell | 用 arduino-cli core list 核对开发板支持包，再用 compile 按板型编译草图。 | Windows / macOS / Linux | 进阶 | https://docs.arduino.cc/arduino-cli/ | 可访问 |
| 嵌入式开发 | PlatformIO | PlatformIO Core | Python / CLI | 进入含 platformio.ini 的工程目录，执行 pio run 构建指定环境。 | Windows / macOS / Linux | 入门 | https://docs.platformio.org/en/latest/core/ | 可访问 |
| 嵌入式开发 | ESP-IDF（ESP32） | idf.py | Python / CMake | 激活 ESP-IDF 环境后，在工程根目录执行 idf.py build。 | Windows / macOS / Linux | 中等 | https://docs.espressif.com/projects/esp-idf/ | 可访问 |
| 机器人与控制 | ROS 2 | rclpy / rclcpp | Python / C++ | 加载 ROS 2 环境，核对域 ID。用 ros2 topic list 检查可见话题，再创建订阅节点。 | Windows / Linux | 进阶 | https://docs.ros.org/ | 可访问 |
| 机器人与控制 | Webots | Controller API | Python / C++ | 把控制器绑定到仿真机器人，使用 Robot 对象读取仿真时间和传感器数据。 | Windows / macOS / Linux | 进阶 | https://cyberbotics.com/doc/guide/index | 可访问 |
| 机器人与控制 | CoppeliaSim（V-REP） | ZeroMQ Remote API | Python / C++ | 启动模拟器的远程 API 服务，用匹配的客户端连接并读取场景对象。 | Windows / macOS / Linux | 进阶 | https://manual.coppeliarobotics.com/en/zmqRemoteApiOverview.htm | 待核对 |
| 测绘与 GIS | QGIS | PyQGIS | Python | 在内置 Python 控制台调用 QgsProject.instance()，读取当前工程图层。 | Windows / macOS / Linux | 中等 | https://docs.qgis.org/latest/en/docs/pyqgis_developer_cookbook/ | 可访问 |
| 测绘与 GIS | ArcGIS Pro | ArcPy | Python | 在应用内用 ArcGISProject("CURRENT") 连接当前工程。外部脚本用 Pro 的 Python 环境打开 .aprx 文件。 | Windows | 中等 | https://pro.arcgis.com/en/pro-app/3.2/arcpy/get-started/what-is-arcpy-.htm | 可访问 |
| 土木与建筑 | SAP2000 | CSI OAPI | C# / COM | 安装对应 API 组件，通过辅助对象连接运行中的 SAP2000，再用 SapModel 访问结构模型。 | Windows | 进阶 | https://www.csiamerica.com/developer | 可访问 |
| 土木与建筑 | ETABS | CSI OAPI | C# / COM | 用匹配版本的 ETABS API 连接已打开的应用，读取 SapModel 中的楼层和构件。 | Windows | 进阶 | https://www.csiamerica.com/developer | 可访问 |
| 土木与建筑 | OpenSees | OpenSeesPy / Tcl | Python / Tcl | 在 Python 中导入 openseespy.opensees，或用 OpenSees 运行 Tcl 模型文件。 | 跨平台运行环境 | 中等 | https://openseespydoc.readthedocs.io/ | 可访问 |
| 土木与建筑 | Civil 3D | Civil 3D .NET API | C# / .NET | 编译与当前版本匹配的插件，用 NETLOAD 加载并访问 CivilDocument。 | Windows | 进阶 | https://help.autodesk.com/view/CIV3D/2025/ENU/ | 可访问 |
| 科学计算 | Origin / OriginPro | 内置 Python / originpro | Python / LabTalk | 通过内置控制台运行，或在 Windows 外部 Python 环境安装 originpro 包并连接本地 Origin。 | Windows | 中等 | https://www.originlab.com/doc/python | 可访问 |
| 科学计算 | Mathematica | WolframScript | Wolfram Language | 配置可用内核后用 wolframscript -file 执行 .wls 文件。 | Windows / macOS / Linux | 中等 | https://reference.wolfram.com/language/ref/program/wolframscript.html | 可访问 |
| 科学计算 | GNU Octave | octave-cli | Octave / .m | 命令行执行 .m 文件，或用 --eval 运行表达式并读取输出。 | Windows / macOS / Linux | 中等 | https://docs.octave.org/latest/ | 可访问 |
| 科学计算 | Scilab | 批处理 CLI | Scilab / .sce | 用 scilab-cli -f 执行脚本。图形界面相关功能需在支持图形的模式运行。 | Windows / macOS / Linux | 入门 | https://help.scilab.org/ | 可访问 |
| 科学计算 | R / RStudio | Rscript | R | 运行 Rscript 加 .R 文件路径，在独立进程计算。要使用当前工作区，可在 RStudio 控制台 source 脚本。 | Windows / macOS / Linux | 中等 | https://stat.ethz.ch/R-manual/R-devel/library/utils/html/Rscript.html | 可访问 |
| 科学计算 | Jupyter Notebook | nbconvert | Python / Jupyter CLI | 指定可用内核，用 jupyter nbconvert --to notebook --execute 执行笔记本并保存输出副本。 | 跨平台运行环境 | 入门 | https://nbconvert.readthedocs.io/ | 可访问 |
| 科学计算 | Julia | Julia CLI | Julia | 在项目目录用 julia --project=. 执行 .jl 脚本，沿用项目依赖环境。 | 跨平台运行环境 | 入门 | https://docs.julialang.org/ | 可访问 |
| 科学计算 | SciPy | Python 包 | Python | 在项目解释器中导入 scipy.optimize 等模块，直接调用数值计算函数。 | 跨平台运行环境 | 中等 | https://docs.scipy.org/doc/scipy/ | 可访问 |
| 材料与化工 | LAMMPS | 命令行 / 输入脚本 | LAMMPS 脚本 / Python | 用 lmp -in 指定输入文件。可执行文件名随安装方式变化。 | 跨平台运行环境 | 入门 | https://docs.lammps.org/ | 可访问 |
| 材料与化工 | OVITO | OVITO Python API | Python | 用 ovito.io.import_file 读取模拟轨迹，在 Python 中构建分析管线。 | Windows / macOS / Linux | 中等 | https://www.ovito.org/docs/current/python/ | 可访问 |
| 材料与化工 | Quantum ESPRESSO | pw.x | 输入文件 / Shell | 在求解器环境中用 pw.x -in 指定输入文件，从标准输出读取结果。 | Linux | 入门 | https://www.quantum-espresso.org/Doc/INPUT_PW.html | 可访问 |
| 材料与化工 | VASP | 批处理 / 作业调度器 | Shell / 输入文件 | 在有许可的计算环境准备 INCAR、POSCAR、POTCAR 和所需采样参数，按集群要求提交作业。 | Linux | 入门 | https://www.vasp.at/wiki/ | 可访问 |
| 材料与化工 | DWSIM | Automation API | C# / .NET | 引用本地 DWSIM 自动化程序集，加载流程图文件，访问物流和单元操作对象。 | Windows | 进阶 | https://dwsim.org/api_help/ | 待核对 |
| 材料与化工 | Cantera | Python API | Python / YAML | 安装 cantera 后用 Solution 加载机理文件，在脚本中查询物性。 | 跨平台运行环境 | 中等 | https://cantera.org/stable/python/ | 可访问 |
| 计算机与开发 | PostgreSQL | psql | SQL / Shell | 连接获授权的数据库，通过 psql -f 运行 SQL 文件。先查询当前数据库名。 | 跨平台运行环境 | 中等 | https://www.postgresql.org/docs/current/app-psql.html | 可访问 |
| 计算机与开发 | MySQL | mysql 客户端 | SQL / Shell | 通过客户端连接数据库，使用 source 执行本地 SQL 文件。 | 跨平台运行环境 | 中等 | https://dev.mysql.com/doc/ | 可访问 |
| 计算机与开发 | CMake | 命令行 | CMake / Shell | 用 cmake -S . -B build 配置项目，再用 cmake --build build 构建。 | 跨平台运行环境 | 入门 | https://cmake.org/cmake/help/latest/ | 可访问 |
| 计算机与开发 | Docker | Docker CLI / Compose | Shell / YAML | 连接本机 Docker 引擎，用 docker compose config 检查项目配置。 | Windows / macOS / Linux | 入门 | https://docs.docker.com/ | 可访问 |
| 计算机与开发 | VS Code | Extension API | TypeScript / JavaScript | 在扩展宿主中注册命令，通过 vscode.window.activeTextEditor 访问当前编辑器。 | Windows / macOS / Linux | 中等 | https://code.visualstudio.com/api | 可访问 |
| 计算机与开发 | Android Studio | Gradle Wrapper | Kotlin DSL / Groovy | 在工程目录运行 gradlew assembleDebug 构建调试包。无需控制 IDE 窗口。 | Windows / macOS / Linux | 中等 | https://developer.android.com/build/building-cmdline | 可访问 |
| 设计与建模 | Unity | Editor 脚本 / CLI | C# | 在编辑器脚本中定义静态方法，启动时用 -batchmode 和 -executeMethod 指定入口。 | Windows / macOS / Linux | 入门 | https://docs.unity3d.com/Manual/ | 可访问 |
| 电子与电路 | NI Multisim | Automation API | COM / C# | 在提供该接口的 Windows 版本中引用 Multisim COM 类型库，加载电路文件并调用仿真接口。 | Windows | 进阶 | https://www.ni.com/docs/en-US/bundle/multisim/page/topics/automation-api.html | 可访问 |
| 电子与电路 | Proteus Design Suite | EDAi 内置助手 | 兼容 OpenAI 的模型接口 | 在带 EDAi 的版本里通过 Model Setup 配置模型。由内置助手调用可用工具，适合软件内交互。 | Windows | 中等 | https://www.labcenter.com/documentation/mergedProjects/EDAi/Model_Setup.htm | 可访问 |
| 电气与电力 | DIgSILENT PowerFactory | Python API | Python / ComPython | 在内置脚本或兼容的外部解释器中导入 powerfactory，用 GetApplication() 获取实例。 | Windows | 中等 | https://www.digsilent.de/en/faq-powerfactory.html | 可访问 |
| 电气与电力 | PSCAD | Automation Library | Python / mhi.pscad | 安装匹配的自动化库，用 mhi.pscad 启动或连接本地应用，读取工作区项目。 | Windows | 中等 | https://www.pscad.com/webhelp-v502-al/ | 可访问 |
| 仿真与 CAE | OpenModelica | OMPython | Python / ZeroMQ | 启动 OMCSessionZMQ，通过 sendExpression 向编译器发送 Modelica 命令。 | Windows / macOS / Linux | 中等 | https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/ompython.html | 可访问 |
| 人工智能与视觉 | OpenCV | Python / C++ API | Python / C++ | 在项目中导入 cv2 或链接 OpenCV 库，调用图像处理函数。 | 跨平台运行环境 | 进阶 | https://docs.opencv.org/ | 待核对 |
| 人工智能与视觉 | PyTorch | Python API | Python / torch | 使用项目解释器导入 torch，检查设备可用性后加载模型和数据。 | 跨平台运行环境 | 中等 | https://docs.pytorch.org/docs/stable/ | 可访问 |
| 通信与网络 | GNU Radio Companion | GRC 流图编译器 | Python / .grc | 在 GRC 中将流图生成 Python 脚本，使用安装了 GNU Radio 的环境运行。 | Linux | 中等 | https://wiki.gnuradio.org/ | 待核对 |
| 通信与网络 | ns-3 | ns3 命令行 | C++ / Python | 在源码目录配置并编译项目，通过 ./ns3 run 启动仿真程序。 | Linux | 进阶 | https://www.nsnam.org/documentation/ | 可访问 |
| 通信与网络 | OMNeT++ | Cmdenv / opp_run | C++ / NED / INI | 加载编译好的模型库，指定 omnetpp.ini 和 Cmdenv 界面运行批量仿真。 | Windows / macOS / Linux | 进阶 | https://doc.omnetpp.org/ | 可访问 |
| 仿真与 CAE | Simscape | Simulink 模型接口 | MATLAB / Simulink | 在安装了相应工具箱的 MATLAB 中加载物理模型，用 sim 执行仿真。 | Windows / macOS / Linux | 中等 | https://www.mathworks.com/help/simscape/ | 可访问 |
| 电气与电力 | pandapower | Python API | Python | 在 Python 中建立或导入电网模型，用 runpp 计算潮流并读取结果表。 | 跨平台运行环境 | 中等 | https://pandapower.readthedocs.io/ | 可访问 |
| 电气与电力 | OpenDSS | COM / DSS 脚本 | Python / VBA | Windows 下连接 OpenDSSEngine.DSS，通过 Text 接口加载 .dss 工程文件。 | Windows | 进阶 | https://opendss.epri.com/ | 可访问 |
| 机器人与控制 | Gazebo Sim | 命令行 / Transport | SDF / C++ | 在新版 Gazebo 中用 gz sim 加载 SDF 场景，使用 Transport 访问仿真话题。 | Linux | 进阶 | https://gazebosim.org/docs/ | 可访问 |
| 机器人与控制 | MuJoCo | Python API | Python / MJCF | 用 MjModel.from_xml_path 加载本地模型，创建 MjData 后通过 mj_step 推进仿真。 | 跨平台运行环境 | 中等 | https://mujoco.readthedocs.io/ | 可访问 |
| 电气与电力 | EPLAN Electric P8 | ExecuteScript | C# / VB.NET | 在支持脚本的版本中，通过 ExecuteScript 调用含启动入口的脚本，访问当前项目。 | Windows | 进阶 | https://www.eplan.help/ | 可访问 |
| 测绘与 GIS | GDAL | 命令行 / Python API | Shell / Python | 用 gdalinfo 读取栅格数据的坐标系、分辨率和波段，也可从 osgeo 导入 gdal。 | Windows / macOS / Linux | 入门 | https://gdal.org/ | 可访问 |
| 办公协作 | WPS Office | WPS 加载项 | JavaScript | 在桌面版加载项中按当前组件调用 Application 对象，先读取活动文档名称。 | Windows | 中等 | https://open.wps.cn/ | 可访问 |
| 办公协作 | 腾讯文档 | 开放平台 API | HTTP / JSON | 确认企业已开放对应文档能力，授权应用后按文档 ID 读取表格或文件信息。 | Web / 云端 | 中等 | https://www.tencent.com/zh-cn/products/tencent-docs/ | 可访问 |
| 办公协作 | 飞书多维表格 | 飞书开放平台 | REST / SDK | 为应用开通多维表格权限并共享目标表，用 app_token 和 table_id 查询记录。 | Web / 云端 | 进阶 | https://open.feishu.cn/document/ | 可访问 |
| 办公协作 | 钉钉 | 钉钉开放平台 | HTTP / SDK | 创建企业应用并申请所需权限，用授权身份查询待办或日程。 | Web / 云端 | 进阶 | https://open.dingtalk.com/document/ | 可访问 |
| 办公协作 | 企业微信 | 自建应用 API | HTTPS / JSON | 在应用可见范围内，使用通讯录接口读取授权部门列表。 | Web / 云端 | 中等 | https://developer.work.weixin.qq.com/document/ | 可访问 |
| 办公协作 | LibreOffice | UNO 桥接 | Python / Java | 用自带的宏环境访问当前文档，外部进程可通过本机 UNO 连接运行中的实例。 | Windows / macOS / Linux | 中等 | https://api.libreoffice.org/ | 可访问 |
| 办公协作 | ONLYOFFICE | 编辑器宏 | JavaScript | 从插件菜单打开宏编辑器，用 Api 对象访问当前工作表或文档。 | Windows / macOS / Linux | 入门 | https://api.onlyoffice.com/ | 可访问 |
| 办公协作 | Google 文档 | Docs API | REST / OAuth | 授权后传入 documentId，用 documents.get 读取正文结构。 | Web / 云端 | 中等 | https://developers.google.com/docs/api | 可访问 |
| 办公协作 | Google 幻灯片 | Slides API | REST / OAuth | 通过 presentations.get 读取幻灯片与页面元素。 | Web / 云端 | 中等 | https://developers.google.com/slides/api | 可访问 |
| 办公协作 | Google 表单 | Forms API | REST / OAuth | 用表单 ID 获取题目结构。读取答卷需要相应权限。 | Web / 云端 | 中等 | https://developers.google.com/forms/api | 可访问 |
| 团队沟通 | Slack | Web API | HTTP / SDK | 安装工作区应用，用获授权的令牌调用 conversations.list 查看可访问的频道。 | Web / 云端 | 进阶 | https://docs.slack.dev/apis/web-api/ | 可访问 |
| 团队沟通 | Microsoft Teams | Microsoft Graph | REST / OAuth | 按组织授权读取当前用户加入的团队及频道。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/teams-concept-overview | 可访问 |
| 团队沟通 | Telegram | Bot API | HTTPS / JSON | 用机器人身份调用 getMe 检查连接，处理机器人实际收到的更新。 | Web / 云端 | 中等 | https://core.telegram.org/bots/api | 可访问 |
| 团队沟通 | Discord | Bot API | REST / Gateway | 将机器人添加到指定服务器，按频道权限获取数据，需要实时事件时连接 Gateway。 | Web / 云端 | 中等 | https://docs.discord.com/developers/ | 可访问 |
| 邮件与日程 | Gmail | Gmail API | OAuth / REST | 授权只读范围后，通过 users.messages.list 获取匹配邮件 ID。 | Web / 云端 | 中等 | https://developers.google.com/gmail/api | 可访问 |
| 邮件与日程 | Outlook | Microsoft Graph | OAuth / REST | 登录后通过 /me/messages 读取邮箱，日历使用 /me/events 和日历权限。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/outlook-mail-concept-overview | 可访问 |
| 邮件与日程 | Google 日历 | Calendar API | OAuth / REST | 先列出可见日历，再用日历 ID 与时间范围查询日程。 | Web / 云端 | 中等 | https://developers.google.com/calendar/api | 可访问 |
| 网盘与文件 | Google Drive | Drive API | REST / OAuth | 按授权范围调用 files.list 查询文件，使用文件 ID 获取内容。 | Web / 云端 | 中等 | https://developers.google.com/drive/api | 可访问 |
| 网盘与文件 | OneDrive | Microsoft Graph | REST / OAuth | 通过 /me/drive/root/children 查看个人网盘根目录。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/onedrive-concept-overview | 可访问 |
| 网盘与文件 | Dropbox | Dropbox API | HTTP / SDK | 在授权的应用目录或网盘范围调用 files/list_folder，按游标翻页。 | Web / 云端 | 进阶 | https://www.dropbox.com/developers/documentation/http/documentation | 可访问 |
| 网盘与文件 | Box | Content API | REST / OAuth | 按文件夹 ID 列出条目，访问范围受应用和协作者权限限制。 | Web / 云端 | 中等 | https://developer.box.com/ | 可访问 |
| 网盘与文件 | Nextcloud | WebDAV | HTTP / Python | 复制个人设置中的 WebDAV 地址，用 PROPFIND 查看目录。 | Web / 云端 | 中等 | https://docs.nextcloud.com/server/latest/developer_manual/client_apis/WebDAV/ | 可访问 |
| 知识与项目 | Notion | Notion API | REST / SDK | 将集成添加到目标页面，按页面 ID 分页读取子区块。另有官方 MCP 服务。 | Web / 云端 | 进阶 | https://developers.notion.com/ | 可访问 |
| 知识与项目 | Obsidian | 本地仓库 / 插件 API | Markdown / TypeScript | 可直接读取已授权的笔记文件夹。操作当前编辑器时通过社区插件 API 访问 workspace。 | Windows / macOS / Linux | 进阶 | https://docs.obsidian.md/ | 可访问 |
| 知识与项目 | Jira Cloud | REST API | HTTP / OAuth | 在授权站点用工单编号查询详情，批量筛选使用 JQL。 | Web / 云端 | 中等 | https://developer.atlassian.com/cloud/jira/platform/rest/v3/ | 可访问 |
| 知识与项目 | Confluence Cloud | REST API v2 | HTTP / OAuth | 获取空间和页面 ID 后按所需格式读取页面正文。 | Web / 云端 | 中等 | https://developer.atlassian.com/cloud/confluence/rest/v2/ | 可访问 |
| 知识与项目 | Trello | REST API | HTTP / JSON | 按看板 ID 查询列表、卡片及到期信息。 | Web / 云端 | 中等 | https://developer.atlassian.com/cloud/trello/ | 可访问 |
| 知识与项目 | Asana | REST API | OAuth / SDK | 获取工作区与项目标识，再分页读取任务和负责人。 | Web / 云端 | 进阶 | https://developers.asana.com/ | 可访问 |
| 知识与项目 | Linear | GraphQL API | GraphQL / OAuth | 按团队和项目查询 issue，明确选择所需字段。 | Web / 云端 | 中等 | https://linear.app/developers | 可访问 |
| 知识与项目 | Todoist | 开发者 API | REST / SDK | 用授权账号列出项目，再按项目筛选待办事项。 | Web / 云端 | 进阶 | https://developer.todoist.com/ | 可访问 |
| 知识与项目 | Airtable | Web API | REST / JSON | 指定有权访问的 Base 和数据表，按视图读取记录。 | Web / 云端 | 中等 | https://airtable.com/developers/web/api/introduction | 可访问 |
| 平面设计 | Adobe Illustrator | 脚本菜单 | ExtendScript / JSX | 从文件菜单运行 JSX，用 app.activeDocument 读取画板和图层。 | Windows / macOS | 中等 | https://developer.adobe.com/illustrator/ | 可访问 |
| 平面设计 | Adobe InDesign | UXP 脚本 | JavaScript / IDJS | 在支持 UXP 的版本中通过脚本面板运行 .idjs 文件，访问活动排版文档。 | Windows / macOS | 中等 | https://developer.adobe.com/indesign/ | 可访问 |
| 平面设计 | Lightroom Classic | 插件 SDK | Lua | 通过插件管理器加载 .lrplugin，用 LrApplication 获取当前目录。 | Windows / macOS | 进阶 | https://developer.adobe.com/lightroom-classic/ | 可访问 |
| 平面设计 | Inkscape | 命令行 | SVG / CLI | 用 inkscape 和 --export-filename 导出 SVG，批量操作可使用 actions。 | Windows / macOS / Linux | 入门 | https://inkscape.org/doc/inkscape-man.html | 可访问 |
| 平面设计 | GIMP 3 | 插件 API | Python / GObject | 将插件放在用户插件目录，通过 Gimp 3 的过程数据库调用图像操作。 | Windows / macOS / Linux | 进阶 | https://developer.gimp.org/ | 可访问 |
| 平面设计 | Krita | Python 插件 | Python / PyQt | 启用 Python 插件或 Scripter，通过 Krita.instance() 获取当前画布。 | Windows / macOS / Linux | 进阶 | https://docs.krita.org/en/user_manual/python_scripting/ | 待核对 |
| 平面设计 | ImageMagick | magick 命令行 | Shell / Python | 向 magick 传入源文件、处理参数与新文件路径，适合批量转换。 | Windows / macOS / Linux | 入门 | https://imagemagick.org/script/command-line-tools.php | 可访问 |
| 视频与直播 | Premiere Pro | UXP 插件 | JavaScript | 使用支持 UXP 的版本，在插件中加载 premierepro 模块，访问当前项目和序列。 | Windows / macOS | 进阶 | https://developer.adobe.com/premiere-pro/ | 可访问 |
| 视频与直播 | After Effects | 脚本 / aerender | ExtendScript / JSX | 在脚本菜单运行 JSX 访问合成。已有工程批量渲染可调用 aerender。 | Windows / macOS | 中等 | https://helpx.adobe.com/after-effects/using/scripts.html | 可访问 |
| 视频与直播 | Final Cut Pro | FCPXML 文件交换 | XML / Python | 从时间线导出 FCPXML，程序处理后导入新项目，注意文件格式版本。 | macOS | 入门 | https://developer.apple.com/documentation/professional-video-applications/importing-fcpxml-data | 可访问 |
| 视频与直播 | OBS Studio | obs-websocket | WebSocket / JSON | 在工具菜单启用 WebSocket 服务，完成连接认证后调用 GetSceneList。 | Windows / macOS / Linux | 中等 | https://github.com/obsproject/obs-websocket | 可访问 |
| 视频与直播 | FFmpeg | ffmpeg / ffprobe | 命令行 / Python | 用 ffprobe 读取媒体流信息，再按时间范围和编码参数调用 ffmpeg。 | 跨平台运行环境 | 入门 | https://ffmpeg.org/documentation.html | 可访问 |
| 视频与直播 | HandBrake | HandBrakeCLI | CLI / Shell | 安装命令行版，指定输入、输出和转码预设，读取任务进度。 | Windows / macOS / Linux | 入门 | https://handbrake.fr/docs/ | 可访问 |
| 视频与直播 | Manim Community | 场景脚本 / CLI | Python | 编写 Scene 子类，用 manim 命令指定脚本和场景名生成教学动画。 | 跨平台运行环境 | 入门 | https://docs.manim.community/ | 可访问 |
| 音乐与音频 | REAPER | ReaScript | Lua / EEL2 / Python | 从动作列表加载脚本，调用 ReaScript API 访问当前工程轨道。 | Windows / macOS / Linux | 中等 | https://www.reaper.fm/sdk/reascript/reascript.php | 可访问 |
| 音乐与音频 | Audacity | mod-script-pipe | Python / 本地管道 | 在支持该模块的版本中启用脚本管道并重启，通过本地管道发送编辑命令。 | Windows / macOS / Linux | 中等 | https://manual.audacityteam.org/man/scripting.html | 可访问 |
| 音乐与音频 | Spotify | Web API | REST / OAuth | 在开发者应用允许的范围内读取歌曲和播放列表，播放控制取决于账号及设备。 | Web / 云端 | 中等 | https://developer.spotify.com/documentation/web-api | 可访问 |
| 设计与建模 | Cinema 4D | Python SDK | Python / c4d | 在脚本管理器中运行 Python，通过当前文档获取对象层级。 | Windows / macOS | 进阶 | https://developers.maxon.net/ | 可访问 |
| 设计与建模 | Houdini | HOM / hython | Python / hou | 在 Python Shell 内访问当前节点。无界面处理可使用 hython。 | Windows / macOS / Linux | 中等 | https://www.sidefx.com/docs/houdini/hom/ | 可访问 |
| 设计与建模 | Autodesk Maya | Script Editor | Python / maya.cmds | 在 Python 标签页中调用 cmds.ls() 检查当前场景对象。 | Windows / macOS / Linux | 中等 | https://help.autodesk.com/view/MAYAUL/2025/ENU/ | 可访问 |
| 设计与建模 | 3ds Max | pymxs / MAXScript | Python / MAXScript | 通过内置解释器的 pymxs.runtime 访问当前场景。 | Windows | 中等 | https://help.autodesk.com/view/3DSMAX/2025/ENU/ | 可访问 |
| 设计与建模 | Grasshopper | 脚本组件 | Python / C# | 在 Rhino 的 Grasshopper 定义里插入脚本组件，通过输入输出端口连接几何数据。 | Windows / macOS | 中等 | https://developer.rhino3d.com/ | 可访问 |
| 设计与建模 | Godot | 编辑器插件 / CLI | GDScript | 在编辑器里用 EditorPlugin 操作场景，批处理可通过 --headless 运行脚本。 | Windows / macOS / Linux | 进阶 | https://docs.godotengine.org/ | 可访问 |
| 设计与建模 | Unreal Engine（UE） | Python Editor Script Plugin | Python / unreal | 在编辑器启用 Python 插件后，用 unreal 模块读取资源目录，适用于编辑器自动化。 | Windows / macOS / Linux | 中等 | https://dev.epicgames.com/documentation/en-us/unreal-engine/scripting-the-unreal-editor-using-python | 可访问 |
| 学术与写作 | Zotero | Web API v3 | HTTP / JSON | 按个人或群组文库 ID 读取已同步条目，私有文库须授权。 | Web / 云端 | 中等 | https://www.zotero.org/support/dev/web_api/v3/start | 可访问 |
| 学术与写作 | Anki | 文本导入 | TSV / CSV | 生成结构化卡片文件，在桌面端导入并匹配笔记类型、字段及标签。 | Windows / macOS / Linux | 入门 | https://docs.ankiweb.net/importing/text-files.html | 可访问 |
| 学术与写作 | Calibre | ebook-convert | CLI / Python | 指定电子书源文件与目标文件，按输出扩展名选择转换格式。 | Windows / macOS / Linux | 入门 | https://manual.calibre-ebook.com/generated/en/ebook-convert.html | 可访问 |
| 学术与写作 | Pandoc | 命令行 / Lua 过滤器 | Markdown / Lua | 用 pandoc 转换论文和报告，配合 --citeproc 处理引用。 | 跨平台运行环境 | 入门 | https://pandoc.org/MANUAL.html | 可访问 |
| 学术与写作 | Quarto | quarto render | Markdown / R / Python | 对 .qmd 文件执行渲染，包含计算代码时配置匹配的运行环境。 | 跨平台运行环境 | 中等 | https://quarto.org/docs/guide/ | 可访问 |
| 学术与写作 | Typst | typst compile | Typst / CLI | 向编译器传入 .typ 源文件，生成 PDF，修改期间可用 watch 预览。 | 跨平台运行环境 | 入门 | https://typst.app/docs/ | 可访问 |
| 学术与写作 | LaTeX | latexmk | TeX / Shell | 配置 TeX 发行版后用 latexmk 构建主文件，按项目选择排版引擎。 | 跨平台运行环境 | 中等 | https://ctan.org/pkg/latexmk | 可访问 |
| 教学与课程 | Moodle | Web Services | REST / Token | 由站点管理员启用外部服务，使用获准的函数读取课程信息。 | Web / 云端 | 中等 | https://moodledev.io/docs/ | 可访问 |
| 教学与课程 | Google Classroom | Classroom API | REST / OAuth | 在师生账号授权范围内列出课程和课业。 | Web / 云端 | 中等 | https://developers.google.com/classroom | 可访问 |
| 教学与课程 | Canvas LMS | REST API | HTTP / OAuth | 连接学校的 Canvas 域名，按课程 ID 获取作业列表。 | Web / 云端 | 中等 | https://developerdocs.instructure.com/services/canvas | 可访问 |
| 统计与商业分析 | IBM SPSS Statistics | 命令语法 / Python 扩展 | SPSS Syntax / Python | 运行 .sps 文件，或在配置好的 Python 集成环境用 spss.Submit 提交语法。 | Windows / macOS / Linux | 中等 | https://www.ibm.com/docs/en/spss-statistics/ | 待核对 |
| 统计与商业分析 | Stata | do 文件 / 批处理 | Stata / CLI | 在当前会话用 do 执行脚本，也可按操作系统使用批处理并查看日志。 | Windows / macOS / Linux | 入门 | https://www.stata.com/manuals/ | 待核对 |
| 统计与商业分析 | SAS | SASPy | Python / SAS | 配置可用的 SAS 计算环境，创建 SASsession 后提交分析代码。 | 跨平台运行环境 | 中等 | https://sassoftware.github.io/saspy/ | 可访问 |
| 统计与商业分析 | GraphPad Prism | Prism 脚本 | Prism Script | 先建分析模板，再用 Prism 脚本导入数据和导出图表。 | Windows / macOS | 中等 | https://www.graphpad.com/guides/prism/latest/user-guide/ | 可访问 |
| 统计与商业分析 | Tableau Cloud / Server | REST API | HTTP / Python | 登录站点后按项目查询工作簿和数据源。桌面版文件另行处理。 | Web / 云端 | 中等 | https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm | 可访问 |
| 统计与商业分析 | Power BI 服务 | Power BI REST API | OAuth / HTTP | 通过授权的工作区 ID 获取报表和语义模型清单。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/rest/api/power-bi/ | 可访问 |
| 统计与商业分析 | Power BI Desktop | 外部工具接口 | Tabular Object Model / .NET | 从外部工具菜单获取当前本地模型的服务器和数据库参数，再读取模型元数据。 | Windows | 进阶 | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-external-tools | 可访问 |
| 统计与商业分析 | 阿里云 Quick BI | OpenAPI | SDK / HTTP | 在支持 OpenAPI 的版本中，按工作空间权限获取数据集和仪表板信息。 | Web / 云端 | 进阶 | https://help.aliyun.com/zh/quick-bi/ | 可访问 |
| 财务与企业管理 | 金蝶云星空 | WebAPI | HTTP / .NET | 先确认账套、数据中心和授权应用，在 API 测试平台查目标单据的表单标识。 | Web / 云端 | 进阶 | https://apiexp.open.kingdee.com/ | 可访问 |
| 财务与企业管理 | QuickBooks Online | Accounting API | OAuth 2.0 / REST | 连接获授权的企业账套，按公司标识查询发票与客户资料。 | Web / 云端 | 中等 | https://developer.intuit.com/app/developer/qbo/docs/ | 可访问 |
| 财务与企业管理 | Xero | Accounting API | OAuth 2.0 / SDK | 选择已授权的租户，用租户标识查询发票和科目。 | Web / 云端 | 进阶 | https://developer.xero.com/documentation/ | 可访问 |
| 财务与企业管理 | ERPNext | Frappe REST API | HTTP / JSON | 通过站点的 /api/resource 接口按 DocType 查询业务单据。 | Web / 云端 | 中等 | https://docs.frappe.io/framework/user/en/api/rest | 可访问 |
| 财务与企业管理 | Odoo 19 | 外部 JSON-2 API | HTTP / JSON | 确认部署与套餐开放外部 API，再按数据库文档调用目标模型的方法。 | Web / 云端 | 中等 | https://www.odoo.com/documentation/19.0/developer/reference/external_api.html | 可访问 |
| 财务与企业管理 | Stripe | 开发者 API | REST / SDK | 在测试环境用受限凭据查询示例账单，核对对象和币种。 | Web / 云端 | 进阶 | https://docs.stripe.com/api | 可访问 |
| 电商与内容运营 | Salesforce | REST API / SOQL | OAuth / SQL 类查询 | 连接授权组织，用 SOQL 查询当前用户可见的客户和商机。 | Web / 云端 | 中等 | https://developer.salesforce.com/docs/ | 可访问 |
| 电商与内容运营 | HubSpot | CRM API | REST / OAuth | 使用授权应用按对象类型查询联系人、公司和交易。 | Web / 云端 | 中等 | https://developers.hubspot.com/ | 可访问 |
| 电商与内容运营 | WordPress | REST API | HTTP / JSON | 通过 /wp-json/wp/v2/posts 获取公开文章。管理草稿需要编辑权限。 | Web / 云端 | 中等 | https://developer.wordpress.org/rest-api/ | 可访问 |
| 电商与内容运营 | Shopify | GraphQL Admin API | GraphQL / HTTPS | 在店铺中授权应用，选用受支持的 API 版本和商品读取权限。 | Web / 云端 | 中等 | https://shopify.dev/docs/api/admin-graphql | 可访问 |
| 电商与内容运营 | WooCommerce | REST API | HTTPS / JSON | 在店铺后台创建只读接口凭据，通过 wc/v3 查询商品和订单。 | Web / 云端 | 中等 | https://developer.woocommerce.com/docs/apis/rest-api/ | 可访问 |
| 电商与内容运营 | YouTube | Data API v3 | HTTP / OAuth | 公开元数据可用项目 API 密钥查询，读取个人数据需用户授权。 | Web / 云端 | 中等 | https://developers.google.com/youtube/v3 | 可访问 |
| 测绘与 GIS | 高德地图 | Web 服务 API | HTTPS / JSON | 启用 Web 服务类型的 Key，调用地理编码接口查询地点坐标。 | Web / 云端 | 中等 | https://lbs.amap.com/api/webservice/summary | 可访问 |
| 测绘与 GIS | 百度地图 | 地理编码 API | HTTPS / JSON | 用获授权的服务端 AK 提交地址，核对返回坐标系。 | Web / 云端 | 中等 | https://lbsyun.baidu.com/ | 可访问 |
| 系统与设备 | Firefox | WebExtensions | JavaScript | 加载扩展并声明必要的页面权限，通过 browser.tabs 和内容脚本与页面交互。 | Windows / macOS / Linux | 中等 | https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions | 可访问 |
| 系统与设备 | macOS 快捷指令 | shortcuts CLI | Shell / 快捷指令 | 用 shortcuts list 查看已配置的快捷指令，再按名称运行。 | macOS | 入门 | https://support.apple.com/guide/shortcuts-mac/ | 待核对 |
| 系统与设备 | Power Automate Desktop | 桌面流 | 低代码 / UI 自动化 | 用流程设计器录入控件和动作，从控制台执行桌面流。外部触发需核对许可。 | Windows | 中等 | https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-processes | 可访问 |
| 计算机与开发 | GitHub | GitHub CLI | gh / REST | 登录后用 gh repo view 确认仓库，按需读取议题和工作流状态。另有官方 MCP 服务。 | 跨平台运行环境 | 入门 | https://cli.github.com/manual/ | 可访问 |
| 计算机与开发 | GitLab | GitLab CLI | glab / REST | 配置实例并登录，使用 glab 查看项目和合并请求。另有官方 MCP 服务。 | 跨平台运行环境 | 入门 | https://docs.gitlab.com/cli/ | 可访问 |
| 计算机与开发 | n8n | 公共 API | REST / JSON | 在支持公共 API 的实例中配置 API Key，按权限列出工作流和执行记录。 | Web / 云端 | 中等 | https://docs.n8n.io/api/ | 可访问 |
| 计算机与开发 | Django | manage.py | Python | 激活项目虚拟环境，通过 manage.py check 检查配置，或编写自定义管理命令。 | 跨平台运行环境 | 中等 | https://docs.djangoproject.com/ | 可访问 |
| 计算机与开发 | Kubernetes | kubectl | CLI / YAML | 先用 kubectl config current-context 确认集群，再按命名空间查询资源。 | 跨平台运行环境 | 入门 | https://kubernetes.io/docs/reference/kubectl/ | 可访问 |
| 计算机与开发 | Grafana | HTTP API | REST / JSON | 用只读服务账号查询获授权的仪表盘并获取配置。 | Web / 云端 | 中等 | https://grafana.com/docs/grafana/latest/developers/http_api/ | 可访问 |
| 计算机与开发 | DolphinDB | Python API | Python / DolphinDB 脚本 | 创建 session 并连接获授权的数据库节点，通过 run 提交查询。 | 跨平台运行环境 | 中等 | https://docs.dolphindb.cn/zh/pydoc/ | 可访问 |
| 统计与商业分析 | Google Analytics 4 | Data API | REST / SDK | 获得媒体资源读取权限后，通过 runReport 指定日期、维度和指标。 | Web / 云端 | 进阶 | https://developers.google.com/analytics/devguides/reporting/data/v1 | 可访问 |
| 办公协作 | 飞书云文档 | Docx API | REST / SDK | 授权应用访问文档，使用文档 ID 读取块列表和正文。 | Web / 云端 | 进阶 | https://open.feishu.cn/document/ | 可访问 |
| 知识与项目 | OneNote | Microsoft Graph | REST / OAuth | 以用户身份访问笔记本和分区，按页面 ID 读取笔记内容。 | Web / 云端 | 中等 | https://learn.microsoft.com/graph/integrate-with-onenote | 可访问 |
| 医学影像 | 3D Slicer | Python 控制台 | Python / MRML | 用 slicer.util 读取场景中的影像节点。 | Windows / macOS / Linux | 中等 | https://slicer.readthedocs.io/ | 可访问 |
| 医学影像 | ITK-SNAP | 命令行 | CLI / NIfTI | 以 -g 载入底图，-s 载入已有标注。 | Windows / macOS / Linux | 入门 | https://www.itksnap.org/ | 可访问 |
| 医学影像 | Weasis | 启动参数 | CLI / DICOM | 通过 weasis 协议打开授权影像。 | Windows / macOS / Linux | 进阶 | https://weasis.org/en/ | 可访问 |
| 医学影像 | MicroDicom | 启动参数 | CLI | 向查看器传入本地 DICOM 文件路径。 | Windows | 入门 | https://www.microdicom.com/ | 可访问 |
| 医学影像 | Horos | 文件交换 | DICOM | 导入脱敏 DICOM 序列查看元数据。 | macOS | 进阶 | https://horosproject.org/ | 待核对 |
| 医学影像 | OsiriX MD | 插件 SDK | Objective-C | 在查看器插件内访问选中序列。 | macOS | 进阶 | https://www.osirix-viewer.com/ | 可访问 |
| 医学影像 | FSL | FSL 工具集 | Shell / fslpy | 用 fslinfo 查看 NIfTI 文件头。 | Linux | 中等 | https://fsl.fmrib.ox.ac.uk/fsl/docs/ | 可访问 |
| 医学影像 | FreeSurfer | 命令行 | Shell | 通过 mri_info 查看图像几何信息。 | Linux | 入门 | https://surfer.nmr.mgh.harvard.edu/ | 可访问 |
| 医学影像 | SPM | MATLAB 工具箱 | MATLAB | 添加 SPM 路径后用 spm_vol 读取头信息。 | Windows / macOS / Linux | 中等 | https://www.fil.ion.ucl.ac.uk/spm/ | 可访问 |
| 医学影像 | MRIcroGL | 脚本窗口 | Python / gl | 通过 gl.loadimage 打开本地影像。 | Windows / macOS / Linux | 中等 | https://github.com/rordenlab/MRIcroGL | 可访问 |
| 医疗数据与标准 | pydicom | Python API | Python | 用 dcmread 读取脱敏影像标签。 | 跨平台运行环境 | 中等 | https://pydicom.github.io/ | 待核对 |
| 医疗数据与标准 | SimpleITK | 图像 API | Python / C++ | 调用 ReadImage 检查尺寸与间距。 | 跨平台运行环境 | 进阶 | https://simpleitk.org/ | 可访问 |
| 医疗数据与标准 | NiBabel | Python API | Python | 用 nib.load 打开 NIfTI 并检查坐标变换。 | 跨平台运行环境 | 中等 | https://nipy.org/nibabel/ | 可访问 |
| 医疗数据与标准 | MONAI | 数据接口 | Python / PyTorch | 用 LoadImage 加载公开示例影像。 | 跨平台运行环境 | 中等 | https://docs.monai.io/ | 待核对 |
| 医疗数据与标准 | DCMTK | 命令行 | C++ / CLI | 用 dcmdump 查看脱敏样例文件。 | 跨平台运行环境 | 进阶 | https://support.dcmtk.org/docs/ | 可访问 |
| 医疗数据与标准 | Orthanc | REST API | HTTP / JSON | 在获准的测试服务器读取 /system 信息。 | 跨平台运行环境 | 中等 | https://orthanc.uclouvain.be/book/ | 可访问 |
| 医疗数据与标准 | OHIF Viewer | 数据源配置 | DICOMweb / JavaScript | 在配置中连接授权的 DICOMweb 测试库。 | Web / 云端 | 中等 | https://docs.ohif.org/ | 可访问 |
| 医疗数据与标准 | HAPI FHIR | FHIR 客户端 | Java / REST | 读取测试服务的 CapabilityStatement。 | 跨平台运行环境 | 中等 | https://hapifhir.io/ | 可访问 |
| 医疗数据与标准 | OpenMRS | REST 模块 | HTTP / JSON | 连接教学实例查询概念字典。 | Web / 云端 | 中等 | https://openmrs.atlassian.net/wiki/ | 可访问 |
| 医疗数据与标准 | REDCap | 项目 API | HTTP / CSV | 有项目权限时通过 API Playground 查看字段字典。 | Web / 云端 | 入门 | https://projectredcap.org/ | 可访问 |
| 生物影像与显微 | ImageJ | 宏编辑器 | IJM / Java | 用宏录制器生成测量图像尺寸的脚本。 | 跨平台运行环境 | 入门 | https://imagej.net/ij/ | 可访问 |
| 生物影像与显微 | Fiji | Script Editor | Groovy / Java | 用脚本读取已打开的教学图片和标尺。 | 跨平台运行环境 | 中等 | https://imagej.net/software/fiji/ | 可访问 |
| 生物影像与显微 | QuPath | 脚本编辑器 | Groovy | 读取当前切片的像素大小与标注数。 | 跨平台运行环境 | 中等 | https://qupath.readthedocs.io/ | 可访问 |
| 生物影像与显微 | napari | Viewer API | Python | 用 viewer.add_image 显示数组。 | 跨平台运行环境 | 中等 | https://napari.org/ | 可访问 |
| 生物影像与显微 | Bio-Formats | showinf | Java / CLI | 只查看显微图像文件的元数据。 | 跨平台运行环境 | 入门 | https://docs.openmicroscopy.org/bio-formats/ | 可访问 |
| 生物影像与显微 | OMERO | Gateway API | Python / Java | 读取授权图库的图片名称与缩略图。 | 跨平台运行环境 | 中等 | https://omero.readthedocs.io/ | 可访问 |
| 生物影像与显微 | CellProfiler | 命令行 | CLI / Pipeline | 对公开教学图片运行已有测量流程。 | 跨平台运行环境 | 入门 | https://cellprofiler.org/ | 可访问 |
| 生物影像与显微 | scikit-image | Python API | Python | 用 io.imread 读取图像并测量区域面积。 | 跨平台运行环境 | 中等 | https://scikit-image.org/ | 可访问 |
| 生物影像与显微 | OpenSlide | Python API | Python / C | 按缩放层级读取切片缩略图。 | 跨平台运行环境 | 中等 | https://openslide.org/ | 可访问 |
| 生物影像与显微 | ilastik | 无界面模式 | CLI | 指定现有图像分类项目和演示图片进行批处理。 | 跨平台运行环境 | 入门 | https://www.ilastik.org/ | 可访问 |
| 生态与自然调查 | GBIF | 物种记录 API | REST / JSON | 按物种名查询公开分布记录。 | Web / 云端 | 中等 | https://techdocs.gbif.org/en/openapi/ | 可访问 |
| 生态与自然调查 | iNaturalist | Observations API | REST | 用分类编号查询公开观察记录。 | Web / 云端 | 中等 | https://api.inaturalist.org/v1/docs/ | 可访问 |
| 生态与自然调查 | eBird | eBird API | HTTP / JSON | 按地区查询公开鸟类观察信息。 | Web / 云端 | 中等 | https://science.ebird.org/ebird-api | 待核对 |
| 生态与自然调查 | Biodiversity Heritage Library | BHL API | HTTP / JSON | 检索自然史文献与馆藏目录。 | Web / 云端 | 中等 | https://www.biodiversitylibrary.org/docs/api3.html | 待核对 |
| 生态与自然调查 | OBIS | 海洋数据 API | REST / R | 按海区筛选公开生物观察记录。 | Web / 云端 | 中等 | https://api.obis.org/ | 可访问 |
| 生态与自然调查 | WoRMS | 分类名录接口 | REST | 按名称查询海洋物种有效学名。 | Web / 云端 | 中等 | https://www.marinespecies.org/rest/ | 待核对 |
| 生态与自然调查 | Catalogue of Life | ChecklistBank | REST / JSON | 按名录版本检索分类名称。 | Web / 云端 | 中等 | https://www.checklistbank.org/ | 可访问 |
| 生态与自然调查 | vegan | R 包 | R | 对教学样方数据计算多样性指数。 | 跨平台运行环境 | 中等 | https://cran.r-project.org/package=vegan | 可访问 |
| 生态与自然调查 | terra | R 包 | R | 用 rast 读取栅格并检查空间范围。 | 跨平台运行环境 | 中等 | https://rspatial.github.io/terra/ | 可访问 |
| 生态与自然调查 | InVEST | 模型接口 | Python | 加载示例土地利用数据，检查模型参数。 | 跨平台运行环境 | 中等 | https://naturalcapitalproject.stanford.edu/software/invest | 可访问 |
| 建筑与 BIM | Archicad | Python Connection | Python / JSON | 在运行中的 Archicad 上用 ACConnection.connect 连接。 | Windows / macOS | 中等 | https://archicadapi.graphisoft.com/ | 可访问 |
| 建筑与 BIM | Vectorworks | 脚本编辑器 | Python / VectorScript | 通过 vs 模块读取当前图层。 | Windows / macOS | 中等 | https://developer.vectorworks.net/ | 待核对 |
| 建筑与 BIM | Dynamo | 可视化节点 | DesignScript / Python | 在 Revit 中运行图，读取选中构件。 | Windows | 中等 | https://dynamobim.org/ | 可访问 |
| 建筑与 BIM | Navisworks Manage | .NET API | C# | 加载插件访问当前文档的模型树。 | Windows | 进阶 | https://aps.autodesk.com/developer/overview/navisworks | 可访问 |
| 建筑与 BIM | Tekla Structures | Tekla Open API | C# / .NET | 启动模型后用 Model.GetConnectionStatus 检查连接。 | Windows | 进阶 | https://developer.tekla.com/ | 可访问 |
| 建筑与 BIM | IfcOpenShell | IFC API | Python / C++ | 用 ifcopenshell.open 读取 IFC 构件。 | 跨平台运行环境 | 进阶 | https://docs.ifcopenshell.org/ | 可访问 |
| 建筑与 BIM | Bonsai BIM | Blender 插件 | Python / IFC | 在 Blender 内访问已载入的 IFC 模型。 | Windows / macOS / Linux | 进阶 | https://docs.bonsaibim.org/ | 可访问 |
| 建筑与 BIM | Speckle | SDK | Python / C# | 按项目和模型 ID 获取授权版本。 | Web / 云端 | 进阶 | https://docs.speckle.systems/ | 可访问 |
| 建筑与 BIM | 天正建筑 | 宿主图纸接口 | DWG / AutoLISP | 在兼容 AutoCAD 的环境操作普通图元，专有对象需匹配插件。 | Windows | 中等 | https://www.tangent.com.cn/ | 待核对 |
| 建筑与 BIM | 广联达 BIM 土建计量 | 报表交换 | XLSX / Python | 从软件导出工程量报表后按构件编码读取，限文件处理。 | Windows | 入门 | https://www.glodon.com/ | 可访问 |
| 建筑表现与环境 | D5 渲染器 | 模型同步插件 | D5 Sync | 通过支持的建模软件同步场景，脚本控制源模型。 | Windows | 进阶 | https://docs.d5render.com/ | 待核对 |
| 建筑表现与环境 | Lumion | LiveSync | 宿主插件 | 在支持的建模软件更新源模型并同步到渲染器。 | Windows | 进阶 | https://support.lumion.com/ | 可访问 |
| 建筑表现与环境 | Enscape | 实时同步 | 宿主 API | 在兼容的 Revit 或 SketchUp 中控制场景和相机。 | Windows | 中等 | https://docs.chaos.com/ | 可访问 |
| 建筑表现与环境 | Twinmotion | Datasmith | Direct Link | 通过支持的宿主导出器同步模型。 | Windows / macOS | 中等 | https://dev.epicgames.com/documentation/en-us/twinmotion | 可访问 |
| 建筑表现与环境 | V-Ray | 独立渲染器 | CLI / VRScene | 将宿主导出的 .vrscene 交给 Standalone 渲染。 | Windows / macOS / Linux | 入门 | https://docs.chaos.com/ | 可访问 |
| 建筑表现与环境 | KeyShot Studio | 脚本控制台 | Python / lux | 在支持脚本的版本内读取场景树。 | Windows / macOS | 中等 | https://manual.keyshot.com/ | 待核对 |
| 建筑表现与环境 | EnergyPlus | EnergyPlus API | Python / CLI | 通过 Python API 调用本地建筑能耗模型。 | Windows / macOS / Linux | 入门 | https://energyplus.net/ | 可访问 |
| 建筑表现与环境 | OpenStudio | SDK | Ruby / Python | 加载 OSM 建筑模型，读取空间与热区。 | Windows / macOS / Linux | 进阶 | https://openstudio.net/ | 可访问 |
| 建筑表现与环境 | Ladybug Tools | Grasshopper 插件 | Python / Grasshopper | 读取 EPW 气象文件并输出日照图。 | Windows / macOS | 进阶 | https://www.ladybug.tools/ | 可访问 |
| 建筑表现与环境 | Radiance | 命令行工具链 | Shell | 用 oconv 处理场景文件并调用照度计算工具。 | 跨平台运行环境 | 入门 | https://www.radiance-online.org/ | 可访问 |
| 结构与岩土 | PLAXIS | Remote Scripting | Python | 在本机开启脚本服务后通过 plxscripting 连接模型。 | Windows | 中等 | https://bentleysystems.service-now.com/community/ | 可访问 |
| 结构与岩土 | SAFE | CSI API | C# / COM | 使用对应版本的辅助对象获取 SapModel。 | Windows | 进阶 | https://www.csiamerica.com/developer | 可访问 |
| 结构与岩土 | MIDAS CIVIL NX | Open API | REST / JSON | 在 API 支持版本中启用连接并查询模型节点。 | Windows | 中等 | https://support.midasuser.com/ | 待核对 |
| 结构与岩土 | RFEM 6 | Dlubal API | Python / C# | 按已授权版本连接应用并读取模型列表。 | Windows | 中等 | https://apidocs.dlubal.com/ | 可访问 |
| 结构与岩土 | STAAD.Pro | OpenSTAAD | COM / VBA | 连接活动工程并通过 Geometry 对象读取节点。 | Windows | 进阶 | https://www.bentley.com/software/staad/ | 可访问 |
| 结构与岩土 | FLAC3D | 嵌入式解释器 | Python / FISH | 在控制台通过 itasca 模块读取模型状态。 | Windows | 中等 | https://docs.itascacg.com/ | 可访问 |
| 结构与岩土 | PFC | FISH 脚本 | FISH / Python | 在软件内访问已有颗粒模型的统计量。 | Windows | 中等 | https://www.itascacg.com/ | 可访问 |
| 结构与岩土 | Code_Aster | 命令文件 | Python / .comm | 将算例文件提交给本地求解环境。 | Linux | 入门 | https://www.code-aster.org/ | 可访问 |
| 结构与岩土 | CalculiX | ccx | CLI / INP | 按输入文件基名启动结构计算并读取结果。 | 跨平台运行环境 | 入门 | https://www.calculix.de/ | 可访问 |
| 结构与岩土 | PrePoMax | 工程文件交换 | INP / FRD | 导出 CalculiX 输入文件，求解后导入结果。 | Windows | 入门 | https://prepomax.fs.um.si/ | 可访问 |
| 水利与环境 | EPANET | Toolkit | C / C++ | 用项目句柄读取 INP 管网模型。 | 跨平台运行环境 | 进阶 | https://wateranalytics.org/EPANET/ | 待核对 |
| 水利与环境 | EPA SWMM | 求解器 API | C / CLI | 将排水模型交给命令行求解器并保存报告。 | 跨平台运行环境 | 入门 | https://www.epa.gov/water-research/storm-water-management-model-swmm | 可访问 |
| 水利与环境 | PySWMM | Python 包 | Python | 用 Simulation 对象分步读取已配置算例。 | 跨平台运行环境 | 中等 | https://www.pyswmm.org/ | 可访问 |
| 水利与环境 | HEC-RAS | 文件交换 | HDF5 / Python | 读取现有水力模型输出的 HDF 结果。 | Windows | 入门 | https://www.hec.usace.army.mil/software/hec-ras/ | 待核对 |
| 水利与环境 | HEC-HMS | 脚本接口 | Jython | 用兼容版本的脚本运行已有水文项目。 | Windows | 中等 | https://www.hec.usace.army.mil/software/hec-hms/ | 待核对 |
| 水利与环境 | MODFLOW 6 | 求解器 CLI | 输入文件 / Shell | 进入地下水算例目录后运行 mf6。 | 跨平台运行环境 | 入门 | https://modflow6.readthedocs.io/ | 可访问 |
| 水利与环境 | FloPy | Python API | Python | 用 MFSimulation.load 读取 MODFLOW 模拟。 | 跨平台运行环境 | 中等 | https://flopy.readthedocs.io/ | 可访问 |
| 水利与环境 | Delft3D | 输出文件 | NetCDF / Python | 从模型输出读取水位和时间轴。 | 跨平台运行环境 | 入门 | https://oss.deltares.nl/web/delft3d | 可访问 |
| 水利与环境 | SWAT+ | 文件接口 | 文本 / Python | 解析已运行流域模型的输出表。 | 跨平台运行环境 | 入门 | https://swat.tamu.edu/ | 可访问 |
| 水利与环境 | HYSPLIT | 气象轨迹文件 | 文本 / Python | 读取公开气象轨迹示例并绘制路径。 | 跨平台运行环境 | 入门 | https://www.ready.noaa.gov/HYSPLIT.php | 待核对 |
| 交通与物流 | SUMO | TraCI | Python / TCP | 通过 traci.start 启动交通仿真并逐步读取车辆状态。 | 跨平台运行环境 | 中等 | https://sumo.dlr.de/docs/ | 可访问 |
| 交通与物流 | MATSim | Java API | Java / XML | 加载路网和出行计划，运行现有场景。 | 跨平台运行环境 | 中等 | https://www.matsim.org/ | 可访问 |
| 交通与物流 | PTV Vissim | COM | Python / VBA | 在许可支持时连接 Vissim 实例，读取路网对象。 | Windows | 中等 | https://www.ptvgroup.com/ | 可访问 |
| 交通与物流 | PTV Visum | COM | Python / VBA | 通过 Visum 对象访问交通需求模型与矩阵。 | Windows | 中等 | https://www.ptvgroup.com/ | 可访问 |
| 交通与物流 | AnyLogic | 模型动作 | Java | 在模型内部编写事件处理代码并读取统计数据。 | Windows / macOS / Linux | 中等 | https://anylogic.help/ | 待核对 |
| 交通与物流 | FlexSim | 模型脚本 | FlexScript | 在触发器或流程中读取对象属性和队列长度。 | Windows | 中等 | https://docs.flexsim.com/ | 可访问 |
| 交通与物流 | SimPy | 事件仿真 API | Python | 在 Environment 中注册进程并运行排队模型。 | 跨平台运行环境 | 中等 | https://simpy.readthedocs.io/ | 可访问 |
| 交通与物流 | OR-Tools | 优化库 | Python / C++ | 用 RoutingModel 建立配送路径模型。 | 跨平台运行环境 | 进阶 | https://developers.google.com/optimization | 可访问 |
| 交通与物流 | OSMnx | Python API | Python | 加载 GraphML 路网或按地区获取公开道路数据。 | 跨平台运行环境 | 中等 | https://osmnx.readthedocs.io/ | 可访问 |
| 交通与物流 | OpenTripPlanner | GraphQL API | HTTP / GraphQL | 向已部署的服务查询公共交通路线。 | 跨平台运行环境 | 中等 | https://docs.opentripplanner.org/ | 可访问 |
| 遥感与地学 | Google Earth Engine | 云端 API | Python / JavaScript | 认证已获准的项目，查询公开影像集合。 | Web / 云端 | 中等 | https://developers.google.com/earth-engine/ | 可访问 |
| 遥感与地学 | ENVI | ENVI API | IDL | 在许可环境启动 ENVI 会话并打开栅格。 | Windows / macOS / Linux | 中等 | https://www.nv5geospatialsoftware.com/docs/ | 可访问 |
| 遥感与地学 | ESA SNAP | Graph Processing Tool | gpt / XML | 运行已保存的遥感预处理流程图。 | Windows / macOS / Linux | 中等 | https://step.esa.int/main/toolboxes/snap/ | 可访问 |
| 遥感与地学 | GRASS GIS | 模块接口 | Python / Shell | 在项目环境用 grass.script 调用栅格模块。 | 跨平台运行环境 | 中等 | https://grass.osgeo.org/grass-stable/manuals/ | 可访问 |
| 遥感与地学 | SAGA GIS | saga_cmd | CLI | 列举可用工具库后按工具标识执行。 | 跨平台运行环境 | 入门 | https://saga-gis.sourceforge.io/ | 可访问 |
| 遥感与地学 | GeoPandas | Python API | Python | 通过 read_file 打开矢量数据并检查坐标系。 | 跨平台运行环境 | 中等 | https://geopandas.org/ | 可访问 |
| 遥感与地学 | Rasterio | 栅格 API | Python | 以只读模式打开 GeoTIFF 读取波段。 | 跨平台运行环境 | 中等 | https://rasterio.readthedocs.io/ | 可访问 |
| 遥感与地学 | GeoServer | REST API | HTTP / JSON | 在获准的服务上查询工作区和图层。 | 跨平台运行环境 | 中等 | https://docs.geoserver.org/ | 可访问 |
| 遥感与地学 | PostGIS | 空间 SQL | PostgreSQL | 在启用扩展的数据库中查询几何类型和范围。 | 跨平台运行环境 | 中等 | https://postgis.net/documentation/ | 可访问 |
| 遥感与地学 | GMT | 命令行 | Shell / PyGMT | 用现代模式脚本生成地形图。 | 跨平台运行环境 | 入门 | https://docs.generic-mapping-tools.org/ | 可访问 |
| 金融行情与量化 | Wind 金融终端 | WindPy | Python | 有数据权限时启动 w.start 并检查连接状态。 | Windows | 中等 | https://www.wind.com.cn/ | 可访问 |
| 金融行情与量化 | 同花顺 iFinD | iFinD 数据接口 | Python / SDK | 安装授权插件后按账号范围调用历史数据接口。 | Windows | 进阶 | https://www.51ifind.com/ | 可访问 |
| 金融行情与量化 | Bloomberg Terminal | Desktop API | BLPAPI / Python | 在已登录终端上建立本地会话，按权限读取参考数据。 | Windows | 中等 | https://www.bloomberg.com/professional/support/api-library/ | 待核对 |
| 金融行情与量化 | LSEG Workspace | Data Library | Python | 在桌面会话或已授权平台会话中读取历史数据。 | 跨平台运行环境 | 中等 | https://developers.lseg.com/ | 可访问 |
| 金融行情与量化 | Tushare Pro | 数据 API | Python / HTTP | 配置个人令牌后查询股票基础信息。 | Web / 云端 | 中等 | https://tushare.pro/document/2 | 可访问 |
| 金融行情与量化 | AKShare | Python 包 | Python | 按文档选择公开市场数据函数并检查返回列。 | 跨平台运行环境 | 中等 | https://akshare.akfamily.xyz/ | 可访问 |
| 金融行情与量化 | 聚宽 JoinQuant | JQData | Python / jqdatasdk | 用获授权账号查询交易日历和历史行情。 | Web / 云端 | 中等 | https://www.joinquant.com/ | 可访问 |
| 金融行情与量化 | 米筐 RiceQuant | RQData | Python / rqdatac | 初始化本地授权后读取可用交易日历。 | Web / 云端 | 中等 | https://www.ricequant.com/ | 可访问 |
| 金融行情与量化 | QuantLib | 定价库接口 | C++ / Python | 用日期和利率对象复现教材计算。 | 跨平台运行环境 | 进阶 | https://www.quantlib.org/ | 可访问 |
| 金融行情与量化 | Backtrader | 回测框架 | Python | 向 Cerebro 加载本地历史数据进行离线回测。 | 跨平台运行环境 | 中等 | https://www.backtrader.com/docu/ | 可访问 |
| 经济与公共数据 | FRED | FRED API | REST / JSON | 通过序列编号查询公开宏观经济指标。 | Web / 云端 | 中等 | https://fred.stlouisfed.org/docs/api/fred/ | 可访问 |
| 经济与公共数据 | 世界银行 WDI | Indicators API | HTTP / JSON | 按国家代码、年份和指标编号查询数据。 | Web / 云端 | 中等 | https://datahelpdesk.worldbank.org/ | 可访问 |
| 经济与公共数据 | OECD Data Explorer | SDMX API | HTTP / CSV | 按数据流标识和维度筛选统计序列。 | Web / 云端 | 入门 | https://data-explorer.oecd.org/ | 可访问 |
| 经济与公共数据 | Eurostat | Statistics API | JSON-stat | 使用数据集代码查询地区统计。 | Web / 云端 | 中等 | https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/ | 可访问 |
| 经济与公共数据 | UN Comtrade | Comtrade API | HTTP / Python | 按年份、商品编码和贸易伙伴查询公开数据。 | Web / 云端 | 中等 | https://comtradeplus.un.org/ | 待核对 |
| 经济与公共数据 | 美国人口普查局 Census | Data API | HTTP / JSON | 按数据集年份和地区读取统计变量。 | Web / 云端 | 中等 | https://www.census.gov/data/developers.html | 待核对 |
| 经济与公共数据 | SEC EDGAR | data.sec.gov | REST / JSON | 使用合规身份标识按 CIK 读取公开公司披露。 | Web / 云端 | 中等 | https://www.sec.gov/search-filings/edgar-application-programming-interfaces | 待核对 |
| 经济与公共数据 | EViews | COM Automation | VBA / Python | 用自动化对象打开工作文件并读取变量。 | Windows | 进阶 | https://www.eviews.com/ | 待核对 |
| 经济与公共数据 | Gretl | gretlcli | Hansl 脚本 | 在命令行以批处理方式执行计量分析脚本。 | Windows / macOS / Linux | 中等 | https://gretl.sourceforge.net/ | 可访问 |
| 经济与公共数据 | statsmodels | Python API | Python | 用 OLS 拟合教学数据并查看回归摘要。 | 跨平台运行环境 | 中等 | https://www.statsmodels.org/ | 可访问 |
| 心理学与行为研究 | PsychoPy | Builder / Coder | Python | 在 Coder 运行演示任务，导出反应时间记录。 | 跨平台运行环境 | 中等 | https://www.psychopy.org/ | 可访问 |
| 心理学与行为研究 | PsychoJS | 浏览器实验 | JavaScript | 用 Builder 导出的网页脚本呈现刺激材料。 | Web / 云端 | 中等 | https://github.com/psychopy/psychojs | 可访问 |
| 心理学与行为研究 | jsPsych | 实验插件 | JavaScript | 用时间线编排任务，在浏览器中收集按键事件。 | Web / 云端 | 进阶 | https://www.jspsych.org/ | 可访问 |
| 心理学与行为研究 | OpenSesame | 内嵌脚本 | Python | 在实验流程插入 inline_script 项目。 | 跨平台运行环境 | 中等 | https://osdoc.cogsci.nl/ | 可访问 |
| 心理学与行为研究 | jamovi | jmv 包 | R | 通过分析语法在 R 中复现统计结果。 | 跨平台运行环境 | 中等 | https://www.jamovi.org/ | 可访问 |
| 心理学与行为研究 | JASP | 数据文件交换 | CSV / R | 整理变量类型并导入数据表，在软件内选择分析。 | 跨平台运行环境 | 入门 | https://jasp-stats.org/ | 可访问 |
| 心理学与行为研究 | lavaan | R 包 | R | 指定测量模型和数据，用 cfa 拟合。 | 跨平台运行环境 | 中等 | https://lavaan.ugent.be/ | 可访问 |
| 心理学与行为研究 | Mplus | 输入文件 | INP / CLI | 通过命令行提交 .inp 模型并解析输出。 | 跨平台运行环境 | 入门 | https://www.statmodel.com/ | 可访问 |
| 心理学与行为研究 | Qualtrics | 调查 API | REST / JSON | 在授权账号中查询问卷定义和匿名汇总。 | Web / 云端 | 中等 | https://api.qualtrics.com/ | 可访问 |
| 心理学与行为研究 | LimeSurvey | RemoteControl 2 | JSON-RPC | 在已启用接口的站点读取问卷结构。 | Web / 云端 | 中等 | https://www.limesurvey.org/manual/RemoteControl_2_API | 可访问 |
| 质性研究与社会科学 | NVivo | 项目交换 | REFI-QDA / QDPX | 用支持的版本导出项目，读取编码结构，注意跨软件兼容性。 | Windows / macOS | 中等 | https://lumivero.com/products/nvivo/ | 可访问 |
| 质性研究与社会科学 | MAXQDA | 项目交换 | REFI-QDA / QDPX | 通过交换文件分析已有编码和文档目录。 | Windows / macOS | 中等 | https://www.maxqda.com/help/ | 可访问 |
| 质性研究与社会科学 | ATLAS.ti | 项目交换 | REFI-QDA / QDPX | 通过桌面端导出交换文件并解析编码表。 | Windows / macOS | 中等 | https://atlasti.com/ | 可访问 |
| 质性研究与社会科学 | Taguette | 文件导入导出 | 文本 / CSV | 导出标签和摘录再做汇总。 | 跨平台运行环境 | 入门 | https://www.taguette.org/ | 可访问 |
| 质性研究与社会科学 | Gephi | 图数据文件 | GEXF / CSV | 生成节点和边表后导入数据实验室。 | 跨平台运行环境 | 入门 | https://gephi.org/ | 可访问 |
| 质性研究与社会科学 | NetworkX | 图算法接口 | Python | 从边列表建图并查询连通分量。 | 跨平台运行环境 | 中等 | https://networkx.org/ | 可访问 |
| 质性研究与社会科学 | igraph | 图分析库 | R / Python | 读取 GraphML 文件并计算网络统计量。 | 跨平台运行环境 | 中等 | https://igraph.org/ | 可访问 |
| 质性研究与社会科学 | Cytoscape | CyREST | HTTP / Python | 通过本机应用的 REST 服务读取当前网络图。 | 跨平台运行环境 | 中等 | https://cytoscape.org/ | 可访问 |
| 质性研究与社会科学 | OpenRefine | 操作历史 | JSON / GREL | 提取清洗步骤并应用到相同结构的数据副本。 | 跨平台运行环境 | 中等 | https://openrefine.org/docs | 可访问 |
| 质性研究与社会科学 | Orange Data Mining | Python Script 组件 | Python | 读取工作流上游的 in_data 并返回新表。 | 跨平台运行环境 | 中等 | https://orangedatamining.com/ | 可访问 |
| 语言与翻译 | Praat | Praat 脚本 | CLI / Praat | 用 --run 运行语音标注或测量脚本。 | 跨平台运行环境 | 入门 | https://www.fon.hum.uva.nl/praat/ | 可访问 |
| 语言与翻译 | ELAN | 标注文件 | EAF / XML | 解析时间槽与多层标注，生成字幕对照表。 | 跨平台运行环境 | 入门 | https://archive.mpi.nl/tla/elan | 可访问 |
| 语言与翻译 | AntConc | 语料文件接口 | TXT / Python | 按语料分组生成 UTF-8 文本后导入检索。 | 跨平台运行环境 | 入门 | https://www.laurenceanthony.net/software/antconc/ | 待核对 |
| 语言与翻译 | Trados Studio | 插件 SDK | C# / .NET | 在桌面端加载插件访问翻译项目与双语段落。 | Windows | 进阶 | https://developers.rws.com/ | 可访问 |
| 语言与翻译 | OmegaT | 脚本窗口 | Groovy | 通过脚本环境读取活动项目的翻译单元。 | 跨平台运行环境 | 中等 | https://omegat.org/ | 待核对 |
| 语言与翻译 | DeepL | 翻译 API | HTTP / SDK | 用 API 账号查询支持的语言并提交授权文本。 | Web / 云端 | 进阶 | https://developers.deepl.com/ | 可访问 |
| 语言与翻译 | spaCy | 语言处理管线 | Python | 加载对应语言模型并处理示例句子。 | 跨平台运行环境 | 中等 | https://spacy.io/ | 可访问 |
| 语言与翻译 | NLTK | Python 包 | Python | 按所选任务安装相应语料资源并运行分词。 | 跨平台运行环境 | 中等 | https://www.nltk.org/ | 可访问 |
| 语言与翻译 | jieba 结巴分词 | Python 包 | Python | 用 cut 处理中文文本，按需加载专业词典。 | 跨平台运行环境 | 中等 | https://github.com/fxsjy/jieba | 可访问 |
| 语言与翻译 | Whisper | 本地命令行 | Python / CLI | 指定本地音频文件和语言导出带时间戳的文本。 | 跨平台运行环境 | 入门 | https://github.com/openai/whisper | 可访问 |
| 法学与数字人文 | CourtListener | REST API | HTTP / JSON | 按法院和日期查询公开裁判文书元数据。 | Web / 云端 | 中等 | https://www.courtlistener.com/help/api/ | 可访问 |
| 法学与数字人文 | EUR-Lex | 公开数据服务 | SPARQL / RDF | 按 CELEX 编号查询欧盟法规元数据。 | Web / 云端 | 中等 | https://eur-lex.europa.eu/ | 待核对 |
| 法学与数字人文 | 英国立法数据库 | 文档接口 | XML / RDF | 按法规类型和年份读取公开文本。 | Web / 云端 | 中等 | https://www.legislation.gov.uk/developer | 可访问 |
| 法学与数字人文 | GovInfo | 公开 API | HTTPS / JSON | 用授权密钥按集合检索公开法律文件。 | Web / 云端 | 中等 | https://api.govinfo.gov/ | 可访问 |
| 法学与数字人文 | 美国国会 Congress.gov | 国会 API | REST / JSON | 按届次查询议案和审议状态。 | Web / 云端 | 中等 | https://api.congress.gov/ | 可访问 |
| 法学与数字人文 | Wikidata | Query Service | SPARQL | 查询公开人物、地名和作品关系。 | Web / 云端 | 中等 | https://query.wikidata.org/ | 待核对 |
| 法学与数字人文 | 维基百科 | MediaWiki API | HTTP / JSON | 按页面标题读取公开条目和修订元数据。 | Web / 云端 | 中等 | https://www.mediawiki.org/wiki/API:Main_page | 待核对 |
| 法学与数字人文 | Perseus 古典文库 | 文本仓库 | TEI / XML | 按作品目录读取公开授权的古典文献。 | Web / 云端 | 中等 | https://github.com/PerseusDL/ | 可访问 |
| 法学与数字人文 | Omeka S | 资源 API | REST / JSON-LD | 读取已公开的馆藏、条目和数字展品。 | Web / 云端 | 中等 | https://omeka.org/s/docs/developer/ | 可访问 |
| 法学与数字人文 | Transkribus | 平台 API | HTTP / JSON | 在获授权馆藏中读取已有文档和转写结果。 | Web / 云端 | 中等 | https://www.transkribus.org/ | 可访问 |
| 文献与科研数据 | OpenAlex | Works API | REST / JSON | 按作者或 DOI 查询论文及引用关系。 | Web / 云端 | 中等 | https://developers.openalex.org/ | 可访问 |
| 文献与科研数据 | Crossref | REST API | JSON / HTTP | 用 DOI 查询出版物元数据。 | Web / 云端 | 中等 | https://www.crossref.org/documentation/retrieve-metadata/rest-api/ | 可访问 |
| 文献与科研数据 | Semantic Scholar | Academic Graph API | HTTP / JSON | 按论文标识选择标题和引用字段。 | Web / 云端 | 中等 | https://www.semanticscholar.org/product/api | 可访问 |
| 文献与科研数据 | arXiv | 查询 API | Atom / XML | 按分类或论文编号读取预印本摘要。 | Web / 云端 | 中等 | https://info.arxiv.org/help/api/ | 可访问 |
| 文献与科研数据 | DataCite | REST API | JSON:API | 按 DOI 查询科研数据集的作者和许可。 | Web / 云端 | 中等 | https://support.datacite.org/ | 可访问 |
| 文献与科研数据 | ORCID | Public API | OAuth / REST | 按研究者标识读取公开学术记录。 | Web / 云端 | 中等 | https://info.orcid.org/documentation/ | 可访问 |
| 文献与科研数据 | Zenodo | Records API | REST / JSON | 用记录编号获取公开数据集的文件清单。 | Web / 云端 | 中等 | https://developers.zenodo.org/ | 可访问 |
| 文献与科研数据 | EndNote | 文献交换 | RIS / XML | 桌面端导出参考文献后解析作者和期刊字段。 | Windows / macOS | 中等 | https://endnote.com/ | 可访问 |
| 文献与科研数据 | JabRef | 书目文件 | BibTeX / BibLaTeX | 直接读取 .bib 文献库副本检查重复引用键。 | Windows / macOS / Linux | 入门 | https://docs.jabref.org/ | 可访问 |
| 文献与科研数据 | Overleaf | Git 集成 | Git / LaTeX | 在支持 Git 的套餐中克隆授权项目，或使用源文件压缩包。 | Web / 云端 | 中等 | https://docs.overleaf.com/ | 可访问 |
| 教学与数学 | GeoGebra | Apps API | JavaScript | 嵌入活动后通过 evalCommand 操作几何对象。 | Web / 云端 | 中等 | https://geogebra.github.io/docs/reference/en/GeoGebra_Apps_API/ | 可访问 |
| 教学与数学 | Desmos | Calculator API | JavaScript | 申请 API 密钥后在网页组件调用 setExpression。 | Web / 云端 | 中等 | https://www.desmos.com/api/ | 可访问 |
| 教学与数学 | SageMath | Sage 解释器 | Python / Sage | 在 Sage 会话中载入符号计算脚本。 | 跨平台运行环境 | 中等 | https://doc.sagemath.org/ | 可访问 |
| 教学与数学 | SymPy | Python 包 | Python | 用 symbols 定义数学符号并求解方程。 | 跨平台运行环境 | 中等 | https://docs.sympy.org/ | 可访问 |
| 教学与数学 | Maple | OpenMaple | C / Java | 在具备本地许可的环境初始化计算内核。 | 跨平台运行环境 | 中等 | https://www.maplesoft.com/support/help/ | 待核对 |
| 教学与数学 | Maxima | 批处理 | Maxima / CLI | 用 batch 读取符号运算脚本。 | 跨平台运行环境 | 入门 | https://maxima.sourceforge.io/ | 可访问 |
| 教学与数学 | GNUplot | 命令行 | Gnuplot 脚本 | 向 gnuplot 提交绘图文件，输出 SVG 或 PNG。 | 跨平台运行环境 | 入门 | https://www.gnuplot.info/ | 待核对 |
| 教学与数学 | GNU PSPP | pspp | 统计语法 / CLI | 向 pspp 命令提交统计语法文件。 | 跨平台运行环境 | 入门 | https://www.gnu.org/software/pspp/ | 待核对 |
| 教学与数学 | WeBWorK | 题目文件 | Perl / PG | 编写 PG 题目并在课程测试环境预览。 | Web / 云端 | 入门 | https://webwork.maa.org/wiki/ | 可访问 |
| 教学与数学 | H5P | 内容包 | JSON / JavaScript | 在支持 H5P 的教学系统导入交互课件包。 | Web / 云端 | 中等 | https://h5p.org/documentation | 可访问 |
| 农业与气象 | APSIM Next Generation | Models 命令行 | JSON / CLI | 在安装目录调用 Models 运行 .apsimx 农业示例项目。 | 跨平台运行环境 | 入门 | https://docs.apsim.info/docs/usage/commandline/command-line-basics | 可访问 |
| 农业与气象 | DSSAT | 批量运行 | 批处理文件 | 使用已有田间试验数据与批处理文件运行作物模型。 | Windows | 入门 | https://dssat.net/ | 可访问 |
| 农业与气象 | AquaCrop-OSPy | Python 包 | Python | 读取示例天气文件并运行作物水分模型。 | 跨平台运行环境 | 中等 | https://github.com/aquacropos/aquacrop | 可访问 |
| 农业与气象 | PCSE | 模型接口 | Python | 用天气数据提供器加载公开作物模型样例。 | 跨平台运行环境 | 中等 | https://pcse.readthedocs.io/ | 可访问 |
| 农业与气象 | NASA POWER | 气象 API | HTTP / JSON | 按经纬度和日期查询辐射、温度与降水。 | Web / 云端 | 中等 | https://power.larc.nasa.gov/docs/ | 可访问 |
| 农业与气象 | Copernicus CDS | CDS API | Python / cdsapi | 接受数据集条款后按区域和时间下载气候数据。 | Web / 云端 | 中等 | https://cds.climate.copernicus.eu/ | 可访问 |
| 农业与气象 | Open-Meteo | 天气 API | HTTP / JSON | 按坐标请求天气变量并指定时区。 | Web / 云端 | 中等 | https://open-meteo.com/en/docs | 可访问 |
| 农业与气象 | MetPy | Python API | Python | 用带单位的气象变量计算教学示例。 | 跨平台运行环境 | 中等 | https://unidata.github.io/MetPy/ | 可访问 |
| 农业与气象 | xarray | 数据接口 | Python / NetCDF | 用 open_dataset 打开气象数据集并选取时间维度。 | 跨平台运行环境 | 中等 | https://docs.xarray.dev/ | 可访问 |
| 农业与气象 | Panoply | 文件接口 | NetCDF / HDF | 在桌面客户端打开脚本预处理后的网格数据。 | Windows / macOS / Linux | 入门 | https://www.giss.nasa.gov/tools/panoply/ | 可访问 |
| 天文与物理 | Astropy | Python 包 | Python / FITS | 用 fits.open 检查天文图像和头字段。 | 跨平台运行环境 | 中等 | https://docs.astropy.org/ | 可访问 |
| 天文与物理 | Stellarium | Remote Control 插件 | HTTP / JSON | 启用本地插件后读取当前视场信息。 | 跨平台运行环境 | 进阶 | https://stellarium.org/doc/1.x/remoteControlDoc.html | 可访问 |
| 天文与物理 | SAOImage DS9 | XPA | 命令行 / Tcl | 通过 xpaget 查询运行中窗口的当前帧。 | 跨平台运行环境 | 入门 | https://sites.google.com/cfa.harvard.edu/saoimageds9/ | 可访问 |
| 天文与物理 | TOPCAT | STILTS | CLI / Java | 通过 STILTS 对天文目录文件进行交叉匹配。 | 跨平台运行环境 | 入门 | https://www.star.bris.ac.uk/mbt/topcat/ | 可访问 |
| 天文与物理 | Aladin Desktop | SAMP | Java / Python | 在本地 SAMP 集线器中交换星表和图像。 | 跨平台运行环境 | 中等 | https://aladin.cds.unistra.fr/ | 可访问 |
| 天文与物理 | CERN ROOT | PyROOT | Python / C++ | 用 TFile 打开教学数据并读取直方图。 | 跨平台运行环境 | 进阶 | https://root.cern/ | 可访问 |
| 天文与物理 | QuTiP | Python 包 | Python | 构建量子态对象并计算期望值。 | 跨平台运行环境 | 中等 | https://qutip.readthedocs.io/ | 可访问 |
| 天文与物理 | Qiskit | Python SDK | Python | 在本机创建量子电路并打印门序列。 | 跨平台运行环境 | 进阶 | https://quantum.cloud.ibm.com/docs/ | 可访问 |
| 天文与物理 | PennyLane | Python 包 | Python | 在本地模拟设备上运行 QNode 示例。 | 跨平台运行环境 | 中等 | https://docs.pennylane.ai/ | 可访问 |
| 天文与物理 | Lightkurve | Python 包 | Python | 读取公开天文光变曲线并绘图。 | 跨平台运行环境 | 中等 | https://lightkurve.github.io/lightkurve/ | 可访问 |
| 摄影与视觉制作 | darktable | darktable-cli | CLI / XMP | 读取照片和已有 XMP 调整参数导出副本。 | Windows / macOS / Linux | 入门 | https://docs.darktable.org/ | 可访问 |
| 摄影与视觉制作 | RawTherapee | rawtherapee-cli | CLI / PP3 | 用预设批量转换 RAW 照片。 | Windows / macOS / Linux | 入门 | https://rawpedia.rawtherapee.com/ | 可访问 |
| 摄影与视觉制作 | ExifTool | 命令行 | Perl / JSON | 加 -json 参数读取照片元数据。 | Windows / macOS / Linux | 入门 | https://exiftool.org/ | 可访问 |
| 摄影与视觉制作 | LibRaw | 解码 API | C++ | 打开相机原始文件并查询尺寸和色彩信息。 | Windows / macOS / Linux | 进阶 | https://www.libraw.org/ | 可访问 |
| 摄影与视觉制作 | Pillow | Python API | Python | 通过 Image.open 获取图像尺寸和模式。 | 跨平台运行环境 | 中等 | https://pillow.readthedocs.io/ | 可访问 |
| 摄影与视觉制作 | OpenImageIO | oiiotool | CLI / Python | 通过 --info 查看图像通道与属性。 | Windows / macOS / Linux | 入门 | https://openimageio.readthedocs.io/ | 可访问 |
| 摄影与视觉制作 | GraphicsMagick | gm | CLI | 调用 gm identify 检查图片信息。 | Windows / macOS / Linux | 入门 | https://www.graphicsmagick.org/ | 待核对 |
| 摄影与视觉制作 | Scribus | Scripter | Python | 在脚本菜单中读取当前排版文档的页数。 | Windows / macOS / Linux | 中等 | https://www.scribus.net/ | 待核对 |
| 摄影与视觉制作 | Affinity Designer | 文件交换 | SVG / PDF | 用脚本生成矢量文件再由应用打开，限文件交换。 | Windows / macOS | 入门 | https://affinity.serif.com/ | 可访问 |
| 摄影与视觉制作 | Canva 可画 | Connect APIs | REST / OAuth | 注册开发者集成后读取获授权设计列表。 | Web / 云端 | 中等 | https://www.canva.dev/docs/connect/ | 可访问 |
| 影视与动画 | DaVinci Resolve 达芬奇 | Scripting API | Python / Lua | 先用内置控制台获取项目管理器，外部连接取决于版本与脚本设置。 | Windows / macOS / Linux | 中等 | https://www.blackmagicdesign.com/products/davinciresolve | 可访问 |
| 影视与动画 | Nuke | Python API | Python | 在 Script Editor 调用 nuke.allNodes 查看节点。 | Windows / macOS / Linux | 中等 | https://learn.foundry.com/nuke/developers/ | 待核对 |
| 影视与动画 | Natron | Python API | Python | 通过脚本编辑器读取合成工程中的节点。 | Windows / macOS / Linux | 中等 | https://natron.readthedocs.io/ | 可访问 |
| 影视与动画 | OpenToonz | ToonzScript | JavaScript | 在兼容版本的脚本控制台读取场景或渲染参数。 | Windows / macOS / Linux | 中等 | https://opentoonz.readthedocs.io/ | 可访问 |
| 影视与动画 | Synfig Studio | synfig CLI | SIF / CLI | 将动画工程交给命令行渲染器。 | Windows / macOS / Linux | 入门 | https://wiki.synfig.org/ | 可访问 |
| 影视与动画 | Kdenlive | MLT 文件交换 | XML / melt | 导出渲染脚本或 MLT 场景后交给渲染器。 | Windows / macOS / Linux | 入门 | https://docs.kdenlive.org/ | 可访问 |
| 影视与动画 | Shotcut | MLT XML | XML / CLI | 解析项目副本中的片段顺序与时间信息。 | Windows / macOS / Linux | 入门 | https://shotcut.org/ | 可访问 |
| 影视与动画 | OpenTimelineIO | Python API | Python / OTIO | 通过适配器读取剪辑时间线。 | 跨平台运行环境 | 中等 | https://opentimelineio.readthedocs.io/ | 可访问 |
| 影视与动画 | Remotion | 渲染 API | TypeScript / React | 在 Node 环境选择合成并调用 renderMedia。 | 跨平台运行环境 | 中等 | https://www.remotion.dev/docs/ | 可访问 |
| 影视与动画 | VLC | LibVLC | C / Python | 创建播放器实例并查询媒体状态。 | Windows / macOS / Linux | 中等 | https://videolan.videolan.me/vlc/ | 可访问 |
| 音乐与音频 | Ableton Live | Live Object Model | Max for Live | 用支持 Max for Live 的版本访问轨道和设备。 | Windows / macOS / Linux | 中等 | https://docs.cycling74.com/ | 可访问 |
| 音乐与音频 | FL Studio | MIDI Scripting | Python | 在硬件控制器脚本里响应 MIDI 事件。 | Windows / macOS | 中等 | https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/ | 待核对 |
| 音乐与音频 | Logic Pro | Scripter | JavaScript | 在 MIDI FX 插件中使用 HandleMIDI 处理音符事件。 | macOS | 中等 | https://support.apple.com/logic-pro | 可访问 |
| 音乐与音频 | MuseScore Studio | 插件 / CLI | QML / JavaScript | 使用插件读取乐谱，或用命令行将乐谱导出为 PDF。 | Windows / macOS / Linux | 进阶 | https://handbook.musescore.org/ | 可访问 |
| 音乐与音频 | LilyPond | 命令行 | LilyPond / Scheme | 把 .ly 乐谱文件编译成排版结果。 | Windows / macOS / Linux | 入门 | https://lilypond.org/ | 可访问 |
| 音乐与音频 | Sonic Pi | 内置代码环境 | Ruby DSL | 在工作区运行节奏和旋律脚本。 | Windows / macOS / Linux | 中等 | https://sonic-pi.net/ | 可访问 |
| 音乐与音频 | SuperCollider | sclang | SuperCollider | 从语言解释器向合成服务器发送音频任务。 | Windows / macOS / Linux | 中等 | https://doc.sccode.org/ | 可访问 |
| 音乐与音频 | Pure Data | 消息接口 | Pd / OSC | 在补丁内配置接收对象，读取本机 OSC 消息。 | Windows / macOS / Linux | 中等 | https://puredata.info/ | 待核对 |
| 音乐与音频 | librosa | 音频分析 API | Python | 读取本地音频并计算节拍与频谱。 | 跨平台运行环境 | 中等 | https://librosa.org/doc/ | 可访问 |
| 音乐与音频 | SoX | sox / soxi | CLI | 通过 soxi 读取音频时长和采样率。 | Windows / macOS / Linux | 入门 | https://sox.sourceforge.net/ | 可访问 |
| 财会与经营 | SAP S/4HANA | 业务 API | OData / REST | 按系统版本和通信场景查询授权业务对象。 | Web / 云端 | 中等 | https://api.sap.com/ | 可访问 |
| 财会与经营 | Oracle NetSuite | SuiteTalk REST | OAuth / JSON | 启用对应服务后按角色访问记录目录。 | Web / 云端 | 中等 | https://docs.oracle.com/en/cloud/saas/netsuite/ | 可访问 |
| 财会与经营 | Zoho Books | Books API | OAuth / REST | 取得组织编号后读取获准的会计科目。 | Web / 云端 | 中等 | https://www.zoho.com/books/api/v3/ | 待核对 |
| 财会与经营 | GnuCash | 报表交换 | CSV / Python | 导出交易记录后按账户汇总，限文件读取。 | Windows / macOS / Linux | 入门 | https://www.gnucash.org/docs.phtml | 可访问 |
| 财会与经营 | Beancount | 账本解析器 | Python | 用 loader.load_file 读取纯文本账本和错误列表。 | 跨平台运行环境 | 中等 | https://beancount.github.io/ | 可访问 |
| 财会与经营 | hledger | CLI | Journal / CSV | 通过 hledger balance 查看本地账本余额。 | 跨平台运行环境 | 入门 | https://hledger.org/ | 可访问 |
| 财会与经营 | Ledger | 命令行 | Journal / Shell | 传入账本文件后运行 balance 查询。 | 跨平台运行环境 | 入门 | https://ledger-cli.org/ | 可访问 |
| 财会与经营 | Frappe Books | 报表导出 | CSV / 表格 | 导出财务报表再用脚本读取，不直接操作账套。 | Windows / macOS / Linux | 入门 | https://docs.frappe.io/books/ | 可访问 |
| 财会与经营 | Square | 开发者 API | REST / SDK | 通过沙箱凭据读取门店列表。 | Web / 云端 | 进阶 | https://developer.squareup.com/docs | 可访问 |
| 财会与经营 | PayPal | REST API | OAuth 2.0 | 用沙箱环境查询测试订单状态。 | Web / 云端 | 中等 | https://developer.paypal.com/docs/ | 可访问 |
| 数据可视化 | D3.js | 网页模块 | JavaScript / SVG | 绑定本地数据并在浏览器中渲染图表。 | 跨平台运行环境 | 中等 | https://d3js.org/ | 可访问 |
| 数据可视化 | Apache ECharts | JS API | JavaScript | 获取图表实例后调用 setOption。 | 跨平台运行环境 | 中等 | https://echarts.apache.org/ | 可访问 |
| 数据可视化 | Plotly | 图表 API | Python / JavaScript | 从数据表构建图形对象并导出 HTML。 | 跨平台运行环境 | 中等 | https://plotly.com/python/ | 可访问 |
| 数据可视化 | Matplotlib | pyplot | Python | 创建 Figure 和 Axes 后保存图片。 | 跨平台运行环境 | 中等 | https://matplotlib.org/ | 可访问 |
| 数据可视化 | Seaborn | 统计绘图 API | Python | 传入 DataFrame 和字段映射绘图。 | 跨平台运行环境 | 中等 | https://seaborn.pydata.org/ | 可访问 |
| 数据可视化 | ggplot2 | R 包 | R | 用图层和美学映射生成矢量图。 | 跨平台运行环境 | 中等 | https://ggplot2.tidyverse.org/ | 可访问 |
| 数据可视化 | Vega-Lite | 图形规范 | JSON / JavaScript | 生成图形配置并交给 Vega Embed 渲染。 | 跨平台运行环境 | 中等 | https://vega.github.io/vega-lite/ | 待核对 |
| 数据可视化 | Bokeh | Python API | Python | 生成本地交互网页或启动 Bokeh 服务。 | 跨平台运行环境 | 中等 | https://docs.bokeh.org/ | 可访问 |
| 数据可视化 | Streamlit | streamlit run | Python | 进入项目目录运行应用脚本，在浏览器预览。 | 跨平台运行环境 | 中等 | https://docs.streamlit.io/ | 可访问 |
| 数据可视化 | DAX Studio | 模型连接 | DAX / XMLA | 选择本地打开的 Power BI 模型并执行只读查询。 | Windows | 中等 | https://daxstudio.org/ | 可访问 |
| 数据工程 | pandas | DataFrame API | Python | 用 read_excel 或 read_csv 读取表格并检查列类型。 | 跨平台运行环境 | 中等 | https://pandas.pydata.org/docs/ | 可访问 |
| 数据工程 | Polars | LazyFrame API | Python / Rust | 用 scan_parquet 构建延迟查询。 | 跨平台运行环境 | 中等 | https://docs.pola.rs/ | 可访问 |
| 数据工程 | DuckDB | CLI / 嵌入式数据库 | SQL / Python | 直接查询本地 Parquet 和 CSV 数据。 | 跨平台运行环境 | 入门 | https://duckdb.org/docs/ | 可访问 |
| 数据工程 | Apache Spark | PySpark | Python / SQL | 用 SparkSession 连接执行环境。 | 跨平台运行环境 | 中等 | https://spark.apache.org/docs/latest/ | 可访问 |
| 数据工程 | Apache Airflow | REST API | HTTP / Python | 按服务版本查询工作流和已有运行记录。 | 跨平台运行环境 | 中等 | https://airflow.apache.org/docs/ | 可访问 |
| 数据工程 | dbt Core | dbt CLI | SQL / Jinja | 通过 dbt debug 核对本地项目连接。 | 跨平台运行环境 | 入门 | https://docs.getdbt.com/ | 可访问 |
| 数据工程 | ClickHouse | 客户端 / HTTP | SQL | 使用只读账号查询数据库和表结构。 | 跨平台运行环境 | 中等 | https://clickhouse.com/docs/ | 可访问 |
| 数据工程 | MongoDB | 驱动 / mongosh | JavaScript / Python | 连接授权实例并查询集合名称。 | 跨平台运行环境 | 中等 | https://www.mongodb.com/docs/ | 可访问 |
| 数据工程 | Redis | redis-cli | CLI / 客户端库 | 连接授权实例后用 PING 检查状态。 | 跨平台运行环境 | 入门 | https://redis.io/docs/ | 可访问 |
| 数据工程 | DBeaver | SQL 编辑器 | SQL / JDBC | 建立数据库连接并在编辑器中运行只读 SQL。 | Windows / macOS / Linux | 中等 | https://dbeaver.com/docs/dbeaver/ | 可访问 |
| 机器学习与模型 | TensorFlow | Python API | Python | 加载 SavedModel 并查看签名。 | 跨平台运行环境 | 中等 | https://www.tensorflow.org/api_docs/ | 可访问 |
| 机器学习与模型 | Keras | 模型 API | Python | 加载本地模型并查看 summary。 | 跨平台运行环境 | 中等 | https://keras.io/api/ | 可访问 |
| 机器学习与模型 | scikit-learn | 估计器 API | Python | 用示例数据拟合模型并输出评价指标。 | 跨平台运行环境 | 中等 | https://scikit-learn.org/stable/ | 可访问 |
| 机器学习与模型 | XGBoost | 训练与预测 API | Python / R | 将示例数据转换为 DMatrix 并查询预测结果。 | 跨平台运行环境 | 中等 | https://xgboost.readthedocs.io/ | 可访问 |
| 机器学习与模型 | LightGBM | 数据集接口 | Python / R | 构造 Dataset 并在本地运行示例训练。 | 跨平台运行环境 | 中等 | https://lightgbm.readthedocs.io/ | 可访问 |
| 机器学习与模型 | Hugging Face Transformers | Pipeline API | Python | 从本地模型目录创建推理管线。 | 跨平台运行环境 | 中等 | https://huggingface.co/docs/transformers/ | 可访问 |
| 机器学习与模型 | ONNX Runtime | 推理 API | Python / C++ | 创建 InferenceSession 并检查输入输出规格。 | 跨平台运行环境 | 进阶 | https://onnxruntime.ai/docs/ | 可访问 |
| 机器学习与模型 | Ollama | 本地 REST API | HTTP / JSON | 访问本地服务的 /api/tags 查询已下载模型。 | 跨平台运行环境 | 中等 | https://docs.ollama.com/ | 可访问 |
| 机器学习与模型 | LM Studio | 本地服务 | HTTP / SDK | 开启本地服务器并读取可用模型列表。 | 跨平台运行环境 | 进阶 | https://lmstudio.ai/docs/ | 可访问 |
| 机器学习与模型 | MLflow | Tracking API | Python / REST | 配置跟踪服务地址并查询实验记录。 | 跨平台运行环境 | 中等 | https://mlflow.org/docs/ | 待核对 |
| 办公与低代码 | Microsoft Power Apps | 连接器 | Power Fx | 授权数据源后在画布应用中读取记录。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/power-apps/ | 可访问 |
| 办公与低代码 | Microsoft SharePoint | Microsoft Graph | REST / OAuth | 按站点 ID 查询列表与文档库。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/api/resources/sharepoint | 可访问 |
| 办公与低代码 | Microsoft Planner | Microsoft Graph | REST / OAuth | 由已登录成员查询计划中的任务。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/api/resources/planner-overview | 可访问 |
| 办公与低代码 | Microsoft To Do | Microsoft Graph | REST / OAuth | 读取当前用户的待办列表和任务。 | Web / 云端 | 中等 | https://learn.microsoft.com/en-us/graph/api/resources/todo-overview | 可访问 |
| 办公与低代码 | Google Apps Script | 脚本编辑器 | JavaScript | 在脚本项目中授权并运行 Workspace 服务函数。 | Web / 云端 | 中等 | https://developers.google.com/apps-script/ | 可访问 |
| 办公与低代码 | AppSheet | 自动化 Bot | 表达式 / Webhook | 用表格事件触发工作流，核对套餐功能。 | Web / 云端 | 中等 | https://support.google.com/appsheet/ | 可访问 |
| 办公与低代码 | Zapier | Zap 连接器 | Webhook / JavaScript | 选择触发器并用示例数据测试字段映射。 | Web / 云端 | 中等 | https://help.zapier.com/ | 可访问 |
| 办公与低代码 | Make | Scenario | Webhook / HTTP | 用测试载荷检查场景中的模块连接。 | Web / 云端 | 中等 | https://help.make.com/ | 可访问 |
| 办公与低代码 | Baserow | Database API | REST / JSON | 生成限表权限的令牌后读取表行。 | Web / 云端 | 中等 | https://baserow.io/docs/ | 可访问 |
| 办公与低代码 | NocoDB | Data API | REST / JSON | 按表标识读取当前账号获准的记录。 | Web / 云端 | 中等 | https://nocodb.com/docs/ | 可访问 |
| 网站与内容发布 | Ghost | Content API | HTTP / JavaScript | 用内容接口获取已发布的文章列表。 | Web / 云端 | 中等 | https://docs.ghost.org/ | 可访问 |
| 网站与内容发布 | Drupal | JSON:API | REST / JSON | 启用模块后查询有权访问的内容类型。 | Web / 云端 | 中等 | https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module | 可访问 |
| 网站与内容发布 | Strapi | REST API | HTTP / JSON | 在内容类型上授予读取权限后查询条目。 | Web / 云端 | 中等 | https://docs.strapi.io/ | 可访问 |
| 网站与内容发布 | Contentful | Delivery API | REST / GraphQL | 选择空间与环境，读取已发布条目。 | Web / 云端 | 中等 | https://www.contentful.com/developers/docs/ | 待核对 |
| 网站与内容发布 | Sanity | 内容查询 API | GROQ / JSON | 对指定项目数据集提交只读查询。 | Web / 云端 | 中等 | https://www.sanity.io/docs/ | 可访问 |
| 网站与内容发布 | Webflow | Data API | HTTP / OAuth | 授权站点后读取 CMS 集合条目。 | Web / 云端 | 中等 | https://developers.webflow.com/ | 可访问 |
| 网站与内容发布 | Hugo | hugo server | Markdown / CLI | 在站点目录启动本地预览。 | 跨平台运行环境 | 入门 | https://gohugo.io/documentation/ | 可访问 |
| 网站与内容发布 | Jekyll | jekyll serve | Ruby / Liquid | 用 bundle exec jekyll serve 预览站点。 | 跨平台运行环境 | 中等 | https://jekyllrb.com/docs/ | 可访问 |
| 网站与内容发布 | VitePress | 构建 CLI | Node.js / Markdown | 通过项目脚本启动文档站点预览。 | 跨平台运行环境 | 入门 | https://vitepress.dev/guide/ | 可访问 |
| 网站与内容发布 | Docusaurus | 项目 CLI | Node.js / MDX | 在安装项目依赖后启动本地开发服务器。 | 跨平台运行环境 | 入门 | https://docusaurus.io/docs/ | 可访问 |
| 创意编程与游戏 | Processing | Sketch | Java | 用 setup 和 draw 定义画面并在编辑器执行。 | 跨平台运行环境 | 中等 | https://processing.org/reference/ | 可访问 |
| 创意编程与游戏 | p5.js | 浏览器画布 | JavaScript | 在网页中加载库并创建交互画布。 | 跨平台运行环境 | 中等 | https://p5js.org/reference/ | 可访问 |
| 创意编程与游戏 | Three.js | 渲染 API | JavaScript / WebGL | 在浏览器创建场景、相机和渲染器。 | 跨平台运行环境 | 中等 | https://threejs.org/docs/ | 可访问 |
| 创意编程与游戏 | Babylon.js | Engine API | TypeScript / JavaScript | 绑定网页 Canvas 并启动场景渲染循环。 | 跨平台运行环境 | 进阶 | https://doc.babylonjs.com/ | 可访问 |
| 创意编程与游戏 | Phaser | 场景 API | JavaScript | 在 Scene 中注册资源、输入和更新逻辑。 | 跨平台运行环境 | 中等 | https://docs.phaser.io/ | 可访问 |
| 创意编程与游戏 | Pygame | 事件循环 | Python | 初始化显示窗口并处理键盘事件。 | 跨平台运行环境 | 中等 | https://www.pygame.org/docs/ | 可访问 |
| 创意编程与游戏 | Ren'Py | 脚本文件 | Ren'Py / Python | 在项目 game 目录编写 .rpy 剧情脚本。 | 跨平台运行环境 | 入门 | https://www.renpy.org/doc/html/ | 可访问 |
| 创意编程与游戏 | LÖVE | 运行时 | Lua | 从包含 main.lua 的项目目录启动应用。 | 跨平台运行环境 | 中等 | https://love2d.org/wiki/ | 待核对 |
| 创意编程与游戏 | Cocos Creator | 编辑器扩展 | TypeScript / Node.js | 在扩展中通过消息机制查询场景节点。 | Windows / macOS | 中等 | https://docs.cocos.com/creator/ | 待核对 |
| 创意编程与游戏 | Bevy | ECS 插件 | Rust | 注册系统与组件后用 cargo run 启动。 | 跨平台运行环境 | 进阶 | https://bevy.org/learn/ | 可访问 |
