export const id = 130;
export const ids = [130];
export const modules = {
  6695: (FF, cF) => {
    cF.c = function(FF, cF) {
      if (FF && cF) {
        var IF = Array.isArray(cF) ? cF : cF.split(","),
          KF = FF.name || "",
          sF = (FF.type || "").toLowerCase(),
          AF = sF.replace(/\/.*$/, "");
        return IF.some((function(FF) {
          var cF = FF.trim().toLowerCase();
          return "." === cF.charAt(0) ? KF.toLowerCase().endsWith(cF) : cF.endsWith("/*") ? AF === cF.replace(/\/.*$/, "") : sF === cF
        }))
      }
      return !0
    }
  },
  6672: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => Qc
    });
    var KF = IF(83),
      sF = IF(6678),
      AF = IF.n(sF);

    function uF(FF, cF, IF, KF) {
      return new(IF || (IF = Promise))((function(sF, AF) {
        function uF(FF) {
          try {
            bF(KF.next(FF))
          } catch (cF) {
            AF(cF)
          }
        }

        function iF(FF) {
          try {
            bF(KF.throw(FF))
          } catch (cF) {
            AF(cF)
          }
        }

        function bF(FF) {
          var cF;
          FF.done ? sF(FF.value) : (cF = FF.value, cF instanceof IF ? cF : new IF((function(FF) {
            FF(cF)
          }))).then(uF, iF)
        }
        bF((KF = KF.apply(FF, cF || [])).next())
      }))
    }

    function iF(FF, cF) {
      var IF, KF, sF, AF, uF = {
        label: 0,
        sent: function() {
          if (1 & sF[0]) throw sF[1];
          return sF[1]
        },
        trys: [],
        ops: []
      };
      return AF = {
        next: iF(0),
        throw: iF(1),
        return: iF(2)
      }, "function" === typeof Symbol && (AF[Symbol.iterator] = function() {
        return this
      }), AF;

      function iF(iF) {
        return function(bF) {
          return function(iF) {
            if (IF) throw new TypeError("Generator is already executing.");
            for (; AF && (AF = 0, iF[0] && (uF = 0)), uF;) try {
              if (IF = 1, KF && (sF = 2 & iF[0] ? KF.return : iF[0] ? KF.throw || ((sF = KF.return) && sF.call(KF), 0) : KF.next) && !(sF = sF.call(KF, iF[1])).done) return sF;
              switch (KF = 0, sF && (iF = [2 & iF[0], sF.value]), iF[0]) {
                case 0:
                case 1:
                  sF = iF;
                  break;
                case 4:
                  return uF.label++, {
                    value: iF[1],
                    done: !1
                  };
                case 5:
                  uF.label++, KF = iF[1], iF = [0];
                  continue;
                case 7:
                  iF = uF.ops.pop(), uF.trys.pop();
                  continue;
                default:
                  if (!(sF = (sF = uF.trys).length > 0 && sF[sF.length - 1]) && (6 === iF[0] || 2 === iF[0])) {
                    uF = 0;
                    continue
                  }
                  if (3 === iF[0] && (!sF || iF[1] > sF[0] && iF[1] < sF[3])) {
                    uF.label = iF[1];
                    break
                  }
                  if (6 === iF[0] && uF.label < sF[1]) {
                    uF.label = sF[1], sF = iF;
                    break
                  }
                  if (sF && uF.label < sF[2]) {
                    uF.label = sF[2], uF.ops.push(iF);
                    break
                  }
                  sF[2] && uF.ops.pop(), uF.trys.pop();
                  continue
              }
              iF = cF.call(FF, uF)
            } catch (bF) {
              iF = [6, bF], KF = 0
            } finally {
              IF = sF = 0
            }
            if (5 & iF[0]) throw iF[1];
            return {
              value: iF[0] ? iF[1] : void 0,
              done: !0
            }
          }([iF, bF])
        }
      }
    }
    Object.create;

    function bF(FF, cF) {
      var IF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!IF) return FF;
      var KF, sF, AF = IF.call(FF),
        uF = [];
      try {
        for (;
          (void 0 === cF || cF-- > 0) && !(KF = AF.next()).done;) uF.push(KF.value)
      } catch (iF) {
        sF = {
          error: iF
        }
      } finally {
        try {
          KF && !KF.done && (IF = AF.return) && IF.call(AF)
        } finally {
          if (sF) throw sF.error
        }
      }
      return uF
    }

    function oF(FF, cF, IF) {
      if (IF || 2 === arguments.length)
        for (var KF, sF = 0, AF = cF.length; sF < AF; sF++) !KF && sF in cF || (KF || (KF = Array.prototype.slice.call(cF, 0, sF)), KF[sF] = cF[sF]);
      return FF.concat(KF || Array.prototype.slice.call(cF))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var rF = new Map([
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
      ["FG", "application/vnd.ms-outlook"]
    ]);

    function GF(FF, cF) {
      var IF = function(FF) {
        var cF = FF.name;
        if (cF && -1 !== cF.lastIndexOf(".") && !FF.type) {
          var IF = cF.split(".").pop().toLowerCase(),
            KF = rF.get(IF);
          KF && Object.defineProperty(FF, "type", {
            value: KF,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return FF
      }(FF);
      if ("string" !== typeof IF.path) {
        var KF = FF.webkitRelativePath;
        Object.defineProperty(IF, "path", {
          value: "string" === typeof cF ? cF : "string" === typeof KF && KF.length > 0 ? KF : FF.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return IF
    }
    var kF = [".DS_Store", "Thumbs.db"];

    function QF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function YF(FF) {
      return SF(FF.target.files).map((function(FF) {
        return GF(FF)
      }))
    }

    function zF(FF) {
      return uF(this, void 0, void 0, (function() {
        return iF(this, (function(cF) {
          switch (cF.label) {
            case 0:
              return [4, Promise.all(FF.map((function(FF) {
                return FF.getFile()
              })))];
            case 1:
              return [2, cF.sent().map((function(FF) {
                return GF(FF)
              }))]
          }
        }))
      }))
    }

    function BF(FF, cF) {
      return uF(this, void 0, void 0, (function() {
        var IF;
        return iF(this, (function(KF) {
          switch (KF.label) {
            case 0:
              return FF.items ? (IF = SF(FF.items).filter((function(FF) {
                return "file" === FF.kind
              })), "drop" !== cF ? [2, IF] : [4, Promise.all(IF.map(VF))]) : [3, 2];
            case 1:
              return [2, JF(tF(KF.sent()))];
            case 2:
              return [2, JF(SF(FF.files).map((function(FF) {
                return GF(FF)
              })))]
          }
        }))
      }))
    }

    function JF(FF) {
      return FF.filter((function(FF) {
        return -1 === kF.indexOf(FF.name)
      }))
    }

    function SF(FF) {
      if (null === FF) return [];
      for (var cF = [], IF = 0; IF < FF.length; IF++) {
        var KF = FF[IF];
        cF.push(KF)
      }
      return cF
    }

    function VF(FF) {
      if ("function" !== typeof FF.webkitGetAsEntry) return RF(FF);
      var cF = FF.webkitGetAsEntry();
      return cF && cF.isDirectory ? fF(cF) : RF(FF)
    }

    function tF(FF) {
      return FF.reduce((function(FF, cF) {
        return oF(oF([], bF(FF), !1), bF(Array.isArray(cF) ? tF(cF) : [cF]), !1)
      }), [])
    }

    function RF(FF) {
      var cF = FF.getAsFile();
      if (!cF) return Promise.reject("".concat(FF, " is not a File"));
      var IF = GF(cF);
      return Promise.resolve(IF)
    }

    function pF(FF) {
      return uF(this, void 0, void 0, (function() {
        return iF(this, (function(cF) {
          return [2, FF.isDirectory ? fF(FF) : MF(FF)]
        }))
      }))
    }

    function fF(FF) {
      var cF = FF.createReader();
      return new Promise((function(FF, IF) {
        var KF = [];
        ! function sF() {
          var AF = this;
          cF.readEntries((function(cF) {
            return uF(AF, void 0, void 0, (function() {
              var AF, uF, bF;
              return iF(this, (function(iF) {
                switch (iF.label) {
                  case 0:
                    if (cF.length) return [3, 5];
                    iF.label = 1;
                  case 1:
                    return iF.trys.push([1, 3, , 4]), [4, Promise.all(KF)];
                  case 2:
                    return AF = iF.sent(), FF(AF), [3, 4];
                  case 3:
                    return uF = iF.sent(), IF(uF), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    bF = Promise.all(cF.map(pF)), KF.push(bF), sF(), iF.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(FF) {
            IF(FF)
          }))
        }()
      }))
    }

    function MF(FF) {
      return uF(this, void 0, void 0, (function() {
        return iF(this, (function(cF) {
          return [2, new Promise((function(cF, IF) {
            FF.file((function(IF) {
              var KF = GF(IF, FF.fullPath);
              cF(KF)
            }), (function(FF) {
              IF(FF)
            }))
          }))]
        }))
      }))
    }
    var eF = IF(6695);

    function DF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return PF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || qF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function CF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? LF(Object(IF), !0).forEach((function(cF) {
          xF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : LF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function xF(FF, cF, IF) {
      return cF in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function aF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == IF) return;
        var KF, sF, AF = [],
          uF = !0,
          iF = !1;
        try {
          for (IF = IF.call(FF); !(uF = (KF = IF.next()).done) && (AF.push(KF.value), !cF || AF.length !== cF); uF = !0);
        } catch (bF) {
          iF = !0, sF = bF
        } finally {
          try {
            uF || null == IF.return || IF.return()
          } finally {
            if (iF) throw sF
          }
        }
        return AF
      }(FF, cF) || qF(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qF(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return PF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? PF(FF, cF) : void 0
      }
    }

    function PF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var TF = "file-invalid-type",
      dF = "file-too-large",
      XF = "file-too-small",
      yF = "too-many-files",
      lF = function(FF) {
        FF = Array.isArray(FF) && 1 === FF.length ? FF[0] : FF;
        var cF = Array.isArray(FF) ? "one of ".concat(FF.join(", ")) : FF;
        return {
          code: TF,
          message: "File type must be ".concat(cF)
        }
      },
      HF = function(FF) {
        return {
          code: dF,
          message: "File is larger than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      OF = function(FF) {
        return {
          code: XF,
          message: "File is smaller than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      UF = {
        code: yF,
        message: "Too many files"
      };

    function hF(FF, cF) {
      var IF = "application/x-moz-file" === FF.type || (0, eF.c)(FF, cF);
      return [IF, IF ? null : lF(cF)]
    }

    function mF(FF, cF, IF) {
      if (nF(FF.size))
        if (nF(cF) && nF(IF)) {
          if (FF.size > IF) return [!1, HF(IF)];
          if (FF.size < cF) return [!1, OF(cF)]
        } else {
          if (nF(cF) && FF.size < cF) return [!1, OF(cF)];
          if (nF(IF) && FF.size > IF) return [!1, HF(IF)]
        } return [!0, null]
    }

    function nF(FF) {
      return void 0 !== FF && null !== FF
    }

    function ZF(FF) {
      return "function" === typeof FF.isPropagationStopped ? FF.isPropagationStopped() : "undefined" !== typeof FF.cancelBubble && FF.cancelBubble
    }

    function jF(FF) {
      return FF.dataTransfer ? Array.prototype.some.call(FF.dataTransfer.types, (function(FF) {
        return "Files" === FF || "application/x-moz-file" === FF
      })) : !!FF.target && !!FF.target.files
    }

    function NF(FF) {
      FF.preventDefault()
    }

    function wF() {
      for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
      return function(FF) {
        for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
        return cF.some((function(cF) {
          return !ZF(FF) && cF && cF.apply(void 0, [FF].concat(KF)), ZF(FF)
        }))
      }
    }

    function EF(FF) {
      return "audio/*" === FF || "video/*" === FF || "image/*" === FF || "text/*" === FF || /\w+\/[-+.\w]+/g.test(FF)
    }

    function gF(FF) {
      return /^.*\.[\w]+$/.test(FF)
    }
    var WF = ["children"],
      vF = ["open"],
      Fc = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      cc = ["refKey", "onChange", "onClick"];

    function Ic(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Ac(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || sc(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kc(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == IF) return;
        var KF, sF, AF = [],
          uF = !0,
          iF = !1;
        try {
          for (IF = IF.call(FF); !(uF = (KF = IF.next()).done) && (AF.push(KF.value), !cF || AF.length !== cF); uF = !0);
        } catch (bF) {
          iF = !0, sF = bF
        } finally {
          try {
            uF || null == IF.return || IF.return()
          } finally {
            if (iF) throw sF
          }
        }
        return AF
      }(FF, cF) || sc(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sc(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return Ac(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? Ac(FF, cF) : void 0
      }
    }

    function Ac(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function uc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function ic(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? uc(Object(IF), !0).forEach((function(cF) {
          bc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : uc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function bc(FF, cF, IF) {
      return cF in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function oc(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF, KF, sF = {},
          AF = Object.keys(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || (sF[IF] = FF[IF]);
        return sF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var rc = (0, KF.forwardRef)((function(FF, cF) {
      var IF = FF.children,
        sF = Qc(oc(FF, WF)),
        AF = sF.open,
        uF = oc(sF, vF);
      return (0, KF.useImperativeHandle)(cF, (function() {
        return {
          open: AF
        }
      }), [AF]), KF.createElement(KF.Fragment, null, IF(ic(ic({}, uF), {}, {
        open: AF
      })))
    }));
    rc.displayName = "Dropzone";
    var Gc = {
      disabled: !1,
      getFilesFromEvent: function(FF) {
        return uF(this, void 0, void 0, (function() {
          return iF(this, (function(cF) {
            return QF(FF) && QF(FF.dataTransfer) ? [2, BF(FF.dataTransfer, FF.type)] : function(FF) {
              return QF(FF) && QF(FF.target)
            }(FF) ? [2, YF(FF)] : Array.isArray(FF) && FF.every((function(FF) {
              return "getFile" in FF && "function" === typeof FF.getFile
            })) ? [2, zF(FF)] : [2, []]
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
    rc.defaultProps = Gc, rc.propTypes = {
      children: AF().func,
      accept: AF().objectOf(AF().arrayOf(AF().string)),
      multiple: AF().bool,
      preventDropOnDocument: AF().bool,
      noClick: AF().bool,
      noKeyboard: AF().bool,
      noDrag: AF().bool,
      noDragEventsBubbling: AF().bool,
      minSize: AF().number,
      maxSize: AF().number,
      maxFiles: AF().number,
      disabled: AF().bool,
      getFilesFromEvent: AF().func,
      onFileDialogCancel: AF().func,
      onFileDialogOpen: AF().func,
      useFsAccessApi: AF().bool,
      autoFocus: AF().bool,
      onDragEnter: AF().func,
      onDragLeave: AF().func,
      onDragOver: AF().func,
      onDrop: AF().func,
      onDropAccepted: AF().func,
      onDropRejected: AF().func,
      onError: AF().func,
      validator: AF().func
    };
    var kc = {
      Qm: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Qc() {
      var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        cF = ic(ic({}, Gc), FF),
        IF = cF.accept,
        sF = cF.disabled,
        AF = cF.getFilesFromEvent,
        uF = cF.maxSize,
        iF = cF.minSize,
        bF = cF.multiple,
        oF = cF.maxFiles,
        rF = cF.onDragEnter,
        GF = cF.onDragLeave,
        kF = cF.onDragOver,
        QF = cF.onDrop,
        YF = cF.onDropAccepted,
        zF = cF.onDropRejected,
        BF = cF.onFileDialogCancel,
        JF = cF.onFileDialogOpen,
        SF = cF.useFsAccessApi,
        VF = cF.autoFocus,
        tF = cF.preventDropOnDocument,
        RF = cF.noClick,
        pF = cF.noKeyboard,
        fF = cF.noDrag,
        MF = cF.noDragEventsBubbling,
        eF = cF.onError,
        LF = cF.validator,
        qF = (0, KF.useMemo)((function() {
          return function(FF) {
            if (nF(FF)) return Object.entries(FF).reduce((function(FF, cF) {
              var IF = aF(cF, 2),
                KF = IF[0],
                sF = IF[1];
              return [].concat(DF(FF), [KF], DF(sF))
            }), []).filter((function(FF) {
              return EF(FF) || gF(FF)
            })).join(",")
          }(IF)
        }), [IF]),
        PF = (0, KF.useMemo)((function() {
          return function(FF) {
            return nF(FF) ? [{
              description: "Files",
              accept: Object.entries(FF).filter((function(FF) {
                var cF = aF(FF, 2),
                  IF = cF[0],
                  KF = cF[1],
                  sF = !0;
                return EF(IF) || (console.warn('Skipped "'.concat(IF, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), sF = !1), Array.isArray(KF) && KF.every(gF) || (console.warn('Skipped "'.concat(IF, '" because an invalid file extension was provided.')), sF = !1), sF
              })).reduce((function(FF, cF) {
                var IF = aF(cF, 2),
                  KF = IF[0],
                  sF = IF[1];
                return CF(CF({}, FF), {}, xF({}, KF, sF))
              }), {})
            }] : FF
          }(IF)
        }), [IF]),
        TF = (0, KF.useMemo)((function() {
          return "function" === typeof JF ? JF : zc
        }), [JF]),
        dF = (0, KF.useMemo)((function() {
          return "function" === typeof BF ? BF : zc
        }), [BF]),
        XF = (0, KF.useRef)(null),
        yF = (0, KF.useRef)(null),
        lF = Kc((0, KF.useReducer)(Yc, kc), 2),
        HF = lF[0],
        OF = lF[1],
        WF = HF.Qm,
        vF = HF.isFileDialogActive,
        sc = (0, KF.useRef)("undefined" !== typeof window && window.isSecureContext && SF && "showOpenFilePicker" in window),
        Ac = function() {
          !sc.current && vF && setTimeout((function() {
            yF.current && (yF.current.files.length || (OF({
              type: "closeDialog"
            }), dF()))
          }), 300)
        };
      (0, KF.useEffect)((function() {
        return window.addEventListener("focus", Ac, !1),
          function() {
            window.removeEventListener("focus", Ac, !1)
          }
      }), [yF, vF, dF, sc]);
      var uc = (0, KF.useRef)([]),
        rc = function(FF) {
          XF.current && XF.current.contains(FF.target) || (FF.preventDefault(), uc.current = [])
        };
      (0, KF.useEffect)((function() {
        return tF && (document.addEventListener("dragover", NF, !1), document.addEventListener("drop", rc, !1)),
          function() {
            tF && (document.removeEventListener("dragover", NF), document.removeEventListener("drop", rc))
          }
      }), [XF, tF]), (0, KF.useEffect)((function() {
        return !sF && VF && XF.current && XF.current.focus(),
          function() {}
      }), [XF, VF, sF]);
      var Qc = (0, KF.useCallback)((function(FF) {
          eF ? eF(FF) : console.error(FF)
        }), [eF]),
        Bc = (0, KF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), xc(FF), uc.current = [].concat(Ic(uc.current), [FF.target]), jF(FF) && Promise.resolve(AF(FF)).then((function(cF) {
            if (!ZF(FF) || MF) {
              var IF = cF.length,
                KF = IF > 0 && function(FF) {
                  var cF = FF.files,
                    IF = FF.accept,
                    KF = FF.minSize,
                    sF = FF.maxSize,
                    AF = FF.multiple,
                    uF = FF.maxFiles,
                    iF = FF.validator;
                  return !(!AF && cF.length > 1 || AF && uF >= 1 && cF.length > uF) && cF.every((function(FF) {
                    var cF = aF(hF(FF, IF), 1)[0],
                      AF = aF(mF(FF, KF, sF), 1)[0],
                      uF = iF ? iF(FF) : null;
                    return cF && AF && !uF
                  }))
                }({
                  files: cF,
                  accept: qF,
                  minSize: iF,
                  maxSize: uF,
                  multiple: bF,
                  maxFiles: oF,
                  validator: LF
                });
              OF({
                isDragAccept: KF,
                isDragReject: IF > 0 && !KF,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), rF && rF(FF)
            }
          })).catch((function(FF) {
            return Qc(FF)
          }))
        }), [AF, rF, Qc, MF, qF, iF, uF, bF, oF, LF]),
        Jc = (0, KF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), xc(FF);
          var cF = jF(FF);
          if (cF && FF.dataTransfer) try {
            FF.dataTransfer.dropEffect = "copy"
          } catch (IF) {}
          return cF && kF && kF(FF), !1
        }), [kF, MF]),
        Sc = (0, KF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), xc(FF);
          var cF = uc.current.filter((function(FF) {
              return XF.current && XF.current.contains(FF)
            })),
            IF = cF.indexOf(FF.target); - 1 !== IF && cF.splice(IF, 1), uc.current = cF, cF.length > 0 || (OF({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), jF(FF) && GF && GF(FF))
        }), [XF, GF, MF]),
        Vc = (0, KF.useCallback)((function(FF, cF) {
          var IF = [],
            KF = [];
          FF.forEach((function(FF) {
            var cF = Kc(hF(FF, qF), 2),
              sF = cF[0],
              AF = cF[1],
              bF = Kc(mF(FF, iF, uF), 2),
              oF = bF[0],
              rF = bF[1],
              GF = LF ? LF(FF) : null;
            if (sF && oF && !GF) IF.push(FF);
            else {
              var kF = [AF, rF];
              GF && (kF = kF.concat(GF)), KF.push({
                file: FF,
                errors: kF.filter((function(FF) {
                  return FF
                }))
              })
            }
          })), (!bF && IF.length > 1 || bF && oF >= 1 && IF.length > oF) && (IF.forEach((function(FF) {
            KF.push({
              file: FF,
              errors: [UF]
            })
          })), IF.splice(0)), OF({
            acceptedFiles: IF,
            fileRejections: KF,
            type: "setFiles"
          }), QF && QF(IF, KF, cF), KF.length > 0 && zF && zF(KF, cF), IF.length > 0 && YF && YF(IF, cF)
        }), [OF, bF, qF, iF, uF, oF, QF, YF, zF, LF]),
        tc = (0, KF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), xc(FF), uc.current = [], jF(FF) && Promise.resolve(AF(FF)).then((function(cF) {
            ZF(FF) && !MF || Vc(cF, FF)
          })).catch((function(FF) {
            return Qc(FF)
          })), OF({
            type: "reset"
          })
        }), [AF, Vc, Qc, MF]),
        Rc = (0, KF.useCallback)((function() {
          if (sc.current) {
            OF({
              type: "openDialog"
            }), TF();
            var FF = {
              multiple: bF,
              types: PF
            };
            window.showOpenFilePicker(FF).then((function(FF) {
              return AF(FF)
            })).then((function(FF) {
              Vc(FF, null), OF({
                type: "closeDialog"
              })
            })).catch((function(FF) {
              var cF;
              (cF = FF) instanceof DOMException && ("AbortError" === cF.name || cF.code === cF.ABORT_ERR) ? (dF(FF), OF({
                type: "closeDialog"
              })) : ! function(FF) {
                return FF instanceof DOMException && ("SecurityError" === FF.name || FF.code === FF.SECURITY_ERR)
              }(FF) ? Qc(FF) : (sc.current = !1, yF.current ? (yF.current.value = null, yF.current.click()) : Qc(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else yF.current && (OF({
            type: "openDialog"
          }), TF(), yF.current.value = null, yF.current.click())
        }), [OF, TF, dF, SF, Vc, Qc, PF, bF]),
        pc = (0, KF.useCallback)((function(FF) {
          XF.current && XF.current.isEqualNode(FF.target) && (" " !== FF.key && "Enter" !== FF.key && 32 !== FF.keyCode && 13 !== FF.keyCode || (FF.preventDefault(), Rc()))
        }), [XF, Rc]),
        fc = (0, KF.useCallback)((function() {
          OF({
            type: "focus"
          })
        }), []),
        Mc = (0, KF.useCallback)((function() {
          OF({
            type: "blur"
          })
        }), []),
        ec = (0, KF.useCallback)((function() {
          RF || (! function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(FF) {
              return -1 !== FF.indexOf("MSIE") || -1 !== FF.indexOf("Trident/")
            }(FF) || function(FF) {
              return -1 !== FF.indexOf("Edge/")
            }(FF)
          }() ? Rc() : setTimeout(Rc, 0))
        }), [RF, Rc]),
        Dc = function(FF) {
          return sF ? null : FF
        },
        Lc = function(FF) {
          return pF ? null : Dc(FF)
        },
        Cc = function(FF) {
          return fF ? null : Dc(FF)
        },
        xc = function(FF) {
          MF && FF.stopPropagation()
        },
        ac = (0, KF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              cF = FF.refKey,
              IF = void 0 === cF ? "ref" : cF,
              KF = FF.role,
              AF = FF.onKeyDown,
              uF = FF.onFocus,
              iF = FF.onBlur,
              bF = FF.onClick,
              oF = FF.onDragEnter,
              rF = FF.onDragOver,
              GF = FF.onDragLeave,
              kF = FF.onDrop,
              QF = oc(FF, Fc);
            return ic(ic(bc({
              onKeyDown: Lc(wF(AF, pc)),
              onFocus: Lc(wF(uF, fc)),
              onBlur: Lc(wF(iF, Mc)),
              onClick: Dc(wF(bF, ec)),
              onDragEnter: Cc(wF(oF, Bc)),
              onDragOver: Cc(wF(rF, Jc)),
              onDragLeave: Cc(wF(GF, Sc)),
              onDrop: Cc(wF(kF, tc)),
              role: "string" === typeof KF && "" !== KF ? KF : "presentation"
            }, IF, XF), sF || pF ? {} : {
              tabIndex: 0
            }), QF)
          }
        }), [XF, pc, fc, Mc, ec, Bc, Jc, Sc, tc, pF, fF, sF]),
        qc = (0, KF.useCallback)((function(FF) {
          FF.stopPropagation()
        }), []),
        Pc = (0, KF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              cF = FF.refKey,
              IF = void 0 === cF ? "ref" : cF,
              KF = FF.onChange,
              sF = FF.onClick,
              AF = oc(FF, cc);
            return ic(ic({}, bc({
              accept: qF,
              multiple: bF,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Dc(wF(KF, tc)),
              onClick: Dc(wF(sF, qc)),
              tabIndex: -1
            }, IF, yF)), AF)
          }
        }), [yF, IF, bF, tc, sF]);
      return ic(ic({}, HF), {}, {
        Qm: WF && !sF,
        getRootProps: ac,
        getInputProps: Pc,
        rootRef: XF,
        inputRef: yF,
        open: Dc(Rc)
      })
    }

    function Yc(FF, cF) {
      switch (cF.type) {
        case "focus":
          return ic(ic({}, FF), {}, {
            Qm: !0
          });
        case "blur":
          return ic(ic({}, FF), {}, {
            Qm: !1
          });
        case "openDialog":
          return ic(ic({}, kc), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return ic(ic({}, FF), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return ic(ic({}, FF), {}, {
            isDragActive: cF.isDragActive,
            isDragAccept: cF.isDragAccept,
            isDragReject: cF.isDragReject
          });
        case "setFiles":
          return ic(ic({}, FF), {}, {
            acceptedFiles: cF.acceptedFiles,
            fileRejections: cF.fileRejections
          });
        case "reset":
          return ic({}, kc);
        default:
          return FF
      }
    }

    function zc() {}
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);