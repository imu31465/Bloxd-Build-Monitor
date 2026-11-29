export const id = 128;
export const ids = [128];
export const modules = {
  5852: (XX, RX) => {
    RX.b = function(XX, RX) {
      if (XX && RX) {
        var CX = Array.isArray(RX) ? RX : RX.split(","),
          fX = XX.name || "",
          aX = (XX.type || "").toLowerCase(),
          nX = aX.replace(/\/.*$/, "");
        return CX.some((function(XX) {
          var RX = XX.trim().toLowerCase();
          return "." === RX.charAt(0) ? fX.toLowerCase().endsWith(RX) : RX.endsWith("/*") ? nX === RX.replace(/\/.*$/, "") : aX === RX
        }))
      }
      return !0
    }
  },
  5821: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => PR
    });
    var fX = CX(58),
      aX = CX(5827),
      nX = CX.n(aX);

    function AX(XX, RX, CX, fX) {
      return new(CX || (CX = Promise))((function(aX, nX) {
        function AX(XX) {
          try {
            iX(fX.next(XX))
          } catch (RX) {
            nX(RX)
          }
        }

        function oX(XX) {
          try {
            iX(fX.throw(XX))
          } catch (RX) {
            nX(RX)
          }
        }

        function iX(XX) {
          var RX;
          XX.done ? aX(XX.value) : (RX = XX.value, RX instanceof CX ? RX : new CX((function(XX) {
            XX(RX)
          }))).then(AX, oX)
        }
        iX((fX = fX.apply(XX, RX || [])).next())
      }))
    }

    function oX(XX, RX) {
      var CX, fX, aX, nX, AX = {
        label: 0,
        sent: function() {
          if (1 & aX[0]) throw aX[1];
          return aX[1]
        },
        trys: [],
        ops: []
      };
      return nX = {
        next: oX(0),
        throw: oX(1),
        return: oX(2)
      }, "function" === typeof Symbol && (nX[Symbol.iterator] = function() {
        return this
      }), nX;

      function oX(oX) {
        return function(iX) {
          return function(oX) {
            if (CX) throw new TypeError("Generator is already executing.");
            for (; nX && (nX = 0, oX[0] && (AX = 0)), AX;) try {
              if (CX = 1, fX && (aX = 2 & oX[0] ? fX.return : oX[0] ? fX.throw || ((aX = fX.return) && aX.call(fX), 0) : fX.next) && !(aX = aX.call(fX, oX[1])).done) return aX;
              switch (fX = 0, aX && (oX = [2 & oX[0], aX.value]), oX[0]) {
                case 0:
                case 1:
                  aX = oX;
                  break;
                case 4:
                  return AX.label++, {
                    value: oX[1],
                    done: !1
                  };
                case 5:
                  AX.label++, fX = oX[1], oX = [0];
                  continue;
                case 7:
                  oX = AX.ops.pop(), AX.trys.pop();
                  continue;
                default:
                  if (!(aX = (aX = AX.trys).length > 0 && aX[aX.length - 1]) && (6 === oX[0] || 2 === oX[0])) {
                    AX = 0;
                    continue
                  }
                  if (3 === oX[0] && (!aX || oX[1] > aX[0] && oX[1] < aX[3])) {
                    AX.label = oX[1];
                    break
                  }
                  if (6 === oX[0] && AX.label < aX[1]) {
                    AX.label = aX[1], aX = oX;
                    break
                  }
                  if (aX && AX.label < aX[2]) {
                    AX.label = aX[2], AX.ops.push(oX);
                    break
                  }
                  aX[2] && AX.ops.pop(), AX.trys.pop();
                  continue
              }
              oX = RX.call(XX, AX)
            } catch (iX) {
              oX = [6, iX], fX = 0
            } finally {
              CX = aX = 0
            }
            if (5 & oX[0]) throw oX[1];
            return {
              value: oX[0] ? oX[1] : void 0,
              done: !0
            }
          }([oX, iX])
        }
      }
    }
    Object.create;

    function iX(XX, RX) {
      var CX = "function" === typeof Symbol && XX[Symbol.iterator];
      if (!CX) return XX;
      var fX, aX, nX = CX.call(XX),
        AX = [];
      try {
        for (;
          (void 0 === RX || RX-- > 0) && !(fX = nX.next()).done;) AX.push(fX.value)
      } catch (oX) {
        aX = {
          error: oX
        }
      } finally {
        try {
          fX && !fX.done && (CX = nX.return) && CX.call(nX)
        } finally {
          if (aX) throw aX.error
        }
      }
      return AX
    }

    function LX(XX, RX, CX) {
      if (CX || 2 === arguments.length)
        for (var fX, aX = 0, nX = RX.length; aX < nX; aX++) !fX && aX in RX || (fX || (fX = Array.prototype.slice.call(RX, 0, aX)), fX[aX] = RX[aX]);
      return XX.concat(fX || Array.prototype.slice.call(RX))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var cX = new Map([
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
      ["bA", "application/vnd.ms-outlook"]
    ]);

    function dX(XX, RX) {
      var CX = function(XX) {
        var RX = XX.name;
        if (RX && -1 !== RX.lastIndexOf(".") && !XX.type) {
          var CX = RX.split(".").pop().toLowerCase(),
            fX = cX.get(CX);
          fX && Object.defineProperty(XX, "type", {
            value: fX,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return XX
      }(XX);
      if ("string" !== typeof CX.path) {
        var fX = XX.webkitRelativePath;
        Object.defineProperty(CX, "path", {
          value: "string" === typeof RX ? RX : "string" === typeof fX && fX.length > 0 ? fX : XX.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return CX
    }
    var hX = [".DS_Store", "Thumbs.db"];

    function PX(XX) {
      return "object" === typeof XX && null !== XX
    }

    function GX(XX) {
      return QX(XX.target.files).map((function(XX) {
        return dX(XX)
      }))
    }

    function NX(XX) {
      return AX(this, void 0, void 0, (function() {
        return oX(this, (function(RX) {
          switch (RX.label) {
            case 0:
              return [4, Promise.all(XX.map((function(XX) {
                return XX.getFile()
              })))];
            case 1:
              return [2, RX.sent().map((function(XX) {
                return dX(XX)
              }))]
          }
        }))
      }))
    }

    function eX(XX, RX) {
      return AX(this, void 0, void 0, (function() {
        var CX;
        return oX(this, (function(fX) {
          switch (fX.label) {
            case 0:
              return XX.items ? (CX = QX(XX.items).filter((function(XX) {
                return "file" === XX.kind
              })), "drop" !== RX ? [2, CX] : [4, Promise.all(CX.map(TX))]) : [3, 2];
            case 1:
              return [2, bX(uX(fX.sent()))];
            case 2:
              return [2, bX(QX(XX.files).map((function(XX) {
                return dX(XX)
              })))]
          }
        }))
      }))
    }

    function bX(XX) {
      return XX.filter((function(XX) {
        return -1 === hX.indexOf(XX.name)
      }))
    }

    function QX(XX) {
      if (null === XX) return [];
      for (var RX = [], CX = 0; CX < XX.length; CX++) {
        var fX = XX[CX];
        RX.push(fX)
      }
      return RX
    }

    function TX(XX) {
      if ("function" !== typeof XX.webkitGetAsEntry) return jX(XX);
      var RX = XX.webkitGetAsEntry();
      return RX && RX.isDirectory ? zX(RX) : jX(XX)
    }

    function uX(XX) {
      return XX.reduce((function(XX, RX) {
        return LX(LX([], iX(XX), !1), iX(Array.isArray(RX) ? uX(RX) : [RX]), !1)
      }), [])
    }

    function jX(XX) {
      var RX = XX.getAsFile();
      if (!RX) return Promise.reject("".concat(XX, " is not a File"));
      var CX = dX(RX);
      return Promise.resolve(CX)
    }

    function SX(XX) {
      return AX(this, void 0, void 0, (function() {
        return oX(this, (function(RX) {
          return [2, XX.isDirectory ? zX(XX) : WX(XX)]
        }))
      }))
    }

    function zX(XX) {
      var RX = XX.createReader();
      return new Promise((function(XX, CX) {
        var fX = [];
        ! function aX() {
          var nX = this;
          RX.readEntries((function(RX) {
            return AX(nX, void 0, void 0, (function() {
              var nX, AX, iX;
              return oX(this, (function(oX) {
                switch (oX.label) {
                  case 0:
                    if (RX.length) return [3, 5];
                    oX.label = 1;
                  case 1:
                    return oX.trys.push([1, 3, , 4]), [4, Promise.all(fX)];
                  case 2:
                    return nX = oX.sent(), XX(nX), [3, 4];
                  case 3:
                    return AX = oX.sent(), CX(AX), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    iX = Promise.all(RX.map(SX)), fX.push(iX), aX(), oX.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(XX) {
            CX(XX)
          }))
        }()
      }))
    }

    function WX(XX) {
      return AX(this, void 0, void 0, (function() {
        return oX(this, (function(RX) {
          return [2, new Promise((function(RX, CX) {
            XX.file((function(CX) {
              var fX = dX(CX, XX.fullPath);
              RX(fX)
            }), (function(XX) {
              CX(XX)
            }))
          }))]
        }))
      }))
    }
    var ZX = CX(5852);

    function JX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return FX(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || UX(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function BX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? pX(Object(CX), !0).forEach((function(RX) {
          VX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : pX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function VX(XX, RX, CX) {
      return RX in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function MX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" !== typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null == CX) return;
        var fX, aX, nX = [],
          AX = !0,
          oX = !1;
        try {
          for (CX = CX.call(XX); !(AX = (fX = CX.next()).done) && (nX.push(fX.value), !RX || nX.length !== RX); AX = !0);
        } catch (iX) {
          oX = !0, aX = iX
        } finally {
          try {
            AX || null == CX.return || CX.return()
          } finally {
            if (oX) throw aX
          }
        }
        return nX
      }(XX, RX) || UX(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UX(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return FX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? FX(XX, RX) : void 0
      }
    }

    function FX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var xX = "file-invalid-type",
      yX = "file-too-large",
      kX = "file-too-small",
      mX = "too-many-files",
      vX = function(XX) {
        XX = Array.isArray(XX) && 1 === XX.length ? XX[0] : XX;
        var RX = Array.isArray(XX) ? "one of ".concat(XX.join(", ")) : XX;
        return {
          code: xX,
          message: "File type must be ".concat(RX)
        }
      },
      KX = function(XX) {
        return {
          code: yX,
          message: "File is larger than ".concat(XX, " ").concat(1 === XX ? "byte" : "bytes")
        }
      },
      qX = function(XX) {
        return {
          code: kX,
          message: "File is smaller than ".concat(XX, " ").concat(1 === XX ? "byte" : "bytes")
        }
      },
      lX = {
        code: mX,
        message: "Too many files"
      };

    function YX(XX, RX) {
      var CX = "application/x-moz-file" === XX.type || (0, ZX.b)(XX, RX);
      return [CX, CX ? null : vX(RX)]
    }

    function DX(XX, RX, CX) {
      if (IX(XX.size))
        if (IX(RX) && IX(CX)) {
          if (XX.size > CX) return [!1, KX(CX)];
          if (XX.size < RX) return [!1, qX(RX)]
        } else {
          if (IX(RX) && XX.size < RX) return [!1, qX(RX)];
          if (IX(CX) && XX.size > CX) return [!1, KX(CX)]
        } return [!0, null]
    }

    function IX(XX) {
      return void 0 !== XX && null !== XX
    }

    function wX(XX) {
      return "function" === typeof XX.isPropagationStopped ? XX.isPropagationStopped() : "undefined" !== typeof XX.cancelBubble && XX.cancelBubble
    }

    function HX(XX) {
      return XX.dataTransfer ? Array.prototype.some.call(XX.dataTransfer.types, (function(XX) {
        return "Files" === XX || "application/x-moz-file" === XX
      })) : !!XX.target && !!XX.target.files
    }

    function sX(XX) {
      XX.preventDefault()
    }

    function OX() {
      for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
      return function(XX) {
        for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
        return RX.some((function(RX) {
          return !wX(XX) && RX && RX.apply(void 0, [XX].concat(fX)), wX(XX)
        }))
      }
    }

    function gX(XX) {
      return "audio/*" === XX || "video/*" === XX || "image/*" === XX || "text/*" === XX || /\w+\/[-+.\w]+/g.test(XX)
    }

    function EX(XX) {
      return /^.*\.[\w]+$/.test(XX)
    }
    var tX = ["children"],
      rX = ["open"],
      XR = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      RR = ["refKey", "onChange", "onClick"];

    function CR(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return nR(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || aR(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fR(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" !== typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null == CX) return;
        var fX, aX, nX = [],
          AX = !0,
          oX = !1;
        try {
          for (CX = CX.call(XX); !(AX = (fX = CX.next()).done) && (nX.push(fX.value), !RX || nX.length !== RX); AX = !0);
        } catch (iX) {
          oX = !0, aX = iX
        } finally {
          try {
            AX || null == CX.return || CX.return()
          } finally {
            if (oX) throw aX
          }
        }
        return nX
      }(XX, RX) || aR(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aR(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return nR(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? nR(XX, RX) : void 0
      }
    }

    function nR(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function AR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function oR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? AR(Object(CX), !0).forEach((function(RX) {
          iR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : AR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function iR(XX, RX, CX) {
      return RX in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function LR(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX, fX, aX = {},
          nX = Object.keys(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || (aX[CX] = XX[CX]);
        return aX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var cR = (0, fX.forwardRef)((function(XX, RX) {
      var CX = XX.children,
        aX = PR(LR(XX, tX)),
        nX = aX.open,
        AX = LR(aX, rX);
      return (0, fX.useImperativeHandle)(RX, (function() {
        return {
          open: nX
        }
      }), [nX]), fX.createElement(fX.Fragment, null, CX(oR(oR({}, AX), {}, {
        open: nX
      })))
    }));
    cR.displayName = "Dropzone";
    var dR = {
      disabled: !1,
      getFilesFromEvent: function(XX) {
        return AX(this, void 0, void 0, (function() {
          return oX(this, (function(RX) {
            return PX(XX) && PX(XX.dataTransfer) ? [2, eX(XX.dataTransfer, XX.type)] : function(XX) {
              return PX(XX) && PX(XX.target)
            }(XX) ? [2, GX(XX)] : Array.isArray(XX) && XX.every((function(XX) {
              return "getFile" in XX && "function" === typeof XX.getFile
            })) ? [2, NX(XX)] : [2, []]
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
    cR.defaultProps = dR, cR.propTypes = {
      children: nX().func,
      accept: nX().objectOf(nX().arrayOf(nX().string)),
      multiple: nX().bool,
      preventDropOnDocument: nX().bool,
      noClick: nX().bool,
      noKeyboard: nX().bool,
      noDrag: nX().bool,
      noDragEventsBubbling: nX().bool,
      minSize: nX().number,
      maxSize: nX().number,
      maxFiles: nX().number,
      disabled: nX().bool,
      getFilesFromEvent: nX().func,
      onFileDialogCancel: nX().func,
      onFileDialogOpen: nX().func,
      useFsAccessApi: nX().bool,
      autoFocus: nX().bool,
      onDragEnter: nX().func,
      onDragLeave: nX().func,
      onDragOver: nX().func,
      onDrop: nX().func,
      onDropAccepted: nX().func,
      onDropRejected: nX().func,
      onError: nX().func,
      validator: nX().func
    };
    var hR = {
      WU: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function PR() {
      var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        RX = oR(oR({}, dR), XX),
        CX = RX.accept,
        aX = RX.disabled,
        nX = RX.getFilesFromEvent,
        AX = RX.maxSize,
        oX = RX.minSize,
        iX = RX.multiple,
        LX = RX.maxFiles,
        cX = RX.onDragEnter,
        dX = RX.onDragLeave,
        hX = RX.onDragOver,
        PX = RX.onDrop,
        GX = RX.onDropAccepted,
        NX = RX.onDropRejected,
        eX = RX.onFileDialogCancel,
        bX = RX.onFileDialogOpen,
        QX = RX.useFsAccessApi,
        TX = RX.autoFocus,
        uX = RX.preventDropOnDocument,
        jX = RX.noClick,
        SX = RX.noKeyboard,
        zX = RX.noDrag,
        WX = RX.noDragEventsBubbling,
        ZX = RX.onError,
        pX = RX.validator,
        UX = (0, fX.useMemo)((function() {
          return function(XX) {
            if (IX(XX)) return Object.entries(XX).reduce((function(XX, RX) {
              var CX = MX(RX, 2),
                fX = CX[0],
                aX = CX[1];
              return [].concat(JX(XX), [fX], JX(aX))
            }), []).filter((function(XX) {
              return gX(XX) || EX(XX)
            })).join(",")
          }(CX)
        }), [CX]),
        FX = (0, fX.useMemo)((function() {
          return function(XX) {
            return IX(XX) ? [{
              description: "Files",
              accept: Object.entries(XX).filter((function(XX) {
                var RX = MX(XX, 2),
                  CX = RX[0],
                  fX = RX[1],
                  aX = !0;
                return gX(CX) || (console.warn('Skipped "'.concat(CX, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), aX = !1), Array.isArray(fX) && fX.every(EX) || (console.warn('Skipped "'.concat(CX, '" because an invalid file extension was provided.')), aX = !1), aX
              })).reduce((function(XX, RX) {
                var CX = MX(RX, 2),
                  fX = CX[0],
                  aX = CX[1];
                return BX(BX({}, XX), {}, VX({}, fX, aX))
              }), {})
            }] : XX
          }(CX)
        }), [CX]),
        xX = (0, fX.useMemo)((function() {
          return "function" === typeof bX ? bX : NR
        }), [bX]),
        yX = (0, fX.useMemo)((function() {
          return "function" === typeof eX ? eX : NR
        }), [eX]),
        kX = (0, fX.useRef)(null),
        mX = (0, fX.useRef)(null),
        vX = fR((0, fX.useReducer)(GR, hR), 2),
        KX = vX[0],
        qX = vX[1],
        tX = KX.WU,
        rX = KX.isFileDialogActive,
        aR = (0, fX.useRef)("undefined" !== typeof window && window.isSecureContext && QX && "showOpenFilePicker" in window),
        nR = function() {
          !aR.current && rX && setTimeout((function() {
            mX.current && (mX.current.files.length || (qX({
              type: "closeDialog"
            }), yX()))
          }), 300)
        };
      (0, fX.useEffect)((function() {
        return window.addEventListener("focus", nR, !1),
          function() {
            window.removeEventListener("focus", nR, !1)
          }
      }), [mX, rX, yX, aR]);
      var AR = (0, fX.useRef)([]),
        cR = function(XX) {
          kX.current && kX.current.contains(XX.target) || (XX.preventDefault(), AR.current = [])
        };
      (0, fX.useEffect)((function() {
        return uX && (document.addEventListener("dragover", sX, !1), document.addEventListener("drop", cR, !1)),
          function() {
            uX && (document.removeEventListener("dragover", sX), document.removeEventListener("drop", cR))
          }
      }), [kX, uX]), (0, fX.useEffect)((function() {
        return !aX && TX && kX.current && kX.current.focus(),
          function() {}
      }), [kX, TX, aX]);
      var PR = (0, fX.useCallback)((function(XX) {
          ZX ? ZX(XX) : console.error(XX)
        }), [ZX]),
        eR = (0, fX.useCallback)((function(XX) {
          XX.preventDefault(), XX.persist(), VR(XX), AR.current = [].concat(CR(AR.current), [XX.target]), HX(XX) && Promise.resolve(nX(XX)).then((function(RX) {
            if (!wX(XX) || WX) {
              var CX = RX.length,
                fX = CX > 0 && function(XX) {
                  var RX = XX.files,
                    CX = XX.accept,
                    fX = XX.minSize,
                    aX = XX.maxSize,
                    nX = XX.multiple,
                    AX = XX.maxFiles,
                    oX = XX.validator;
                  return !(!nX && RX.length > 1 || nX && AX >= 1 && RX.length > AX) && RX.every((function(XX) {
                    var RX = MX(YX(XX, CX), 1)[0],
                      nX = MX(DX(XX, fX, aX), 1)[0],
                      AX = oX ? oX(XX) : null;
                    return RX && nX && !AX
                  }))
                }({
                  files: RX,
                  accept: UX,
                  minSize: oX,
                  maxSize: AX,
                  multiple: iX,
                  maxFiles: LX,
                  validator: pX
                });
              qX({
                isDragAccept: fX,
                isDragReject: CX > 0 && !fX,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), cX && cX(XX)
            }
          })).catch((function(XX) {
            return PR(XX)
          }))
        }), [nX, cX, PR, WX, UX, oX, AX, iX, LX, pX]),
        bR = (0, fX.useCallback)((function(XX) {
          XX.preventDefault(), XX.persist(), VR(XX);
          var RX = HX(XX);
          if (RX && XX.dataTransfer) try {
            XX.dataTransfer.dropEffect = "copy"
          } catch (CX) {}
          return RX && hX && hX(XX), !1
        }), [hX, WX]),
        QR = (0, fX.useCallback)((function(XX) {
          XX.preventDefault(), XX.persist(), VR(XX);
          var RX = AR.current.filter((function(XX) {
              return kX.current && kX.current.contains(XX)
            })),
            CX = RX.indexOf(XX.target); - 1 !== CX && RX.splice(CX, 1), AR.current = RX, RX.length > 0 || (qX({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), HX(XX) && dX && dX(XX))
        }), [kX, dX, WX]),
        TR = (0, fX.useCallback)((function(XX, RX) {
          var CX = [],
            fX = [];
          XX.forEach((function(XX) {
            var RX = fR(YX(XX, UX), 2),
              aX = RX[0],
              nX = RX[1],
              iX = fR(DX(XX, oX, AX), 2),
              LX = iX[0],
              cX = iX[1],
              dX = pX ? pX(XX) : null;
            if (aX && LX && !dX) CX.push(XX);
            else {
              var hX = [nX, cX];
              dX && (hX = hX.concat(dX)), fX.push({
                file: XX,
                errors: hX.filter((function(XX) {
                  return XX
                }))
              })
            }
          })), (!iX && CX.length > 1 || iX && LX >= 1 && CX.length > LX) && (CX.forEach((function(XX) {
            fX.push({
              file: XX,
              errors: [lX]
            })
          })), CX.splice(0)), qX({
            acceptedFiles: CX,
            fileRejections: fX,
            type: "setFiles"
          }), PX && PX(CX, fX, RX), fX.length > 0 && NX && NX(fX, RX), CX.length > 0 && GX && GX(CX, RX)
        }), [qX, iX, UX, oX, AX, LX, PX, GX, NX, pX]),
        uR = (0, fX.useCallback)((function(XX) {
          XX.preventDefault(), XX.persist(), VR(XX), AR.current = [], HX(XX) && Promise.resolve(nX(XX)).then((function(RX) {
            wX(XX) && !WX || TR(RX, XX)
          })).catch((function(XX) {
            return PR(XX)
          })), qX({
            type: "reset"
          })
        }), [nX, TR, PR, WX]),
        jR = (0, fX.useCallback)((function() {
          if (aR.current) {
            qX({
              type: "openDialog"
            }), xX();
            var XX = {
              multiple: iX,
              types: FX
            };
            window.showOpenFilePicker(XX).then((function(XX) {
              return nX(XX)
            })).then((function(XX) {
              TR(XX, null), qX({
                type: "closeDialog"
              })
            })).catch((function(XX) {
              var RX;
              (RX = XX) instanceof DOMException && ("AbortError" === RX.name || RX.code === RX.ABORT_ERR) ? (yX(XX), qX({
                type: "closeDialog"
              })) : ! function(XX) {
                return XX instanceof DOMException && ("SecurityError" === XX.name || XX.code === XX.SECURITY_ERR)
              }(XX) ? PR(XX) : (aR.current = !1, mX.current ? (mX.current.value = null, mX.current.click()) : PR(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else mX.current && (qX({
            type: "openDialog"
          }), xX(), mX.current.value = null, mX.current.click())
        }), [qX, xX, yX, QX, TR, PR, FX, iX]),
        SR = (0, fX.useCallback)((function(XX) {
          kX.current && kX.current.isEqualNode(XX.target) && (" " !== XX.key && "Enter" !== XX.key && 32 !== XX.keyCode && 13 !== XX.keyCode || (XX.preventDefault(), jR()))
        }), [kX, jR]),
        zR = (0, fX.useCallback)((function() {
          qX({
            type: "focus"
          })
        }), []),
        WR = (0, fX.useCallback)((function() {
          qX({
            type: "blur"
          })
        }), []),
        ZR = (0, fX.useCallback)((function() {
          jX || (! function() {
            var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(XX) {
              return -1 !== XX.indexOf("MSIE") || -1 !== XX.indexOf("Trident/")
            }(XX) || function(XX) {
              return -1 !== XX.indexOf("Edge/")
            }(XX)
          }() ? jR() : setTimeout(jR, 0))
        }), [jX, jR]),
        JR = function(XX) {
          return aX ? null : XX
        },
        pR = function(XX) {
          return SX ? null : JR(XX)
        },
        BR = function(XX) {
          return zX ? null : JR(XX)
        },
        VR = function(XX) {
          WX && XX.stopPropagation()
        },
        MR = (0, fX.useMemo)((function() {
          return function() {
            var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              RX = XX.refKey,
              CX = void 0 === RX ? "ref" : RX,
              fX = XX.role,
              nX = XX.onKeyDown,
              AX = XX.onFocus,
              oX = XX.onBlur,
              iX = XX.onClick,
              LX = XX.onDragEnter,
              cX = XX.onDragOver,
              dX = XX.onDragLeave,
              hX = XX.onDrop,
              PX = LR(XX, XR);
            return oR(oR(iR({
              onKeyDown: pR(OX(nX, SR)),
              onFocus: pR(OX(AX, zR)),
              onBlur: pR(OX(oX, WR)),
              onClick: JR(OX(iX, ZR)),
              onDragEnter: BR(OX(LX, eR)),
              onDragOver: BR(OX(cX, bR)),
              onDragLeave: BR(OX(dX, QR)),
              onDrop: BR(OX(hX, uR)),
              role: "string" === typeof fX && "" !== fX ? fX : "presentation"
            }, CX, kX), aX || SX ? {} : {
              tabIndex: 0
            }), PX)
          }
        }), [kX, SR, zR, WR, ZR, eR, bR, QR, uR, SX, zX, aX]),
        UR = (0, fX.useCallback)((function(XX) {
          XX.stopPropagation()
        }), []),
        FR = (0, fX.useMemo)((function() {
          return function() {
            var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              RX = XX.refKey,
              CX = void 0 === RX ? "ref" : RX,
              fX = XX.onChange,
              aX = XX.onClick,
              nX = LR(XX, RR);
            return oR(oR({}, iR({
              accept: UX,
              multiple: iX,
              type: "file",
              style: {
                display: "none"
              },
              onChange: JR(OX(fX, uR)),
              onClick: JR(OX(aX, UR)),
              tabIndex: -1
            }, CX, mX)), nX)
          }
        }), [mX, CX, iX, uR, aX]);
      return oR(oR({}, KX), {}, {
        WU: tX && !aX,
        getRootProps: MR,
        getInputProps: FR,
        rootRef: kX,
        inputRef: mX,
        open: JR(jR)
      })
    }

    function GR(XX, RX) {
      switch (RX.type) {
        case "focus":
          return oR(oR({}, XX), {}, {
            WU: !0
          });
        case "blur":
          return oR(oR({}, XX), {}, {
            WU: !1
          });
        case "openDialog":
          return oR(oR({}, hR), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return oR(oR({}, XX), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return oR(oR({}, XX), {}, {
            isDragActive: RX.isDragActive,
            isDragAccept: RX.isDragAccept,
            isDragReject: RX.isDragReject
          });
        case "setFiles":
          return oR(oR({}, XX), {}, {
            acceptedFiles: RX.acceptedFiles,
            fileRejections: RX.fileRejections
          });
        case "reset":
          return oR({}, hR);
        default:
          return XX
      }
    }

    function NR() {}
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);