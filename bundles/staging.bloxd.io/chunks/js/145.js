export const id = 145;
export const ids = [145];
export const modules = {
  7651: (YY, QY) => {
    QY.c = function(YY, QY) {
      if (YY && QY) {
        var bY = Array.isArray(QY) ? QY : QY.split(","),
          lY = YY.name || "",
          HY = (YY.type || "").toLowerCase(),
          vY = HY.replace(/\/.*$/, "");
        return bY.some((function(YY) {
          var QY = YY.trim().toLowerCase();
          return "." === QY.charAt(0) ? lY.toLowerCase().endsWith(QY) : QY.endsWith("/*") ? vY === QY.replace(/\/.*$/, "") : HY === QY
        }))
      }
      return !0
    }
  },
  7630: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CQ
    });
    var lY = bY(64),
      HY = bY(7636),
      vY = bY.n(HY);

    function qY(YY, QY, bY, lY) {
      return new(bY || (bY = Promise))((function(HY, vY) {
        function qY(YY) {
          try {
            VY(lY.next(YY))
          } catch (QY) {
            vY(QY)
          }
        }

        function BY(YY) {
          try {
            VY(lY.throw(YY))
          } catch (QY) {
            vY(QY)
          }
        }

        function VY(YY) {
          var QY;
          YY.done ? HY(YY.value) : (QY = YY.value, QY instanceof bY ? QY : new bY((function(YY) {
            YY(QY)
          }))).then(qY, BY)
        }
        VY((lY = lY.apply(YY, QY || [])).next())
      }))
    }

    function BY(YY, QY) {
      var bY, lY, HY, vY, qY = {
        label: 0,
        sent: function() {
          if (1 & HY[0]) throw HY[1];
          return HY[1]
        },
        trys: [],
        ops: []
      };
      return vY = {
        next: BY(0),
        throw: BY(1),
        return: BY(2)
      }, "function" === typeof Symbol && (vY[Symbol.iterator] = function() {
        return this
      }), vY;

      function BY(BY) {
        return function(VY) {
          return function(BY) {
            if (bY) throw new TypeError("Generator is already executing.");
            for (; vY && (vY = 0, BY[0] && (qY = 0)), qY;) try {
              if (bY = 1, lY && (HY = 2 & BY[0] ? lY.return : BY[0] ? lY.throw || ((HY = lY.return) && HY.call(lY), 0) : lY.next) && !(HY = HY.call(lY, BY[1])).done) return HY;
              switch (lY = 0, HY && (BY = [2 & BY[0], HY.value]), BY[0]) {
                case 0:
                case 1:
                  HY = BY;
                  break;
                case 4:
                  return qY.label++, {
                    value: BY[1],
                    done: !1
                  };
                case 5:
                  qY.label++, lY = BY[1], BY = [0];
                  continue;
                case 7:
                  BY = qY.ops.pop(), qY.trys.pop();
                  continue;
                default:
                  if (!(HY = (HY = qY.trys).length > 0 && HY[HY.length - 1]) && (6 === BY[0] || 2 === BY[0])) {
                    qY = 0;
                    continue
                  }
                  if (3 === BY[0] && (!HY || BY[1] > HY[0] && BY[1] < HY[3])) {
                    qY.label = BY[1];
                    break
                  }
                  if (6 === BY[0] && qY.label < HY[1]) {
                    qY.label = HY[1], HY = BY;
                    break
                  }
                  if (HY && qY.label < HY[2]) {
                    qY.label = HY[2], qY.ops.push(BY);
                    break
                  }
                  HY[2] && qY.ops.pop(), qY.trys.pop();
                  continue
              }
              BY = QY.call(YY, qY)
            } catch (VY) {
              BY = [6, VY], lY = 0
            } finally {
              bY = HY = 0
            }
            if (5 & BY[0]) throw BY[1];
            return {
              value: BY[0] ? BY[1] : void 0,
              done: !0
            }
          }([BY, VY])
        }
      }
    }
    Object.create;

    function VY(YY, QY) {
      var bY = "function" === typeof Symbol && YY[Symbol.iterator];
      if (!bY) return YY;
      var lY, HY, vY = bY.call(YY),
        qY = [];
      try {
        for (;
          (void 0 === QY || QY-- > 0) && !(lY = vY.next()).done;) qY.push(lY.value)
      } catch (BY) {
        HY = {
          error: BY
        }
      } finally {
        try {
          lY && !lY.done && (bY = vY.return) && bY.call(vY)
        } finally {
          if (HY) throw HY.error
        }
      }
      return qY
    }

    function yY(YY, QY, bY) {
      if (bY || 2 === arguments.length)
        for (var lY, HY = 0, vY = QY.length; HY < vY; HY++) !lY && HY in QY || (lY || (lY = Array.prototype.slice.call(QY, 0, HY)), lY[HY] = QY[HY]);
      return YY.concat(lY || Array.prototype.slice.call(QY))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var pY = new Map([
      ["aac", "audio/aac"],
      ["abw", "application/x-abiword"],
      ["arc", "application/x-freearc"],
      ["avif", "image/avif"],
      ["avi", "video/x-msvideo"],
      ["azw", "application/vnd.amazon.ebook"],
      ["bin", "application/octet-stream"],
      ["bmp", "image/bmp"],
      ["bz", "application/x-bzip"],
      ["bz2", "application/x-bzip2"],
      ["cda", "application/x-cdf"],
      ["csh", "application/x-csh"],
      ["css", "text/css"],
      ["csv", "text/csv"],
      ["doc", "application/msword"],
      ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
      ["eot", "application/vnd.ms-fontobject"],
      ["epub", "application/epub+zip"],
      ["gz", "application/gzip"],
      ["gif", "image/gif"],
      ["heic", "image/heic"],
      ["heif", "image/heif"],
      ["htm", "text/html"],
      ["html", "text/html"],
      ["ico", "image/vnd.microsoft.icon"],
      ["ics", "text/calendar"],
      ["jar", "application/java-archive"],
      ["jpeg", "image/jpeg"],
      ["jpg", "image/jpeg"],
      ["js", "text/javascript"],
      ["json", "application/json"],
      ["jsonld", "application/ld+json"],
      ["mid", "audio/midi"],
      ["midi", "audio/midi"],
      ["mjs", "text/javascript"],
      ["mp3", "audio/mpeg"],
      ["mp4", "video/mp4"],
      ["mpeg", "video/mpeg"],
      ["mpkg", "application/vnd.apple.installer+xml"],
      ["odp", "application/vnd.oasis.opendocument.presentation"],
      ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
      ["odt", "application/vnd.oasis.opendocument.text"],
      ["oga", "audio/ogg"],
      ["ogv", "video/ogg"],
      ["ogx", "application/ogg"],
      ["opus", "audio/opus"],
      ["otf", "font/otf"],
      ["png", "image/png"],
      ["pdf", "application/pdf"],
      ["php", "application/x-httpd-php"],
      ["ppt", "application/vnd.ms-powerpoint"],
      ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
      ["rar", "application/vnd.rar"],
      ["rtf", "application/rtf"],
      ["sh", "application/x-sh"],
      ["svg", "image/svg+xml"],
      ["swf", "application/x-shockwave-flash"],
      ["tar", "application/x-tar"],
      ["tif", "image/tiff"],
      ["tiff", "image/tiff"],
      ["ts", "video/mp2t"],
      ["ttf", "font/ttf"],
      ["txt", "text/plain"],
      ["vsd", "application/vnd.visio"],
      ["wav", "audio/wav"],
      ["weba", "audio/webm"],
      ["webm", "video/webm"],
      ["webp", "image/webp"],
      ["woff", "font/woff"],
      ["woff2", "font/woff2"],
      ["xhtml", "application/xhtml+xml"],
      ["xls", "application/vnd.ms-excel"],
      ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
      ["xml", "application/xml"],
      ["xul", "application/vnd.mozilla.xul+xml"],
      ["zip", "application/zip"],
      ["7z", "application/x-7z-compressed"],
      ["mkv", "video/x-matroska"],
      ["mov", "video/quicktime"],
      ["vB", "application/vnd.ms-outlook"]
    ]);

    function ZY(YY, QY) {
      var bY = function(YY) {
        var QY = YY.name;
        if (QY && -1 !== QY.lastIndexOf(".") && !YY.type) {
          var bY = QY.split(".").pop().toLowerCase(),
            lY = pY.get(bY);
          lY && Object.defineProperty(YY, "type", {
            value: lY,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return YY
      }(YY);
      if ("string" !== typeof bY.path) {
        var lY = YY.webkitRelativePath;
        Object.defineProperty(bY, "path", {
          value: "string" === typeof QY ? QY : "string" === typeof lY && lY.length > 0 ? lY : YY.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return bY
    }
    var fY = [".DS_Store", "Thumbs.db"];

    function CY(YY) {
      return "object" === typeof YY && null !== YY
    }

    function oY(YY) {
      return eY(YY.target.files).map((function(YY) {
        return ZY(YY)
      }))
    }

    function FY(YY) {
      return qY(this, void 0, void 0, (function() {
        return BY(this, (function(QY) {
          switch (QY.label) {
            case 0:
              return [4, Promise.all(YY.map((function(YY) {
                return YY.getFile()
              })))];
            case 1:
              return [2, QY.sent().map((function(YY) {
                return ZY(YY)
              }))]
          }
        }))
      }))
    }

    function xY(YY, QY) {
      return qY(this, void 0, void 0, (function() {
        var bY;
        return BY(this, (function(lY) {
          switch (lY.label) {
            case 0:
              return YY.items ? (bY = eY(YY.items).filter((function(YY) {
                return "file" === YY.kind
              })), "drop" !== QY ? [2, bY] : [4, Promise.all(bY.map(DY))]) : [3, 2];
            case 1:
              return [2, KY(GY(lY.sent()))];
            case 2:
              return [2, KY(eY(YY.files).map((function(YY) {
                return ZY(YY)
              })))]
          }
        }))
      }))
    }

    function KY(YY) {
      return YY.filter((function(YY) {
        return -1 === fY.indexOf(YY.name)
      }))
    }

    function eY(YY) {
      if (null === YY) return [];
      for (var QY = [], bY = 0; bY < YY.length; bY++) {
        var lY = YY[bY];
        QY.push(lY)
      }
      return QY
    }

    function DY(YY) {
      if ("function" !== typeof YY.webkitGetAsEntry) return AY(YY);
      var QY = YY.webkitGetAsEntry();
      return QY && QY.isDirectory ? mY(QY) : AY(YY)
    }

    function GY(YY) {
      return YY.reduce((function(YY, QY) {
        return yY(yY([], VY(YY), !1), VY(Array.isArray(QY) ? GY(QY) : [QY]), !1)
      }), [])
    }

    function AY(YY) {
      var QY = YY.getAsFile();
      if (!QY) return Promise.reject("".concat(YY, " is not a File"));
      var bY = ZY(QY);
      return Promise.resolve(bY)
    }

    function LY(YY) {
      return qY(this, void 0, void 0, (function() {
        return BY(this, (function(QY) {
          return [2, YY.isDirectory ? mY(YY) : PY(YY)]
        }))
      }))
    }

    function mY(YY) {
      var QY = YY.createReader();
      return new Promise((function(YY, bY) {
        var lY = [];
        ! function HY() {
          var vY = this;
          QY.readEntries((function(QY) {
            return qY(vY, void 0, void 0, (function() {
              var vY, qY, VY;
              return BY(this, (function(BY) {
                switch (BY.label) {
                  case 0:
                    if (QY.length) return [3, 5];
                    BY.label = 1;
                  case 1:
                    return BY.trys.push([1, 3, , 4]), [4, Promise.all(lY)];
                  case 2:
                    return vY = BY.sent(), YY(vY), [3, 4];
                  case 3:
                    return qY = BY.sent(), bY(qY), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    VY = Promise.all(QY.map(LY)), lY.push(VY), HY(), BY.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(YY) {
            bY(YY)
          }))
        }()
      }))
    }

    function PY(YY) {
      return qY(this, void 0, void 0, (function() {
        return BY(this, (function(QY) {
          return [2, new Promise((function(QY, bY) {
            YY.file((function(bY) {
              var lY = ZY(bY, YY.fullPath);
              QY(lY)
            }), (function(YY) {
              bY(YY)
            }))
          }))]
        }))
      }))
    }
    var rY = bY(7651);

    function jY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return zY(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || gY(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function hY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? cY(Object(bY), !0).forEach((function(QY) {
          wY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : cY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function wY(YY, QY, bY) {
      return QY in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function dY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" !== typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null == bY) return;
        var lY, HY, vY = [],
          qY = !0,
          BY = !1;
        try {
          for (bY = bY.call(YY); !(qY = (lY = bY.next()).done) && (vY.push(lY.value), !QY || vY.length !== QY); qY = !0);
        } catch (VY) {
          BY = !0, HY = VY
        } finally {
          try {
            qY || null == bY.return || bY.return()
          } finally {
            if (BY) throw HY
          }
        }
        return vY
      }(YY, QY) || gY(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gY(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return zY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? zY(YY, QY) : void 0
      }
    }

    function zY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var iY = "file-invalid-type",
      uY = "file-too-large",
      OY = "file-too-small",
      WY = "too-many-files",
      tY = function(YY) {
        YY = Array.isArray(YY) && 1 === YY.length ? YY[0] : YY;
        var QY = Array.isArray(YY) ? "one of ".concat(YY.join(", ")) : YY;
        return {
          code: iY,
          message: "File type must be ".concat(QY)
        }
      },
      EY = function(YY) {
        return {
          code: uY,
          message: "File is larger than ".concat(YY, " ").concat(1 === YY ? "byte" : "bytes")
        }
      },
      UY = function(YY) {
        return {
          code: OY,
          message: "File is smaller than ".concat(YY, " ").concat(1 === YY ? "byte" : "bytes")
        }
      },
      NY = {
        code: WY,
        message: "Too many files"
      };

    function IY(YY, QY) {
      var bY = "application/x-moz-file" === YY.type || (0, rY.c)(YY, QY);
      return [bY, bY ? null : tY(QY)]
    }

    function sY(YY, QY, bY) {
      if (nY(YY.size))
        if (nY(QY) && nY(bY)) {
          if (YY.size > bY) return [!1, EY(bY)];
          if (YY.size < QY) return [!1, UY(QY)]
        } else {
          if (nY(QY) && YY.size < QY) return [!1, UY(QY)];
          if (nY(bY) && YY.size > bY) return [!1, EY(bY)]
        } return [!0, null]
    }

    function nY(YY) {
      return void 0 !== YY && null !== YY
    }

    function MY(YY) {
      return "function" === typeof YY.isPropagationStopped ? YY.isPropagationStopped() : "undefined" !== typeof YY.cancelBubble && YY.cancelBubble
    }

    function aY(YY) {
      return YY.dataTransfer ? Array.prototype.some.call(YY.dataTransfer.types, (function(YY) {
        return "Files" === YY || "application/x-moz-file" === YY
      })) : !!YY.target && !!YY.target.files
    }

    function XY(YY) {
      YY.preventDefault()
    }

    function TY() {
      for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
      return function(YY) {
        for (var bY = arguments.length, lY = new Array(bY > 1 ? bY - 1 : 0), HY = 1; HY < bY; HY++) lY[HY - 1] = arguments[HY];
        return QY.some((function(QY) {
          return !MY(YY) && QY && QY.apply(void 0, [YY].concat(lY)), MY(YY)
        }))
      }
    }

    function RY(YY) {
      return "audio/*" === YY || "video/*" === YY || "image/*" === YY || "text/*" === YY || /\w+\/[-+.\w]+/g.test(YY)
    }

    function SY(YY) {
      return /^.*\.[\w]+$/.test(YY)
    }
    var JY = ["children"],
      kY = ["open"],
      YQ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      QQ = ["refKey", "onChange", "onClick"];

    function bQ(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return vQ(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || HQ(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lQ(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" !== typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null == bY) return;
        var lY, HY, vY = [],
          qY = !0,
          BY = !1;
        try {
          for (bY = bY.call(YY); !(qY = (lY = bY.next()).done) && (vY.push(lY.value), !QY || vY.length !== QY); qY = !0);
        } catch (VY) {
          BY = !0, HY = VY
        } finally {
          try {
            qY || null == bY.return || bY.return()
          } finally {
            if (BY) throw HY
          }
        }
        return vY
      }(YY, QY) || HQ(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HQ(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return vQ(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? vQ(YY, QY) : void 0
      }
    }

    function vQ(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function qQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function BQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? qQ(Object(bY), !0).forEach((function(QY) {
          VQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : qQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function VQ(YY, QY, bY) {
      return QY in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function yQ(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY, lY, HY = {},
          vY = Object.keys(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || (HY[bY] = YY[bY]);
        return HY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var pQ = (0, lY.forwardRef)((function(YY, QY) {
      var bY = YY.children,
        HY = CQ(yQ(YY, JY)),
        vY = HY.open,
        qY = yQ(HY, kY);
      return (0, lY.useImperativeHandle)(QY, (function() {
        return {
          open: vY
        }
      }), [vY]), lY.createElement(lY.Fragment, null, bY(BQ(BQ({}, qY), {}, {
        open: vY
      })))
    }));
    pQ.displayName = "Dropzone";
    var ZQ = {
      disabled: !1,
      getFilesFromEvent: function(YY) {
        return qY(this, void 0, void 0, (function() {
          return BY(this, (function(QY) {
            return CY(YY) && CY(YY.dataTransfer) ? [2, xY(YY.dataTransfer, YY.type)] : function(YY) {
              return CY(YY) && CY(YY.target)
            }(YY) ? [2, oY(YY)] : Array.isArray(YY) && YY.every((function(YY) {
              return "getFile" in YY && "function" === typeof YY.getFile
            })) ? [2, FY(YY)] : [2, []]
          }))
        }))
      },
      maxSize: 1 / 0,
      minSize: 0,
      multiple: !0,
      maxFiles: 0,
      preventDropOnDocument: !0,
      noClick: !1,
      noKeyboard: !1,
      noDrag: !1,
      noDragEventsBubbling: !1,
      validator: null,
      useFsAccessApi: !0,
      autoFocus: !1
    };
    pQ.defaultProps = ZQ, pQ.propTypes = {
      children: vY().func,
      accept: vY().objectOf(vY().arrayOf(vY().string)),
      multiple: vY().bool,
      preventDropOnDocument: vY().bool,
      noClick: vY().bool,
      noKeyboard: vY().bool,
      noDrag: vY().bool,
      noDragEventsBubbling: vY().bool,
      minSize: vY().number,
      maxSize: vY().number,
      maxFiles: vY().number,
      disabled: vY().bool,
      getFilesFromEvent: vY().func,
      onFileDialogCancel: vY().func,
      onFileDialogOpen: vY().func,
      useFsAccessApi: vY().bool,
      autoFocus: vY().bool,
      onDragEnter: vY().func,
      onDragLeave: vY().func,
      onDragOver: vY().func,
      onDrop: vY().func,
      onDropAccepted: vY().func,
      onDropRejected: vY().func,
      onError: vY().func,
      validator: vY().func
    };
    var fQ = {
      qP: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function CQ() {
      var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        QY = BQ(BQ({}, ZQ), YY),
        bY = QY.accept,
        HY = QY.disabled,
        vY = QY.getFilesFromEvent,
        qY = QY.maxSize,
        BY = QY.minSize,
        VY = QY.multiple,
        yY = QY.maxFiles,
        pY = QY.onDragEnter,
        ZY = QY.onDragLeave,
        fY = QY.onDragOver,
        CY = QY.onDrop,
        oY = QY.onDropAccepted,
        FY = QY.onDropRejected,
        xY = QY.onFileDialogCancel,
        KY = QY.onFileDialogOpen,
        eY = QY.useFsAccessApi,
        DY = QY.autoFocus,
        GY = QY.preventDropOnDocument,
        AY = QY.noClick,
        LY = QY.noKeyboard,
        mY = QY.noDrag,
        PY = QY.noDragEventsBubbling,
        rY = QY.onError,
        cY = QY.validator,
        gY = (0, lY.useMemo)((function() {
          return function(YY) {
            if (nY(YY)) return Object.entries(YY).reduce((function(YY, QY) {
              var bY = dY(QY, 2),
                lY = bY[0],
                HY = bY[1];
              return [].concat(jY(YY), [lY], jY(HY))
            }), []).filter((function(YY) {
              return RY(YY) || SY(YY)
            })).join(",")
          }(bY)
        }), [bY]),
        zY = (0, lY.useMemo)((function() {
          return function(YY) {
            return nY(YY) ? [{
              description: "Files",
              accept: Object.entries(YY).filter((function(YY) {
                var QY = dY(YY, 2),
                  bY = QY[0],
                  lY = QY[1],
                  HY = !0;
                return RY(bY) || (console.warn('Skipped "'.concat(bY, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), HY = !1), Array.isArray(lY) && lY.every(SY) || (console.warn('Skipped "'.concat(bY, '" because an invalid file extension was provided.')), HY = !1), HY
              })).reduce((function(YY, QY) {
                var bY = dY(QY, 2),
                  lY = bY[0],
                  HY = bY[1];
                return hY(hY({}, YY), {}, wY({}, lY, HY))
              }), {})
            }] : YY
          }(bY)
        }), [bY]),
        iY = (0, lY.useMemo)((function() {
          return "function" === typeof KY ? KY : FQ
        }), [KY]),
        uY = (0, lY.useMemo)((function() {
          return "function" === typeof xY ? xY : FQ
        }), [xY]),
        OY = (0, lY.useRef)(null),
        WY = (0, lY.useRef)(null),
        tY = lQ((0, lY.useReducer)(oQ, fQ), 2),
        EY = tY[0],
        UY = tY[1],
        JY = EY.qP,
        kY = EY.isFileDialogActive,
        HQ = (0, lY.useRef)("undefined" !== typeof window && window.isSecureContext && eY && "showOpenFilePicker" in window),
        vQ = function() {
          !HQ.current && kY && setTimeout((function() {
            WY.current && (WY.current.files.length || (UY({
              type: "closeDialog"
            }), uY()))
          }), 300)
        };
      (0, lY.useEffect)((function() {
        return window.addEventListener("focus", vQ, !1),
          function() {
            window.removeEventListener("focus", vQ, !1)
          }
      }), [WY, kY, uY, HQ]);
      var qQ = (0, lY.useRef)([]),
        pQ = function(YY) {
          OY.current && OY.current.contains(YY.target) || (YY.preventDefault(), qQ.current = [])
        };
      (0, lY.useEffect)((function() {
        return GY && (document.addEventListener("dragover", XY, !1), document.addEventListener("drop", pQ, !1)),
          function() {
            GY && (document.removeEventListener("dragover", XY), document.removeEventListener("drop", pQ))
          }
      }), [OY, GY]), (0, lY.useEffect)((function() {
        return !HY && DY && OY.current && OY.current.focus(),
          function() {}
      }), [OY, DY, HY]);
      var CQ = (0, lY.useCallback)((function(YY) {
          rY ? rY(YY) : console.error(YY)
        }), [rY]),
        xQ = (0, lY.useCallback)((function(YY) {
          YY.preventDefault(), YY.persist(), wQ(YY), qQ.current = [].concat(bQ(qQ.current), [YY.target]), aY(YY) && Promise.resolve(vY(YY)).then((function(QY) {
            if (!MY(YY) || PY) {
              var bY = QY.length,
                lY = bY > 0 && function(YY) {
                  var QY = YY.files,
                    bY = YY.accept,
                    lY = YY.minSize,
                    HY = YY.maxSize,
                    vY = YY.multiple,
                    qY = YY.maxFiles,
                    BY = YY.validator;
                  return !(!vY && QY.length > 1 || vY && qY >= 1 && QY.length > qY) && QY.every((function(YY) {
                    var QY = dY(IY(YY, bY), 1)[0],
                      vY = dY(sY(YY, lY, HY), 1)[0],
                      qY = BY ? BY(YY) : null;
                    return QY && vY && !qY
                  }))
                }({
                  files: QY,
                  accept: gY,
                  minSize: BY,
                  maxSize: qY,
                  multiple: VY,
                  maxFiles: yY,
                  validator: cY
                });
              UY({
                isDragAccept: lY,
                isDragReject: bY > 0 && !lY,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), pY && pY(YY)
            }
          })).catch((function(YY) {
            return CQ(YY)
          }))
        }), [vY, pY, CQ, PY, gY, BY, qY, VY, yY, cY]),
        KQ = (0, lY.useCallback)((function(YY) {
          YY.preventDefault(), YY.persist(), wQ(YY);
          var QY = aY(YY);
          if (QY && YY.dataTransfer) try {
            YY.dataTransfer.dropEffect = "copy"
          } catch (bY) {}
          return QY && fY && fY(YY), !1
        }), [fY, PY]),
        eQ = (0, lY.useCallback)((function(YY) {
          YY.preventDefault(), YY.persist(), wQ(YY);
          var QY = qQ.current.filter((function(YY) {
              return OY.current && OY.current.contains(YY)
            })),
            bY = QY.indexOf(YY.target); - 1 !== bY && QY.splice(bY, 1), qQ.current = QY, QY.length > 0 || (UY({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), aY(YY) && ZY && ZY(YY))
        }), [OY, ZY, PY]),
        DQ = (0, lY.useCallback)((function(YY, QY) {
          var bY = [],
            lY = [];
          YY.forEach((function(YY) {
            var QY = lQ(IY(YY, gY), 2),
              HY = QY[0],
              vY = QY[1],
              VY = lQ(sY(YY, BY, qY), 2),
              yY = VY[0],
              pY = VY[1],
              ZY = cY ? cY(YY) : null;
            if (HY && yY && !ZY) bY.push(YY);
            else {
              var fY = [vY, pY];
              ZY && (fY = fY.concat(ZY)), lY.push({
                file: YY,
                errors: fY.filter((function(YY) {
                  return YY
                }))
              })
            }
          })), (!VY && bY.length > 1 || VY && yY >= 1 && bY.length > yY) && (bY.forEach((function(YY) {
            lY.push({
              file: YY,
              errors: [NY]
            })
          })), bY.splice(0)), UY({
            acceptedFiles: bY,
            fileRejections: lY,
            type: "setFiles"
          }), CY && CY(bY, lY, QY), lY.length > 0 && FY && FY(lY, QY), bY.length > 0 && oY && oY(bY, QY)
        }), [UY, VY, gY, BY, qY, yY, CY, oY, FY, cY]),
        GQ = (0, lY.useCallback)((function(YY) {
          YY.preventDefault(), YY.persist(), wQ(YY), qQ.current = [], aY(YY) && Promise.resolve(vY(YY)).then((function(QY) {
            MY(YY) && !PY || DQ(QY, YY)
          })).catch((function(YY) {
            return CQ(YY)
          })), UY({
            type: "reset"
          })
        }), [vY, DQ, CQ, PY]),
        AQ = (0, lY.useCallback)((function() {
          if (HQ.current) {
            UY({
              type: "openDialog"
            }), iY();
            var YY = {
              multiple: VY,
              types: zY
            };
            window.showOpenFilePicker(YY).then((function(YY) {
              return vY(YY)
            })).then((function(YY) {
              DQ(YY, null), UY({
                type: "closeDialog"
              })
            })).catch((function(YY) {
              var QY;
              (QY = YY) instanceof DOMException && ("AbortError" === QY.name || QY.code === QY.ABORT_ERR) ? (uY(YY), UY({
                type: "closeDialog"
              })) : ! function(YY) {
                return YY instanceof DOMException && ("SecurityError" === YY.name || YY.code === YY.SECURITY_ERR)
              }(YY) ? CQ(YY) : (HQ.current = !1, WY.current ? (WY.current.value = null, WY.current.click()) : CQ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else WY.current && (UY({
            type: "openDialog"
          }), iY(), WY.current.value = null, WY.current.click())
        }), [UY, iY, uY, eY, DQ, CQ, zY, VY]),
        LQ = (0, lY.useCallback)((function(YY) {
          OY.current && OY.current.isEqualNode(YY.target) && (" " !== YY.key && "Enter" !== YY.key && 32 !== YY.keyCode && 13 !== YY.keyCode || (YY.preventDefault(), AQ()))
        }), [OY, AQ]),
        mQ = (0, lY.useCallback)((function() {
          UY({
            type: "focus"
          })
        }), []),
        PQ = (0, lY.useCallback)((function() {
          UY({
            type: "blur"
          })
        }), []),
        rQ = (0, lY.useCallback)((function() {
          AY || (! function() {
            var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(YY) {
              return -1 !== YY.indexOf("MSIE") || -1 !== YY.indexOf("Trident/")
            }(YY) || function(YY) {
              return -1 !== YY.indexOf("Edge/")
            }(YY)
          }() ? AQ() : setTimeout(AQ, 0))
        }), [AY, AQ]),
        jQ = function(YY) {
          return HY ? null : YY
        },
        cQ = function(YY) {
          return LY ? null : jQ(YY)
        },
        hQ = function(YY) {
          return mY ? null : jQ(YY)
        },
        wQ = function(YY) {
          PY && YY.stopPropagation()
        },
        dQ = (0, lY.useMemo)((function() {
          return function() {
            var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              QY = YY.refKey,
              bY = void 0 === QY ? "ref" : QY,
              lY = YY.role,
              vY = YY.onKeyDown,
              qY = YY.onFocus,
              BY = YY.onBlur,
              VY = YY.onClick,
              yY = YY.onDragEnter,
              pY = YY.onDragOver,
              ZY = YY.onDragLeave,
              fY = YY.onDrop,
              CY = yQ(YY, YQ);
            return BQ(BQ(VQ({
              onKeyDown: cQ(TY(vY, LQ)),
              onFocus: cQ(TY(qY, mQ)),
              onBlur: cQ(TY(BY, PQ)),
              onClick: jQ(TY(VY, rQ)),
              onDragEnter: hQ(TY(yY, xQ)),
              onDragOver: hQ(TY(pY, KQ)),
              onDragLeave: hQ(TY(ZY, eQ)),
              onDrop: hQ(TY(fY, GQ)),
              role: "string" === typeof lY && "" !== lY ? lY : "presentation"
            }, bY, OY), HY || LY ? {} : {
              tabIndex: 0
            }), CY)
          }
        }), [OY, LQ, mQ, PQ, rQ, xQ, KQ, eQ, GQ, LY, mY, HY]),
        gQ = (0, lY.useCallback)((function(YY) {
          YY.stopPropagation()
        }), []),
        zQ = (0, lY.useMemo)((function() {
          return function() {
            var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              QY = YY.refKey,
              bY = void 0 === QY ? "ref" : QY,
              lY = YY.onChange,
              HY = YY.onClick,
              vY = yQ(YY, QQ);
            return BQ(BQ({}, VQ({
              accept: gY,
              multiple: VY,
              type: "file",
              style: {
                display: "none"
              },
              onChange: jQ(TY(lY, GQ)),
              onClick: jQ(TY(HY, gQ)),
              tabIndex: -1
            }, bY, WY)), vY)
          }
        }), [WY, bY, VY, GQ, HY]);
      return BQ(BQ({}, EY), {}, {
        qP: JY && !HY,
        getRootProps: dQ,
        getInputProps: zQ,
        rootRef: OY,
        inputRef: WY,
        open: jQ(AQ)
      })
    }

    function oQ(YY, QY) {
      switch (QY.type) {
        case "focus":
          return BQ(BQ({}, YY), {}, {
            qP: !0
          });
        case "blur":
          return BQ(BQ({}, YY), {}, {
            qP: !1
          });
        case "openDialog":
          return BQ(BQ({}, fQ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return BQ(BQ({}, YY), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return BQ(BQ({}, YY), {}, {
            isDragActive: QY.isDragActive,
            isDragAccept: QY.isDragAccept,
            isDragReject: QY.isDragReject
          });
        case "setFiles":
          return BQ(BQ({}, YY), {}, {
            acceptedFiles: QY.acceptedFiles,
            fileRejections: QY.fileRejections
          });
        case "reset":
          return BQ({}, fQ);
        default:
          return YY
      }
    }

    function FQ() {}
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);