/**
 * Cau hinh trang web chuc mung nam moi 2027 & Hanh trinh 12 thang 2026
 * Ban co the sua loi chuc, chu thich tung thang, anh bia hoac nhac nen tai day.
 */
window.NEW_YEAR_CONFIG = {
  intro: {
    badge: "HAPPY NEW YEAR 2027",
    title: "Lời chúc & Hành trình 2026",
    subtitle: "Hãy bật âm thanh để cảm nhận trọn vẹn khoảnh khắc giao thừa",
    buttonText: "Chạm để mở lời chúc",
    rotateHint: "Mẹo: Xoay ngang điện thoại phần đầu sẽ xem đẹp như bản mẫu"
  },

  audio: {
    src: "assets/music.mp3",
    // Co the them file nhac dai hon cho phan 12 thang (vd: "assets/gallery-music.mp3"), de null neu chi dung nhac dau
    gallerySrc: null,
    volume: 1.0
  },

  slides: [
    {
      at: 0.0,
      text: "3",
      type: "countdown",
      fontScale: 1.75,
      scatterMs: 120,
      fireworks: 2
    },
    {
      at: 1.0,
      text: "2",
      type: "countdown",
      fontScale: 1.75,
      scatterMs: 140,
      fireworks: 2
    },
    {
      at: 2.0,
      text: "1",
      type: "countdown",
      fontScale: 1.75,
      scatterMs: 140,
      fireworks: 3
    },
    {
      at: 3.15,
      text: "Happy New Year\n2027 Em bé của\nanh",
      type: "wish",
      fontScale: 1.05,
      scatterMs: 260,
      fireworks: 4
    },
    {
      at: 6.55,
      text: "Năm mới mong\nem luôn cười thật\ntươi",
      type: "wish",
      fontScale: 1.0,
      scatterMs: 360,
      fireworks: 3
    },
    {
      at: 10.5,
      text: "Mỗi ngày trôi qua\nđều nhẹ nhàng\nvới em",
      type: "wish",
      fontScale: 1.0,
      scatterMs: 360,
      fireworks: 2
    },
    {
      at: 14.2,
      text: "Buồn vui gì cũng\ncó anh bên cạnh",
      type: "wish",
      fontScale: 1.05,
      scatterMs: 360,
      fireworks: 3
    }
  ],

  disperseAt: 18.0,
  endAt: 18.7,

  visual: {
    backgroundColor: "#000000",
    particleColor: "#ffffff",
    sampleGap: 2.6,
    particleRadius: 1.25,
    starCount: 85,
    ambientFireworkIntervalMs: 1500
  },

  gallery: {
    enabled: true,
    heading: "12 Tháng Trọn Vẹn 2026",
    subheading: "Mỗi tháng một dấu ấn đáng nhớ trước khi bước sang 2027",
    slideDurationMs: 2200,
    months: [
      {
        "month": 1,
        "label": "Tháng 1",
        "title": "Tháng 01 · 2026",
        "caption": "Khởi đầu năm mới thật bình yên",
        "cover": "assets/gallery/m01_01.jpg",
        "date": "23/01/2026",
        "photos": [
          {
            "src": "assets/gallery/m01_01.jpg",
            "date": "23/01/2026"
          },
          {
            "src": "assets/gallery/m01_02.jpg",
            "date": "24/01/2026"
          },
          {
            "src": "assets/gallery/m01_03.jpg",
            "date": "28/01/2026"
          },
          {
            "src": "assets/gallery/m01_04.jpg",
            "date": "31/01/2026"
          },
          {
            "src": "assets/gallery/m01_05.jpg",
            "date": "Tháng 01/2026"
          },
          {
            "src": "assets/gallery/m01_06.jpg",
            "date": "Tháng 01/2026"
          }
        ]
      },
      {
        "month": 2,
        "label": "Tháng 2",
        "title": "Tháng 02 · 2026",
        "caption": "Những ngày đầu xuân rực rỡ",
        "cover": "assets/gallery/m02_01.jpg",
        "date": "03/02/2026",
        "photos": [
          {
            "src": "assets/gallery/m02_01.jpg",
            "date": "03/02/2026"
          },
          {
            "src": "assets/gallery/m02_02.jpg",
            "date": "05/02/2026"
          },
          {
            "src": "assets/gallery/m02_03.jpg",
            "date": "06/02/2026"
          },
          {
            "src": "assets/gallery/m02_04.jpg",
            "date": "13/02/2026"
          },
          {
            "src": "assets/gallery/m02_05.jpg",
            "date": "17/02/2026"
          },
          {
            "src": "assets/gallery/m02_06.jpg",
            "date": "Tháng 02/2026"
          }
        ]
      },
      {
        "month": 3,
        "label": "Tháng 3",
        "title": "Tháng 03 · 2026",
        "caption": "Khoảnh khắc dịu dàng tháng Ba",
        "cover": "assets/gallery/m03_01.jpg",
        "date": "16/03/2026",
        "photos": [
          {
            "src": "assets/gallery/m03_01.jpg",
            "date": "16/03/2026"
          },
          {
            "src": "assets/gallery/m03_02.jpg",
            "date": "19/03/2026"
          },
          {
            "src": "assets/gallery/m03_03.jpg",
            "date": "27/03/2026"
          },
          {
            "src": "assets/gallery/m03_04.jpg",
            "date": "Tháng 03/2026"
          },
          {
            "src": "assets/gallery/m03_05.jpg",
            "date": "Tháng 03/2026"
          }
        ]
      },
      {
        "month": 4,
        "label": "Tháng 4",
        "title": "Tháng 04 · 2026",
        "caption": "Nắng tháng Tư và những nụ cười",
        "cover": "assets/gallery/m04_01.jpg",
        "date": "03/04/2026",
        "photos": [
          {
            "src": "assets/gallery/m04_01.jpg",
            "date": "03/04/2026"
          },
          {
            "src": "assets/gallery/m04_02.jpg",
            "date": "05/04/2026"
          },
          {
            "src": "assets/gallery/m04_03.jpg",
            "date": "13/04/2026"
          },
          {
            "src": "assets/gallery/m04_04.jpg",
            "date": "20/04/2026"
          },
          {
            "src": "assets/gallery/m04_05.jpg",
            "date": "Tháng 04/2026"
          },
          {
            "src": "assets/gallery/m04_06.jpg",
            "date": "Tháng 04/2026"
          }
        ]
      },
      {
        "month": 5,
        "label": "Tháng 5",
        "title": "Tháng 05 · 2026",
        "caption": "Tháng Năm rộn ràng kỷ niệm",
        "cover": "assets/gallery/m05_01.jpg",
        "date": "03/05/2026",
        "photos": [
          {
            "src": "assets/gallery/m05_01.jpg",
            "date": "03/05/2026"
          },
          {
            "src": "assets/gallery/m05_02.jpg",
            "date": "16/05/2026"
          },
          {
            "src": "assets/gallery/m05_03.jpg",
            "date": "18/05/2026"
          },
          {
            "src": "assets/gallery/m05_04.jpg",
            "date": "18/05/2026"
          },
          {
            "src": "assets/gallery/m05_05.jpg",
            "date": "22/05/2026"
          },
          {
            "src": "assets/gallery/m05_06.jpg",
            "date": "24/05/2026"
          },
          {
            "src": "assets/gallery/m05_07.jpg",
            "date": "26/05/2026"
          },
          {
            "src": "assets/gallery/m05_08.jpg",
            "date": "28/05/2026"
          }
        ]
      },
      {
        "month": 6,
        "label": "Tháng 6",
        "title": "Tháng 06 · 2026",
        "caption": "Mùa hè rực nắng bên nhau",
        "cover": "assets/gallery/m06_01.jpg",
        "date": "02/06/2026",
        "photos": [
          {
            "src": "assets/gallery/m06_01.jpg",
            "date": "02/06/2026"
          },
          {
            "src": "assets/gallery/m06_02.jpg",
            "date": "13/06/2026"
          },
          {
            "src": "assets/gallery/m06_03.jpg",
            "date": "13/06/2026"
          },
          {
            "src": "assets/gallery/m06_04.jpg",
            "date": "16/06/2026"
          },
          {
            "src": "assets/gallery/m06_05.jpg",
            "date": "17/06/2026"
          },
          {
            "src": "assets/gallery/m06_06.jpg",
            "date": "18/06/2026"
          },
          {
            "src": "assets/gallery/m06_07.jpg",
            "date": "18/06/2026"
          },
          {
            "src": "assets/gallery/m06_08.jpg",
            "date": "19/06/2026"
          },
          {
            "src": "assets/gallery/m06_09.jpg",
            "date": "21/06/2026"
          },
          {
            "src": "assets/gallery/m06_10.jpg",
            "date": "28/06/2026"
          },
          {
            "src": "assets/gallery/m06_11.jpg",
            "date": "28/06/2026"
          }
        ]
      },
      {
        "month": 7,
        "label": "Tháng 7",
        "title": "Tháng 07 · 2026",
        "caption": "Giữa năm vẫn thật nhiều niềm vui",
        "cover": "assets/gallery/m07_01.jpg",
        "date": "08/07/2026",
        "photos": [
          {
            "src": "assets/gallery/m07_01.jpg",
            "date": "08/07/2026"
          },
          {
            "src": "assets/gallery/m07_02.jpg",
            "date": "12/07/2026"
          },
          {
            "src": "assets/gallery/m07_03.jpg",
            "date": "16/07/2026"
          },
          {
            "src": "assets/gallery/m07_04.jpg",
            "date": "Tháng 07/2026"
          },
          {
            "src": "assets/gallery/m07_05.jpg",
            "date": "Tháng 07/2026"
          }
        ]
      },
      {
        "month": 8,
        "label": "Tháng 8",
        "title": "Tháng 08 · 2026",
        "caption": "Tháng Tám dịu êm và đáng nhớ",
        "cover": "assets/gallery/m08_01.jpg",
        "date": "13/08/2026",
        "photos": [
          {
            "src": "assets/gallery/m08_01.jpg",
            "date": "13/08/2026"
          },
          {
            "src": "assets/gallery/m08_02.jpg",
            "date": "17/08/2026"
          },
          {
            "src": "assets/gallery/m08_03.jpg",
            "date": "18/08/2026"
          },
          {
            "src": "assets/gallery/m08_04.jpg",
            "date": "21/08/2026"
          },
          {
            "src": "assets/gallery/m08_05.jpg",
            "date": "23/08/2026"
          },
          {
            "src": "assets/gallery/m08_06.jpg",
            "date": "30/08/2026"
          },
          {
            "src": "assets/gallery/m08_07.jpg",
            "date": "30/08/2026"
          },
          {
            "src": "assets/gallery/m08_08.jpg",
            "date": "Tháng 08/2026"
          },
          {
            "src": "assets/gallery/m08_09.jpg",
            "date": "Tháng 08/2026"
          }
        ]
      },
      {
        "month": 9,
        "label": "Tháng 9",
        "title": "Tháng 09 · 2026",
        "caption": "Mùa thu ghé qua thật khẽ",
        "cover": "assets/gallery/m09_01.jpg",
        "date": "07/09/2026",
        "photos": [
          {
            "src": "assets/gallery/m09_01.jpg",
            "date": "07/09/2026"
          },
          {
            "src": "assets/gallery/m09_02.jpg",
            "date": "20/09/2026"
          },
          {
            "src": "assets/gallery/m09_03.jpg",
            "date": "23/09/2026"
          },
          {
            "src": "assets/gallery/m09_04.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_05.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_06.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_07.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_08.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_09.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_10.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_11.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_12.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_13.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_14.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_15.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_16.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_17.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_18.jpg",
            "date": "Tháng 09/2026"
          },
          {
            "src": "assets/gallery/m09_19.jpg",
            "date": "Tháng 09/2026"
          }
        ]
      },
      {
        "month": 10,
        "label": "Tháng 10",
        "title": "Tháng 10 · 2026",
        "caption": "Những ngày tháng Mười ấm áp",
        "cover": "assets/gallery/m10_01.jpg",
        "date": "10/10/2026",
        "photos": [
          {
            "src": "assets/gallery/m10_01.jpg",
            "date": "10/10/2026"
          },
          {
            "src": "assets/gallery/m10_02.jpg",
            "date": "13/10/2026"
          },
          {
            "src": "assets/gallery/m10_03.jpg",
            "date": "21/10/2026"
          },
          {
            "src": "assets/gallery/m10_04.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_05.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_06.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_07.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_08.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_09.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_10.jpg",
            "date": "Tháng 10/2026"
          },
          {
            "src": "assets/gallery/m10_11.jpg",
            "date": "Tháng 10/2026"
          }
        ]
      },
      {
        "month": 11,
        "label": "Tháng 11",
        "title": "Tháng 11 · 2026",
        "caption": "Gió se lạnh nhưng lòng thật ấm",
        "cover": "assets/gallery/m11_01.jpg",
        "date": "16/11/2026",
        "photos": [
          {
            "src": "assets/gallery/m11_01.jpg",
            "date": "16/11/2026"
          },
          {
            "src": "assets/gallery/m11_02.jpg",
            "date": "18/11/2026"
          },
          {
            "src": "assets/gallery/m11_03.jpg",
            "date": "22/11/2026"
          },
          {
            "src": "assets/gallery/m11_04.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_05.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_06.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_07.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_08.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_09.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_10.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_11.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_12.jpg",
            "date": "Tháng 11/2026"
          },
          {
            "src": "assets/gallery/m11_13.jpg",
            "date": "Tháng 11/2026"
          }
        ]
      },
      {
        "month": 12,
        "label": "Tháng 12",
        "title": "Tháng 12 · 2026",
        "caption": "Khép lại một năm trọn vẹn yêu thương",
        "cover": "assets/gallery/m12_01.jpg",
        "date": "06/12/2026",
        "photos": [
          {
            "src": "assets/gallery/m12_01.jpg",
            "date": "06/12/2026"
          },
          {
            "src": "assets/gallery/m12_02.jpg",
            "date": "06/12/2026"
          },
          {
            "src": "assets/gallery/m12_03.jpg",
            "date": "26/12/2026"
          },
          {
            "src": "assets/gallery/m12_04.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_05.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_06.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_07.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_08.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_09.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_10.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_11.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_12.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_13.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_14.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_15.jpg",
            "date": "Tháng 12/2026"
          },
          {
            "src": "assets/gallery/m12_16.jpg",
            "date": "Tháng 12/2026"
          }
        ]
      }
    ]
  }
};
