export const id = 130;
export const ids = [130];
export const modules = {
  6642: (II, RI) => {
    RI.e = function(II, RI) {
      if (II && RI) {
        var sI = Array.isArray(RI) ? RI : RI.split(","),
          WI = II.name || "",
          QI = (II.type || "").toLowerCase(),
          TI = QI.replace(/\/.*$/, "");
        return sI.some((function(II) {
          var RI = II.trim().toLowerCase();
          return "." === RI.charAt(0) ? WI.toLowerCase().endsWith(RI) : RI.endsWith("/*") ? TI === RI.replace(/\/.*$/, "") : QI === RI
        }))
      }
      return !0
    }
  },
  6615: (II, RI, sI) => {
    sI.d(RI, {
      d: () => zR
    });
    var WI = sI(73),
      QI = sI(6619),
      TI = sI.n(QI);

    function eI(II, RI, sI, WI) {
      return new(sI || (sI = Promise))((function(QI, TI) {
        function eI(II) {
          try {
            MI(WI.next(II))
          } catch (RI) {
            TI(RI)
          }
        }

        function gI(II) {
          try {
            MI(WI.throw(II))
          } catch (RI) {
            TI(RI)
          }
        }

        function MI(II) {
          var RI;
          II.done ? QI(II.value) : (RI = II.value, RI instanceof sI ? RI : new sI((function(II) {
            II(RI)
          }))).then(eI, gI)
        }
        MI((WI = WI.apply(II, RI || [])).next())
      }))
    }

    function gI(II, RI) {
      var sI, WI, QI, TI, eI = {
        label: 0,
        sent: function() {
          if (1 & QI[0]) throw QI[1];
          return QI[1]
        },
        trys: [],
        ops: []
      };
      return TI = {
        next: gI(0),
        throw: gI(1),
        return: gI(2)
      }, "function" === typeof Symbol && (TI[Symbol.iterator] = function() {
        return this
      }), TI;

      function gI(gI) {
        return function(MI) {
          return function(gI) {
            if (sI) throw new TypeError("Generator is already executing.");
            for (; TI && (TI = 0, gI[0] && (eI = 0)), eI;) try {
              if (sI = 1, WI && (QI = 2 & gI[0] ? WI.return : gI[0] ? WI.throw || ((QI = WI.return) && QI.call(WI), 0) : WI.next) && !(QI = QI.call(WI, gI[1])).done) return QI;
              switch (WI = 0, QI && (gI = [2 & gI[0], QI.value]), gI[0]) {
                case 0:
                case 1:
                  QI = gI;
                  break;
                case 4:
                  return eI.label++, {
                    value: gI[1],
                    done: !1
                  };
                case 5:
                  eI.label++, WI = gI[1], gI = [0];
                  continue;
                case 7:
                  gI = eI.ops.pop(), eI.trys.pop();
                  continue;
                default:
                  if (!(QI = (QI = eI.trys).length > 0 && QI[QI.length - 1]) && (6 === gI[0] || 2 === gI[0])) {
                    eI = 0;
                    continue
                  }
                  if (3 === gI[0] && (!QI || gI[1] > QI[0] && gI[1] < QI[3])) {
                    eI.label = gI[1];
                    break
                  }
                  if (6 === gI[0] && eI.label < QI[1]) {
                    eI.label = QI[1], QI = gI;
                    break
                  }
                  if (QI && eI.label < QI[2]) {
                    eI.label = QI[2], eI.ops.push(gI);
                    break
                  }
                  QI[2] && eI.ops.pop(), eI.trys.pop();
                  continue
              }
              gI = RI.call(II, eI)
            } catch (MI) {
              gI = [6, MI], WI = 0
            } finally {
              sI = QI = 0
            }
            if (5 & gI[0]) throw gI[1];
            return {
              value: gI[0] ? gI[1] : void 0,
              done: !0
            }
          }([gI, MI])
        }
      }
    }
    Object.create;

    function MI(II, RI) {
      var sI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!sI) return II;
      var WI, QI, TI = sI.call(II),
        eI = [];
      try {
        for (;
          (void 0 === RI || RI-- > 0) && !(WI = TI.next()).done;) eI.push(WI.value)
      } catch (gI) {
        QI = {
          error: gI
        }
      } finally {
        try {
          WI && !WI.done && (sI = TI.return) && sI.call(TI)
        } finally {
          if (QI) throw QI.error
        }
      }
      return eI
    }

    function OI(II, RI, sI) {
      if (sI || 2 === arguments.length)
        for (var WI, QI = 0, TI = RI.length; QI < TI; QI++) !WI && QI in RI || (WI || (WI = Array.prototype.slice.call(RI, 0, QI)), WI[QI] = RI[QI]);
      return II.concat(WI || Array.prototype.slice.call(RI))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var lI = new Map([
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
      ["BM", "application/vnd.ms-outlook"]
    ]);

    function AI(II, RI) {
      var sI = function(II) {
        var RI = II.name;
        if (RI && -1 !== RI.lastIndexOf(".") && !II.type) {
          var sI = RI.split(".").pop().toLowerCase(),
            WI = lI.get(sI);
          WI && Object.defineProperty(II, "type", {
            value: WI,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return II
      }(II);
      if ("string" !== typeof sI.path) {
        var WI = II.webkitRelativePath;
        Object.defineProperty(sI, "path", {
          value: "string" === typeof RI ? RI : "string" === typeof WI && WI.length > 0 ? WI : II.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return sI
    }
    var cI = [".DS_Store", "Thumbs.db"];

    function zI(II) {
      return "object" === typeof II && null !== II
    }

    function JI(II) {
      return EI(II.target.files).map((function(II) {
        return AI(II)
      }))
    }

    function qI(II) {
      return eI(this, void 0, void 0, (function() {
        return gI(this, (function(RI) {
          switch (RI.label) {
            case 0:
              return [4, Promise.all(II.map((function(II) {
                return II.getFile()
              })))];
            case 1:
              return [2, RI.sent().map((function(II) {
                return AI(II)
              }))]
          }
        }))
      }))
    }

    function XI(II, RI) {
      return eI(this, void 0, void 0, (function() {
        var sI;
        return gI(this, (function(WI) {
          switch (WI.label) {
            case 0:
              return II.items ? (sI = EI(II.items).filter((function(II) {
                return "file" === II.kind
              })), "drop" !== RI ? [2, sI] : [4, Promise.all(sI.map(kI))]) : [3, 2];
            case 1:
              return [2, wI(bI(WI.sent()))];
            case 2:
              return [2, wI(EI(II.files).map((function(II) {
                return AI(II)
              })))]
          }
        }))
      }))
    }

    function wI(II) {
      return II.filter((function(II) {
        return -1 === cI.indexOf(II.name)
      }))
    }

    function EI(II) {
      if (null === II) return [];
      for (var RI = [], sI = 0; sI < II.length; sI++) {
        var WI = II[sI];
        RI.push(WI)
      }
      return RI
    }

    function kI(II) {
      if ("function" !== typeof II.webkitGetAsEntry) return xI(II);
      var RI = II.webkitGetAsEntry();
      return RI && RI.isDirectory ? HI(RI) : xI(II)
    }

    function bI(II) {
      return II.reduce((function(II, RI) {
        return OI(OI([], MI(II), !1), MI(Array.isArray(RI) ? bI(RI) : [RI]), !1)
      }), [])
    }

    function xI(II) {
      var RI = II.getAsFile();
      if (!RI) return Promise.reject("".concat(II, " is not a File"));
      var sI = AI(RI);
      return Promise.resolve(sI)
    }

    function SI(II) {
      return eI(this, void 0, void 0, (function() {
        return gI(this, (function(RI) {
          return [2, II.isDirectory ? HI(II) : pI(II)]
        }))
      }))
    }

    function HI(II) {
      var RI = II.createReader();
      return new Promise((function(II, sI) {
        var WI = [];
        ! function QI() {
          var TI = this;
          RI.readEntries((function(RI) {
            return eI(TI, void 0, void 0, (function() {
              var TI, eI, MI;
              return gI(this, (function(gI) {
                switch (gI.label) {
                  case 0:
                    if (RI.length) return [3, 5];
                    gI.label = 1;
                  case 1:
                    return gI.trys.push([1, 3, , 4]), [4, Promise.all(WI)];
                  case 2:
                    return TI = gI.sent(), II(TI), [3, 4];
                  case 3:
                    return eI = gI.sent(), sI(eI), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    MI = Promise.all(RI.map(SI)), WI.push(MI), QI(), gI.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(II) {
            sI(II)
          }))
        }()
      }))
    }

    function pI(II) {
      return eI(this, void 0, void 0, (function() {
        return gI(this, (function(RI) {
          return [2, new Promise((function(RI, sI) {
            II.file((function(sI) {
              var WI = AI(sI, II.fullPath);
              RI(WI)
            }), (function(II) {
              sI(II)
            }))
          }))]
        }))
      }))
    }
    var vI = sI(6642);

    function KI(II) {
      return function(II) {
        if (Array.isArray(II)) return LI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || ZI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rI(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function dI(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? rI(Object(sI), !0).forEach((function(RI) {
          jI(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : rI(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }

    function jI(II, RI, sI) {
      return RI in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function nI(II, RI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, RI) {
        var sI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == sI) return;
        var WI, QI, TI = [],
          eI = !0,
          gI = !1;
        try {
          for (sI = sI.call(II); !(eI = (WI = sI.next()).done) && (TI.push(WI.value), !RI || TI.length !== RI); eI = !0);
        } catch (MI) {
          gI = !0, QI = MI
        } finally {
          try {
            eI || null == sI.return || sI.return()
          } finally {
            if (gI) throw QI
          }
        }
        return TI
      }(II, RI) || ZI(II, RI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZI(II, RI) {
      if (II) {
        if ("string" === typeof II) return LI(II, RI);
        var sI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === sI && II.constructor && (sI = II.constructor.name), "Map" === sI || "Set" === sI ? Array.from(II) : "Arguments" === sI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(sI) ? LI(II, RI) : void 0
      }
    }

    function LI(II, RI) {
      (null == RI || RI > II.length) && (RI = II.length);
      for (var sI = 0, WI = new Array(RI); sI < RI; sI++) WI[sI] = II[sI];
      return WI
    }
    var CI = "file-invalid-type",
      FI = "file-too-large",
      iI = "file-too-small",
      mI = "too-many-files",
      VI = function(II) {
        II = Array.isArray(II) && 1 === II.length ? II[0] : II;
        var RI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
        return {
          code: CI,
          message: "File type must be ".concat(RI)
        }
      },
      DI = function(II) {
        return {
          code: FI,
          message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      BI = function(II) {
        return {
          code: iI,
          message: "File is smaller than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      tI = {
        code: mI,
        message: "Too many files"
      };

    function fI(II, RI) {
      var sI = "application/x-moz-file" === II.type || (0, vI.e)(II, RI);
      return [sI, sI ? null : VI(RI)]
    }

    function YI(II, RI, sI) {
      if (UI(II.size))
        if (UI(RI) && UI(sI)) {
          if (II.size > sI) return [!1, DI(sI)];
          if (II.size < RI) return [!1, BI(RI)]
        } else {
          if (UI(RI) && II.size < RI) return [!1, BI(RI)];
          if (UI(sI) && II.size > sI) return [!1, DI(sI)]
        } return [!0, null]
    }

    function UI(II) {
      return void 0 !== II && null !== II
    }

    function GI(II) {
      return "function" === typeof II.isPropagationStopped ? II.isPropagationStopped() : "undefined" !== typeof II.cancelBubble && II.cancelBubble
    }

    function uI(II) {
      return II.dataTransfer ? Array.prototype.some.call(II.dataTransfer.types, (function(II) {
        return "Files" === II || "application/x-moz-file" === II
      })) : !!II.target && !!II.target.files
    }

    function NI(II) {
      II.preventDefault()
    }

    function aI() {
      for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
      return function(II) {
        for (var sI = arguments.length, WI = new Array(sI > 1 ? sI - 1 : 0), QI = 1; QI < sI; QI++) WI[QI - 1] = arguments[QI];
        return RI.some((function(RI) {
          return !GI(II) && RI && RI.apply(void 0, [II].concat(WI)), GI(II)
        }))
      }
    }

    function oI(II) {
      return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
    }

    function PI(II) {
      return /^.*\.[\w]+$/.test(II)
    }
    var yI = ["children"],
      hI = ["open"],
      IR = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      RR = ["refKey", "onChange", "onClick"];

    function sR(II) {
      return function(II) {
        if (Array.isArray(II)) return TR(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || QR(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WR(II, RI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, RI) {
        var sI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == sI) return;
        var WI, QI, TI = [],
          eI = !0,
          gI = !1;
        try {
          for (sI = sI.call(II); !(eI = (WI = sI.next()).done) && (TI.push(WI.value), !RI || TI.length !== RI); eI = !0);
        } catch (MI) {
          gI = !0, QI = MI
        } finally {
          try {
            eI || null == sI.return || sI.return()
          } finally {
            if (gI) throw QI
          }
        }
        return TI
      }(II, RI) || QR(II, RI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QR(II, RI) {
      if (II) {
        if ("string" === typeof II) return TR(II, RI);
        var sI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === sI && II.constructor && (sI = II.constructor.name), "Map" === sI || "Set" === sI ? Array.from(II) : "Arguments" === sI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(sI) ? TR(II, RI) : void 0
      }
    }

    function TR(II, RI) {
      (null == RI || RI > II.length) && (RI = II.length);
      for (var sI = 0, WI = new Array(RI); sI < RI; sI++) WI[sI] = II[sI];
      return WI
    }

    function eR(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function gR(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? eR(Object(sI), !0).forEach((function(RI) {
          MR(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : eR(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }

    function MR(II, RI, sI) {
      return RI in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function OR(II, RI) {
      if (null == II) return {};
      var sI, WI, QI = function(II, RI) {
        if (null == II) return {};
        var sI, WI, QI = {},
          TI = Object.keys(II);
        for (WI = 0; WI < TI.length; WI++) sI = TI[WI], RI.indexOf(sI) >= 0 || (QI[sI] = II[sI]);
        return QI
      }(II, RI);
      if (Object.getOwnPropertySymbols) {
        var TI = Object.getOwnPropertySymbols(II);
        for (WI = 0; WI < TI.length; WI++) sI = TI[WI], RI.indexOf(sI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, sI) && (QI[sI] = II[sI])
      }
      return QI
    }
    var lR = (0, WI.forwardRef)((function(II, RI) {
      var sI = II.children,
        QI = zR(OR(II, yI)),
        TI = QI.open,
        eI = OR(QI, hI);
      return (0, WI.useImperativeHandle)(RI, (function() {
        return {
          open: TI
        }
      }), [TI]), WI.createElement(WI.Fragment, null, sI(gR(gR({}, eI), {}, {
        open: TI
      })))
    }));
    lR.displayName = "Dropzone";
    var AR = {
      disabled: !1,
      getFilesFromEvent: function(II) {
        return eI(this, void 0, void 0, (function() {
          return gI(this, (function(RI) {
            return zI(II) && zI(II.dataTransfer) ? [2, XI(II.dataTransfer, II.type)] : function(II) {
              return zI(II) && zI(II.target)
            }(II) ? [2, JI(II)] : Array.isArray(II) && II.every((function(II) {
              return "getFile" in II && "function" === typeof II.getFile
            })) ? [2, qI(II)] : [2, []]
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
    lR.defaultProps = AR, lR.propTypes = {
      children: TI().func,
      accept: TI().objectOf(TI().arrayOf(TI().string)),
      multiple: TI().bool,
      preventDropOnDocument: TI().bool,
      noClick: TI().bool,
      noKeyboard: TI().bool,
      noDrag: TI().bool,
      noDragEventsBubbling: TI().bool,
      minSize: TI().number,
      maxSize: TI().number,
      maxFiles: TI().number,
      disabled: TI().bool,
      getFilesFromEvent: TI().func,
      onFileDialogCancel: TI().func,
      onFileDialogOpen: TI().func,
      useFsAccessApi: TI().bool,
      autoFocus: TI().bool,
      onDragEnter: TI().func,
      onDragLeave: TI().func,
      onDragOver: TI().func,
      onDrop: TI().func,
      onDropAccepted: TI().func,
      onDropRejected: TI().func,
      onError: TI().func,
      validator: TI().func
    };
    var cR = {
      pB: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function zR() {
      var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        RI = gR(gR({}, AR), II),
        sI = RI.accept,
        QI = RI.disabled,
        TI = RI.getFilesFromEvent,
        eI = RI.maxSize,
        gI = RI.minSize,
        MI = RI.multiple,
        OI = RI.maxFiles,
        lI = RI.onDragEnter,
        AI = RI.onDragLeave,
        cI = RI.onDragOver,
        zI = RI.onDrop,
        JI = RI.onDropAccepted,
        qI = RI.onDropRejected,
        XI = RI.onFileDialogCancel,
        wI = RI.onFileDialogOpen,
        EI = RI.useFsAccessApi,
        kI = RI.autoFocus,
        bI = RI.preventDropOnDocument,
        xI = RI.noClick,
        SI = RI.noKeyboard,
        HI = RI.noDrag,
        pI = RI.noDragEventsBubbling,
        vI = RI.onError,
        rI = RI.validator,
        ZI = (0, WI.useMemo)((function() {
          return function(II) {
            if (UI(II)) return Object.entries(II).reduce((function(II, RI) {
              var sI = nI(RI, 2),
                WI = sI[0],
                QI = sI[1];
              return [].concat(KI(II), [WI], KI(QI))
            }), []).filter((function(II) {
              return oI(II) || PI(II)
            })).join(",")
          }(sI)
        }), [sI]),
        LI = (0, WI.useMemo)((function() {
          return function(II) {
            return UI(II) ? [{
              description: "Files",
              accept: Object.entries(II).filter((function(II) {
                var RI = nI(II, 2),
                  sI = RI[0],
                  WI = RI[1],
                  QI = !0;
                return oI(sI) || (console.warn('Skipped "'.concat(sI, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), QI = !1), Array.isArray(WI) && WI.every(PI) || (console.warn('Skipped "'.concat(sI, '" because an invalid file extension was provided.')), QI = !1), QI
              })).reduce((function(II, RI) {
                var sI = nI(RI, 2),
                  WI = sI[0],
                  QI = sI[1];
                return dI(dI({}, II), {}, jI({}, WI, QI))
              }), {})
            }] : II
          }(sI)
        }), [sI]),
        CI = (0, WI.useMemo)((function() {
          return "function" === typeof wI ? wI : qR
        }), [wI]),
        FI = (0, WI.useMemo)((function() {
          return "function" === typeof XI ? XI : qR
        }), [XI]),
        iI = (0, WI.useRef)(null),
        mI = (0, WI.useRef)(null),
        VI = WR((0, WI.useReducer)(JR, cR), 2),
        DI = VI[0],
        BI = VI[1],
        yI = DI.pB,
        hI = DI.isFileDialogActive,
        QR = (0, WI.useRef)("undefined" !== typeof window && window.isSecureContext && EI && "showOpenFilePicker" in window),
        TR = function() {
          !QR.current && hI && setTimeout((function() {
            mI.current && (mI.current.files.length || (BI({
              type: "closeDialog"
            }), FI()))
          }), 300)
        };
      (0, WI.useEffect)((function() {
        return window.addEventListener("focus", TR, !1),
          function() {
            window.removeEventListener("focus", TR, !1)
          }
      }), [mI, hI, FI, QR]);
      var eR = (0, WI.useRef)([]),
        lR = function(II) {
          iI.current && iI.current.contains(II.target) || (II.preventDefault(), eR.current = [])
        };
      (0, WI.useEffect)((function() {
        return bI && (document.addEventListener("dragover", NI, !1), document.addEventListener("drop", lR, !1)),
          function() {
            bI && (document.removeEventListener("dragover", NI), document.removeEventListener("drop", lR))
          }
      }), [iI, bI]), (0, WI.useEffect)((function() {
        return !QI && kI && iI.current && iI.current.focus(),
          function() {}
      }), [iI, kI, QI]);
      var zR = (0, WI.useCallback)((function(II) {
          vI ? vI(II) : console.error(II)
        }), [vI]),
        XR = (0, WI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), jR(II), eR.current = [].concat(sR(eR.current), [II.target]), uI(II) && Promise.resolve(TI(II)).then((function(RI) {
            if (!GI(II) || pI) {
              var sI = RI.length,
                WI = sI > 0 && function(II) {
                  var RI = II.files,
                    sI = II.accept,
                    WI = II.minSize,
                    QI = II.maxSize,
                    TI = II.multiple,
                    eI = II.maxFiles,
                    gI = II.validator;
                  return !(!TI && RI.length > 1 || TI && eI >= 1 && RI.length > eI) && RI.every((function(II) {
                    var RI = nI(fI(II, sI), 1)[0],
                      TI = nI(YI(II, WI, QI), 1)[0],
                      eI = gI ? gI(II) : null;
                    return RI && TI && !eI
                  }))
                }({
                  files: RI,
                  accept: ZI,
                  minSize: gI,
                  maxSize: eI,
                  multiple: MI,
                  maxFiles: OI,
                  validator: rI
                });
              BI({
                isDragAccept: WI,
                isDragReject: sI > 0 && !WI,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), lI && lI(II)
            }
          })).catch((function(II) {
            return zR(II)
          }))
        }), [TI, lI, zR, pI, ZI, gI, eI, MI, OI, rI]),
        wR = (0, WI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), jR(II);
          var RI = uI(II);
          if (RI && II.dataTransfer) try {
            II.dataTransfer.dropEffect = "copy"
          } catch (sI) {}
          return RI && cI && cI(II), !1
        }), [cI, pI]),
        ER = (0, WI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), jR(II);
          var RI = eR.current.filter((function(II) {
              return iI.current && iI.current.contains(II)
            })),
            sI = RI.indexOf(II.target); - 1 !== sI && RI.splice(sI, 1), eR.current = RI, RI.length > 0 || (BI({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), uI(II) && AI && AI(II))
        }), [iI, AI, pI]),
        kR = (0, WI.useCallback)((function(II, RI) {
          var sI = [],
            WI = [];
          II.forEach((function(II) {
            var RI = WR(fI(II, ZI), 2),
              QI = RI[0],
              TI = RI[1],
              MI = WR(YI(II, gI, eI), 2),
              OI = MI[0],
              lI = MI[1],
              AI = rI ? rI(II) : null;
            if (QI && OI && !AI) sI.push(II);
            else {
              var cI = [TI, lI];
              AI && (cI = cI.concat(AI)), WI.push({
                file: II,
                errors: cI.filter((function(II) {
                  return II
                }))
              })
            }
          })), (!MI && sI.length > 1 || MI && OI >= 1 && sI.length > OI) && (sI.forEach((function(II) {
            WI.push({
              file: II,
              errors: [tI]
            })
          })), sI.splice(0)), BI({
            acceptedFiles: sI,
            fileRejections: WI,
            type: "setFiles"
          }), zI && zI(sI, WI, RI), WI.length > 0 && qI && qI(WI, RI), sI.length > 0 && JI && JI(sI, RI)
        }), [BI, MI, ZI, gI, eI, OI, zI, JI, qI, rI]),
        bR = (0, WI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), jR(II), eR.current = [], uI(II) && Promise.resolve(TI(II)).then((function(RI) {
            GI(II) && !pI || kR(RI, II)
          })).catch((function(II) {
            return zR(II)
          })), BI({
            type: "reset"
          })
        }), [TI, kR, zR, pI]),
        xR = (0, WI.useCallback)((function() {
          if (QR.current) {
            BI({
              type: "openDialog"
            }), CI();
            var II = {
              multiple: MI,
              types: LI
            };
            window.showOpenFilePicker(II).then((function(II) {
              return TI(II)
            })).then((function(II) {
              kR(II, null), BI({
                type: "closeDialog"
              })
            })).catch((function(II) {
              var RI;
              (RI = II) instanceof DOMException && ("AbortError" === RI.name || RI.code === RI.ABORT_ERR) ? (FI(II), BI({
                type: "closeDialog"
              })) : ! function(II) {
                return II instanceof DOMException && ("SecurityError" === II.name || II.code === II.SECURITY_ERR)
              }(II) ? zR(II) : (QR.current = !1, mI.current ? (mI.current.value = null, mI.current.click()) : zR(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else mI.current && (BI({
            type: "openDialog"
          }), CI(), mI.current.value = null, mI.current.click())
        }), [BI, CI, FI, EI, kR, zR, LI, MI]),
        SR = (0, WI.useCallback)((function(II) {
          iI.current && iI.current.isEqualNode(II.target) && (" " !== II.key && "Enter" !== II.key && 32 !== II.keyCode && 13 !== II.keyCode || (II.preventDefault(), xR()))
        }), [iI, xR]),
        HR = (0, WI.useCallback)((function() {
          BI({
            type: "focus"
          })
        }), []),
        pR = (0, WI.useCallback)((function() {
          BI({
            type: "blur"
          })
        }), []),
        vR = (0, WI.useCallback)((function() {
          xI || (! function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(II) {
              return -1 !== II.indexOf("MSIE") || -1 !== II.indexOf("Trident/")
            }(II) || function(II) {
              return -1 !== II.indexOf("Edge/")
            }(II)
          }() ? xR() : setTimeout(xR, 0))
        }), [xI, xR]),
        KR = function(II) {
          return QI ? null : II
        },
        rR = function(II) {
          return SI ? null : KR(II)
        },
        dR = function(II) {
          return HI ? null : KR(II)
        },
        jR = function(II) {
          pI && II.stopPropagation()
        },
        nR = (0, WI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              RI = II.refKey,
              sI = void 0 === RI ? "ref" : RI,
              WI = II.role,
              TI = II.onKeyDown,
              eI = II.onFocus,
              gI = II.onBlur,
              MI = II.onClick,
              OI = II.onDragEnter,
              lI = II.onDragOver,
              AI = II.onDragLeave,
              cI = II.onDrop,
              zI = OR(II, IR);
            return gR(gR(MR({
              onKeyDown: rR(aI(TI, SR)),
              onFocus: rR(aI(eI, HR)),
              onBlur: rR(aI(gI, pR)),
              onClick: KR(aI(MI, vR)),
              onDragEnter: dR(aI(OI, XR)),
              onDragOver: dR(aI(lI, wR)),
              onDragLeave: dR(aI(AI, ER)),
              onDrop: dR(aI(cI, bR)),
              role: "string" === typeof WI && "" !== WI ? WI : "presentation"
            }, sI, iI), QI || SI ? {} : {
              tabIndex: 0
            }), zI)
          }
        }), [iI, SR, HR, pR, vR, XR, wR, ER, bR, SI, HI, QI]),
        ZR = (0, WI.useCallback)((function(II) {
          II.stopPropagation()
        }), []),
        LR = (0, WI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              RI = II.refKey,
              sI = void 0 === RI ? "ref" : RI,
              WI = II.onChange,
              QI = II.onClick,
              TI = OR(II, RR);
            return gR(gR({}, MR({
              accept: ZI,
              multiple: MI,
              type: "file",
              style: {
                display: "none"
              },
              onChange: KR(aI(WI, bR)),
              onClick: KR(aI(QI, ZR)),
              tabIndex: -1
            }, sI, mI)), TI)
          }
        }), [mI, sI, MI, bR, QI]);
      return gR(gR({}, DI), {}, {
        pB: yI && !QI,
        getRootProps: nR,
        getInputProps: LR,
        rootRef: iI,
        inputRef: mI,
        open: KR(xR)
      })
    }

    function JR(II, RI) {
      switch (RI.type) {
        case "focus":
          return gR(gR({}, II), {}, {
            pB: !0
          });
        case "blur":
          return gR(gR({}, II), {}, {
            pB: !1
          });
        case "openDialog":
          return gR(gR({}, cR), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return gR(gR({}, II), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return gR(gR({}, II), {}, {
            isDragActive: RI.isDragActive,
            isDragAccept: RI.isDragAccept,
            isDragReject: RI.isDragReject
          });
        case "setFiles":
          return gR(gR({}, II), {}, {
            acceptedFiles: RI.acceptedFiles,
            fileRejections: RI.fileRejections
          });
        case "reset":
          return gR({}, cR);
        default:
          return II
      }
    }

    function qR() {}
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);