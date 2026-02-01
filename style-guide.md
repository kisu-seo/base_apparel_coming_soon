# Front-end Style Guide

## Layout

The designs were created to the following widths:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

> 💡 These are just the design sizes. Ensure content is responsive and meets WCAG requirements by testing the full range of screen sizes from 320px to large screens.

## Colors

### Primary

- **Pink 400**: `#CE989B` / `hsl(0, 36%, 70%)` / `rgb(206, 152, 152)`
- **Red 400**: `#F96464` / `hsl(0, 93%, 68%)` / `rgb(249, 100, 100)`

### Neutral

- **White**: `#FFFFFF` / `rgb(255, 255, 255)`
- **Black**: `#000000` / `rgb(0, 0, 0)`
- **Gray 900**: `#423A3A` / `hsl(0, 6%, 24%)` / `rgb(66, 58, 58)`

### Gradients

- **Gradient 1**: Linear 135deg

  - From: `#F8BFBF` / `hsl(0, 80%, 86%)` / `rgb(248, 191, 191)`
  - To: `#EE8B8B` / `hsl(0, 74%, 74%)` / `rgb(238, 139, 139)`

- **Gradient 2**: Linear 135deg (Background)

  - From: `#FFFFFF` / `hsl(0, 0%, 100%)` / `rgb(255, 255, 255)`
  - To: `#FFF4F4` / `hsl(0, 100%, 98%)` / `rgb(255, 244, 244)`

- **Gradient 3**: Linear 135deg (Alternative Background)
  - From: `#FFF1F1` / `hsl(0, 100%, 97%)` / `rgb(255, 241, 241)`
  - To: `#FFFFFF` / `hsl(0, 0%, 100%)` / `rgb(255, 255, 255)`

## Typography

### Font Family

- Family: [Josefin Sans](https://fonts.google.com/specimen/Josefin+Sans)
- Weights:
  - Light: 300
  - Regular: 400
  - SemiBold: 600

### Text Presets

#### Text Preset 1 - Heading (Large)

**Light (300)**

- Font size: `64px`
- Line height: `100%` (64px)
- Letter spacing: `17.5px`
- Usage: 큰 제목, 히어로 섹션의 메인 텍스트

**SemiBold (600)**

- Font size: `64px`
- Line height: `110%` (70.4px)
- Letter spacing: `17.5px`
- Usage: 강조가 필요한 큰 제목

#### Text Preset 2 - Heading (Medium)

**Light (300)**

- Font size: `40px`
- Line height: `100%` (40px)
- Letter spacing: `10px`
- Usage: 중간 크기 제목, 서브 헤딩

**SemiBold (600)**

- Font size: `40px`
- Line height: `100%` (40px)
- Letter spacing: `10px`
- Usage: 강조가 필요한 중간 제목

#### Text Preset 3 - Body (Default)

**Regular (400)**

- Font size: `16px`
- Line height: `215%` (34.4px)
- Letter spacing: `0px`
- Usage: 기본 본문 텍스트, 설명 문구

#### Text Preset 4 - Body (Small)

**Regular (400)**

- Font size: `14px`
- Line height: `155%` (21.7px)
- Letter spacing: `0px`
- Usage: 작은 본문, 보조 설명 텍스트

#### Text Preset 5 - Body (Extra Small)

**Regular (400)**

- Font size: `13px`
- Line height: `215%` (27.95px)
- Letter spacing: `0px`
- Usage: 가장 작은 텍스트, 캡션, 푸터 텍스트

## Spacing

디자인 시스템의 표준 간격 값들입니다. margin, padding, gap 등에 일관되게 사용합니다.

| Name             | Pixels  | Usage                                |
| ---------------- | ------- | ------------------------------------ |
| **spacing-0**    | `0px`   | 간격 없음, 요소들을 붙일 때          |
| **spacing-100**  | `8px`   | 아주 작은 간격, 텍스트와 아이콘 사이 |
| **spacing-200**  | `16px`  | 작은 간격, 버튼 내부 패딩            |
| **spacing-300**  | `24px`  | 기본 간격, 카드 내부 여백            |
| **spacing-400**  | `32px`  | 중간 간격, 섹션 내부 여백            |
| **spacing-500**  | `40px`  | 넉넉한 간격, 컴포넌트 사이 간격      |
| **spacing-800**  | `64px`  | 큰 간격, 큰 섹션 사이 간격           |
| **spacing-1000** | `80px`  | 아주 큰 간격, 메인 섹션 구분         |
| **spacing-1100** | `88px`  | 특별히 큰 간격, 히어로 섹션 여백     |
| **spacing-1700** | `136px` | 최대 간격, 페이지 레벨 여백          |

### Spacing 사용 팁

```css
/* 예시: 버튼 스타일 */
.button {
  padding: 16px 32px; /* spacing-200 spacing-400 */
  margin-bottom: 24px; /* spacing-300 */
}

/* 예시: 카드 레이아웃 */
.card {
  padding: 32px; /* spacing-400 */
  gap: 16px; /* spacing-200 */
}

/* 예시: 섹션 간격 */
.section {
  margin-bottom: 80px; /* spacing-1000 */
}
```

> 💡 **왜 이렇게 정해진 값을 쓰나요?**  
> 마치 요리할 때 계량컵을 쓰는 것처럼, 정해진 간격 값을 사용하면 페이지 전체가 일관되고 깔끔해 보입니다. "이 요소는 32px, 저 요소는 35px" 이렇게 제멋대로 하면 어수선해 보이죠!

> 💎 [Upgrade to Pro](https://www.frontendmentor.io/pro?ref=style-guide) for design file access to see all design details and get hands-on experience using a professional workflow with tools like Figma.
