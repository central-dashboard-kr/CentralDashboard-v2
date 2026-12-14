# Central Dashboard v2 — PC 프로그램 설치 파일

산본중심치과가 만든 **Central Dashboard v2** Windows 프로그램의 설치 파일을 두는 곳입니다.
소스 코드는 비공개 저장소에 있고, 여기에는 설치 파일과 안내만 있습니다.

👉 **설치 안내 페이지: <https://central-dashboard-kr.github.io/CentralDashboard-v2/install/>**
([설치 파일 받기]를 누르면 스마트 앱 컨트롤 끄는 방법이 먼저 뜹니다. 다른 분께 보낼 때는 이 주소를 보내 주세요.)

## ⚠️ 받기 전에 — Windows 11 ‘스마트 앱 컨트롤’ 끄기

Windows 11에서 설치 파일이 **“스마트 앱 컨트롤에서 이 앱을 차단했습니다”** 처럼 막히면, Windows의 **스마트 앱 컨트롤**이 켜져 있는 것입니다.
이 설치 파일은 아직 코드 서명이 없어서 스마트 앱 컨트롤에 막히고, 이 기능은 프로그램 하나만 따로 허용할 수 없습니다. **끄고 나서 설치**해 주세요.
(Windows 10은 이 기능이 없어 바로 설치하면 됩니다.)

1. 키보드의 **Windows 키**를 누르고 **스마트 앱 컨트롤**을 입력합니다.
2. 결과의 **스마트 앱 컨트롤 (시스템 설정)** 을 누릅니다.

   <img src="docs/install/sac-step1.png" alt="Windows 키 → 스마트 앱 컨트롤 입력 → 결과 누르기" width="460">

3. **끄기**를 고르고, 확인 창이 뜨면 **[예]** 를 누릅니다.

   <img src="docs/install/sac-step2.png" alt="스마트 앱 컨트롤 설정에서 끄기 고르기" width="620">

4. 아래 **설치 파일 받기**로 받아 실행합니다.

- 끄면 스마트 앱 컨트롤만 꺼집니다. 바이러스 검사(Microsoft Defender)와 SmartScreen 경고는 그대로 켜져 있습니다.
- Windows 버전에 따라, 끈 뒤 다시 켜려면 Windows를 다시 설치해야 할 수 있습니다(최근 업데이트한 Windows는 다시 켤 수 있음). ‘평가’ 상태로는 돌아가지 않습니다.
- 이미 설치한 PC는 대시보드가 스마트 앱 컨트롤 상태를 보고, 켜져 있으면 인앱을 설치하기 전에 같은 안내를 띄웁니다.

## 설치

**최신 버전: 2.1.6** — [CentralDashboard_v2_Setup.exe 받기](https://github.com/central-dashboard-kr/CentralDashboard-v2/raw/main/download/CentralDashboard_v2_Setup.exe) (2,981,376바이트)

- SHA-256: `743baa6fdf8d292f5d1e916f9a659f8ab9bd51649f22eafcfad87328da17f790`
- 받은 파일을 실행하고 "바꿀까요?"가 나오면 [예]를 누르세요. 켜져 있던 예전 프로그램은 저절로 닫히고 새 버전으로 바뀝니다.
- 2.0.3 이상은 켤 때 자동으로 업데이트되므로 이 파일을 다시 받을 필요가 없습니다. 2.0.1·2.0.2만 한 번 직접 설치하면 됩니다.
- 이 파일은 아직 코드 서명이 없어서, 처음 받을 때 브라우저나 Windows가 "자주 받는 파일이 아님" 경고를 띄울 수 있습니다. 받은 곳이 이 저장소인지, 지문이 위 값과 같은지 확인한 뒤 실행하세요.

## 안전하게 받는 법

- 설치 파일은 이 저장소(`github.com/central-dashboard-kr/CentralDashboard-v2`)에서만 받으세요.
- 받은 파일의 지문(SHA-256)이 대시보드 설정 화면과 이 안내에 적힌 값과 같은지 확인하세요.
- Windows가 경고하면 보낸 곳이 이 저장소인지 확인한 뒤 실행하세요. 위의 스마트 앱 컨트롤 말고 다른 Windows 보호 기능(바이러스 검사·SmartScreen)은 끄지 마세요.
- PC 프로그램의 자동 업데이트는 대시보드 서버가 알려 주는 지문과 맞는 파일만 설치합니다.

## 다른 프로그램 안내

- [Central Scan Compare](docs/scan-compare/README.md) — 구강스캔 정확도 · 기공물 적합도 비교 · [개인정보처리방침](docs/scan-compare/privacy.md)
