export const id = 158;
export const ids = [158];
export const modules = {
  8195: (UU, jU) => {
    jU.d = function(UU, jU) {
      if (UU && jU) {
        var eU = Array.isArray(jU) ? jU : jU.split(","),
          nU = UU.name || "",
          FU = (UU.type || "").toLowerCase(),
          OU = FU.replace(/\/.*$/, "");
        return eU.some((function(UU) {
          var jU = UU.trim().toLowerCase();
          return "." === jU.charAt(0) ? nU.toLowerCase().endsWith(jU) : jU.endsWith("/*") ? OU === jU.replace(/\/.*$/, "") : FU === jU
        }))
      }
      return !0
    }
  },
  8174: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lj
    });
    var nU = eU(70),
      FU = eU(8179),
      OU = eU.n(FU);

    function pU(UU, jU, eU, nU) {
      return new(eU || (eU = Promise))((function(FU, OU) {
        function pU(UU) {
          try {
            TU(nU.next(UU))
          } catch (jU) {
            OU(jU)
          }
        }

        function KU(UU) {
          try {
            TU(nU.throw(UU))
          } catch (jU) {
            OU(jU)
          }
        }

        function TU(UU) {
          var jU;
          UU.done ? FU(UU.value) : (jU = UU.value, jU instanceof eU ? jU : new eU((function(UU) {
            UU(jU)
          }))).then(pU, KU)
        }
        TU((nU = nU.apply(UU, jU || [])).next())
      }))
    }

    function KU(UU, jU) {
      var eU, nU, FU, OU, pU = {
        label: 0,
        sent: function() {
          if (1 & FU[0]) throw FU[1];
          return FU[1]
        },
        trys: [],
        ops: []
      };
      return OU = {
        next: KU(0),
        throw: KU(1),
        return: KU(2)
      }, "function" === typeof Symbol && (OU[Symbol.iterator] = function() {
        return this
      }), OU;

      function KU(KU) {
        return function(TU) {
          return function(KU) {
            if (eU) throw new TypeError("Generator is already executing.");
            for (; OU && (OU = 0, KU[0] && (pU = 0)), pU;) try {
              if (eU = 1, nU && (FU = 2 & KU[0] ? nU.return : KU[0] ? nU.throw || ((FU = nU.return) && FU.call(nU), 0) : nU.next) && !(FU = FU.call(nU, KU[1])).done) return FU;
              switch (nU = 0, FU && (KU = [2 & KU[0], FU.value]), KU[0]) {
                case 0:
                case 1:
                  FU = KU;
                  break;
                case 4:
                  return pU.label++, {
                    value: KU[1],
                    done: !1
                  };
                case 5:
                  pU.label++, nU = KU[1], KU = [0];
                  continue;
                case 7:
                  KU = pU.ops.pop(), pU.trys.pop();
                  continue;
                default:
                  if (!(FU = (FU = pU.trys).length > 0 && FU[FU.length - 1]) && (6 === KU[0] || 2 === KU[0])) {
                    pU = 0;
                    continue
                  }
                  if (3 === KU[0] && (!FU || KU[1] > FU[0] && KU[1] < FU[3])) {
                    pU.label = KU[1];
                    break
                  }
                  if (6 === KU[0] && pU.label < FU[1]) {
                    pU.label = FU[1], FU = KU;
                    break
                  }
                  if (FU && pU.label < FU[2]) {
                    pU.label = FU[2], pU.ops.push(KU);
                    break
                  }
                  FU[2] && pU.ops.pop(), pU.trys.pop();
                  continue
              }
              KU = jU.call(UU, pU)
            } catch (TU) {
              KU = [6, TU], nU = 0
            } finally {
              eU = FU = 0
            }
            if (5 & KU[0]) throw KU[1];
            return {
              value: KU[0] ? KU[1] : void 0,
              done: !0
            }
          }([KU, TU])
        }
      }
    }
    Object.create;

    function TU(UU, jU) {
      var eU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!eU) return UU;
      var nU, FU, OU = eU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === jU || jU-- > 0) && !(nU = OU.next()).done;) pU.push(nU.value)
      } catch (KU) {
        FU = {
          error: KU
        }
      } finally {
        try {
          nU && !nU.done && (eU = OU.return) && eU.call(OU)
        } finally {
          if (FU) throw FU.error
        }
      }
      return pU
    }

    function wU(UU, jU, eU) {
      if (eU || 2 === arguments.length)
        for (var nU, FU = 0, OU = jU.length; FU < OU; FU++) !nU && FU in jU || (nU || (nU = Array.prototype.slice.call(jU, 0, FU)), nU[FU] = jU[FU]);
      return UU.concat(nU || Array.prototype.slice.call(jU))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var qU = new Map([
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
      ["DK", "application/vnd.ms-outlook"]
    ]);

    function uU(UU, jU) {
      var eU = function(UU) {
        var jU = UU.name;
        if (jU && -1 !== jU.lastIndexOf(".") && !UU.type) {
          var eU = jU.split(".").pop().toLowerCase(),
            nU = qU.get(eU);
          nU && Object.defineProperty(UU, "type", {
            value: nU,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return UU
      }(UU);
      if ("string" !== typeof eU.path) {
        var nU = UU.webkitRelativePath;
        Object.defineProperty(eU, "path", {
          value: "string" === typeof jU ? jU : "string" === typeof nU && nU.length > 0 ? nU : UU.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return eU
    }
    var AU = [".DS_Store", "Thumbs.db"];

    function lU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function JU(UU) {
      return fU(UU.target.files).map((function(UU) {
        return uU(UU)
      }))
    }

    function WU(UU) {
      return pU(this, void 0, void 0, (function() {
        return KU(this, (function(jU) {
          switch (jU.label) {
            case 0:
              return [4, Promise.all(UU.map((function(UU) {
                return UU.getFile()
              })))];
            case 1:
              return [2, jU.sent().map((function(UU) {
                return uU(UU)
              }))]
          }
        }))
      }))
    }

    function aU(UU, jU) {
      return pU(this, void 0, void 0, (function() {
        var eU;
        return KU(this, (function(nU) {
          switch (nU.label) {
            case 0:
              return UU.items ? (eU = fU(UU.items).filter((function(UU) {
                return "file" === UU.kind
              })), "drop" !== jU ? [2, eU] : [4, Promise.all(eU.map(tU))]) : [3, 2];
            case 1:
              return [2, zU(HU(nU.sent()))];
            case 2:
              return [2, zU(fU(UU.files).map((function(UU) {
                return uU(UU)
              })))]
          }
        }))
      }))
    }

    function zU(UU) {
      return UU.filter((function(UU) {
        return -1 === AU.indexOf(UU.name)
      }))
    }

    function fU(UU) {
      if (null === UU) return [];
      for (var jU = [], eU = 0; eU < UU.length; eU++) {
        var nU = UU[eU];
        jU.push(nU)
      }
      return jU
    }

    function tU(UU) {
      if ("function" !== typeof UU.webkitGetAsEntry) return DU(UU);
      var jU = UU.webkitGetAsEntry();
      return jU && jU.isDirectory ? LU(jU) : DU(UU)
    }

    function HU(UU) {
      return UU.reduce((function(UU, jU) {
        return wU(wU([], TU(UU), !1), TU(Array.isArray(jU) ? HU(jU) : [jU]), !1)
      }), [])
    }

    function DU(UU) {
      var jU = UU.getAsFile();
      if (!jU) return Promise.reject("".concat(UU, " is not a File"));
      var eU = uU(jU);
      return Promise.resolve(eU)
    }

    function RU(UU) {
      return pU(this, void 0, void 0, (function() {
        return KU(this, (function(jU) {
          return [2, UU.isDirectory ? LU(UU) : SU(UU)]
        }))
      }))
    }

    function LU(UU) {
      var jU = UU.createReader();
      return new Promise((function(UU, eU) {
        var nU = [];
        ! function FU() {
          var OU = this;
          jU.readEntries((function(jU) {
            return pU(OU, void 0, void 0, (function() {
              var OU, pU, TU;
              return KU(this, (function(KU) {
                switch (KU.label) {
                  case 0:
                    if (jU.length) return [3, 5];
                    KU.label = 1;
                  case 1:
                    return KU.trys.push([1, 3, , 4]), [4, Promise.all(nU)];
                  case 2:
                    return OU = KU.sent(), UU(OU), [3, 4];
                  case 3:
                    return pU = KU.sent(), eU(pU), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    TU = Promise.all(jU.map(RU)), nU.push(TU), FU(), KU.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(UU) {
            eU(UU)
          }))
        }()
      }))
    }

    function SU(UU) {
      return pU(this, void 0, void 0, (function() {
        return KU(this, (function(jU) {
          return [2, new Promise((function(jU, eU) {
            UU.file((function(eU) {
              var nU = uU(eU, UU.fullPath);
              jU(nU)
            }), (function(UU) {
              eU(UU)
            }))
          }))]
        }))
      }))
    }
    var cU = eU(8195);

    function NU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return rU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || ZU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function oU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? XU(Object(eU), !0).forEach((function(jU) {
          EU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : XU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function EU(UU, jU, eU) {
      return jU in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function BU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null == eU) return;
        var nU, FU, OU = [],
          pU = !0,
          KU = !1;
        try {
          for (eU = eU.call(UU); !(pU = (nU = eU.next()).done) && (OU.push(nU.value), !jU || OU.length !== jU); pU = !0);
        } catch (TU) {
          KU = !0, FU = TU
        } finally {
          try {
            pU || null == eU.return || eU.return()
          } finally {
            if (KU) throw FU
          }
        }
        return OU
      }(UU, jU) || ZU(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZU(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return rU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? rU(UU, jU) : void 0
      }
    }

    function rU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var YU = "file-invalid-type",
      IU = "file-too-large",
      GU = "file-too-small",
      hU = "too-many-files",
      VU = function(UU) {
        UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
        var jU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
        return {
          code: YU,
          message: "File type must be ".concat(jU)
        }
      },
      yU = function(UU) {
        return {
          code: IU,
          message: "File is larger than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      iU = function(UU) {
        return {
          code: GU,
          message: "File is smaller than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      gU = {
        code: hU,
        message: "Too many files"
      };

    function QU(UU, jU) {
      var eU = "application/x-moz-file" === UU.type || (0, cU.d)(UU, jU);
      return [eU, eU ? null : VU(jU)]
    }

    function CU(UU, jU, eU) {
      if (mU(UU.size))
        if (mU(jU) && mU(eU)) {
          if (UU.size > eU) return [!1, yU(eU)];
          if (UU.size < jU) return [!1, iU(jU)]
        } else {
          if (mU(jU) && UU.size < jU) return [!1, iU(jU)];
          if (mU(eU) && UU.size > eU) return [!1, yU(eU)]
        } return [!0, null]
    }

    function mU(UU) {
      return void 0 !== UU && null !== UU
    }

    function kU(UU) {
      return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
    }

    function sU(UU) {
      return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
        return "Files" === UU || "application/x-moz-file" === UU
      })) : !!UU.target && !!UU.target.files
    }

    function bU(UU) {
      UU.preventDefault()
    }

    function MU() {
      for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
      return function(UU) {
        for (var eU = arguments.length, nU = new Array(eU > 1 ? eU - 1 : 0), FU = 1; FU < eU; FU++) nU[FU - 1] = arguments[FU];
        return jU.some((function(jU) {
          return !kU(UU) && jU && jU.apply(void 0, [UU].concat(nU)), kU(UU)
        }))
      }
    }

    function xU(UU) {
      return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
    }

    function vU(UU) {
      return /^.*\.[\w]+$/.test(UU)
    }
    var PU = ["children"],
      dU = ["open"],
      Uj = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      jj = ["refKey", "onChange", "onClick"];

    function ej(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Oj(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || Fj(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nj(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null == eU) return;
        var nU, FU, OU = [],
          pU = !0,
          KU = !1;
        try {
          for (eU = eU.call(UU); !(pU = (nU = eU.next()).done) && (OU.push(nU.value), !jU || OU.length !== jU); pU = !0);
        } catch (TU) {
          KU = !0, FU = TU
        } finally {
          try {
            pU || null == eU.return || eU.return()
          } finally {
            if (KU) throw FU
          }
        }
        return OU
      }(UU, jU) || Fj(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fj(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return Oj(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? Oj(UU, jU) : void 0
      }
    }

    function Oj(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function pj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function Kj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? pj(Object(eU), !0).forEach((function(jU) {
          Tj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : pj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function Tj(UU, jU, eU) {
      return jU in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function wj(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU, nU, FU = {},
          OU = Object.keys(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || (FU[eU] = UU[eU]);
        return FU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var qj = (0, nU.forwardRef)((function(UU, jU) {
      var eU = UU.children,
        FU = lj(wj(UU, PU)),
        OU = FU.open,
        pU = wj(FU, dU);
      return (0, nU.useImperativeHandle)(jU, (function() {
        return {
          open: OU
        }
      }), [OU]), nU.createElement(nU.Fragment, null, eU(Kj(Kj({}, pU), {}, {
        open: OU
      })))
    }));
    qj.displayName = "Dropzone";
    var uj = {
      disabled: !1,
      getFilesFromEvent: function(UU) {
        return pU(this, void 0, void 0, (function() {
          return KU(this, (function(jU) {
            return lU(UU) && lU(UU.dataTransfer) ? [2, aU(UU.dataTransfer, UU.type)] : function(UU) {
              return lU(UU) && lU(UU.target)
            }(UU) ? [2, JU(UU)] : Array.isArray(UU) && UU.every((function(UU) {
              return "getFile" in UU && "function" === typeof UU.getFile
            })) ? [2, WU(UU)] : [2, []]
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
    qj.defaultProps = uj, qj.propTypes = {
      children: OU().func,
      accept: OU().objectOf(OU().arrayOf(OU().string)),
      multiple: OU().bool,
      preventDropOnDocument: OU().bool,
      noClick: OU().bool,
      noKeyboard: OU().bool,
      noDrag: OU().bool,
      noDragEventsBubbling: OU().bool,
      minSize: OU().number,
      maxSize: OU().number,
      maxFiles: OU().number,
      disabled: OU().bool,
      getFilesFromEvent: OU().func,
      onFileDialogCancel: OU().func,
      onFileDialogOpen: OU().func,
      useFsAccessApi: OU().bool,
      autoFocus: OU().bool,
      onDragEnter: OU().func,
      onDragLeave: OU().func,
      onDragOver: OU().func,
      onDrop: OU().func,
      onDropAccepted: OU().func,
      onDropRejected: OU().func,
      onError: OU().func,
      validator: OU().func
    };
    var Aj = {
      kN: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function lj() {
      var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jU = Kj(Kj({}, uj), UU),
        eU = jU.accept,
        FU = jU.disabled,
        OU = jU.getFilesFromEvent,
        pU = jU.maxSize,
        KU = jU.minSize,
        TU = jU.multiple,
        wU = jU.maxFiles,
        qU = jU.onDragEnter,
        uU = jU.onDragLeave,
        AU = jU.onDragOver,
        lU = jU.onDrop,
        JU = jU.onDropAccepted,
        WU = jU.onDropRejected,
        aU = jU.onFileDialogCancel,
        zU = jU.onFileDialogOpen,
        fU = jU.useFsAccessApi,
        tU = jU.autoFocus,
        HU = jU.preventDropOnDocument,
        DU = jU.noClick,
        RU = jU.noKeyboard,
        LU = jU.noDrag,
        SU = jU.noDragEventsBubbling,
        cU = jU.onError,
        XU = jU.validator,
        ZU = (0, nU.useMemo)((function() {
          return function(UU) {
            if (mU(UU)) return Object.entries(UU).reduce((function(UU, jU) {
              var eU = BU(jU, 2),
                nU = eU[0],
                FU = eU[1];
              return [].concat(NU(UU), [nU], NU(FU))
            }), []).filter((function(UU) {
              return xU(UU) || vU(UU)
            })).join(",")
          }(eU)
        }), [eU]),
        rU = (0, nU.useMemo)((function() {
          return function(UU) {
            return mU(UU) ? [{
              description: "Files",
              accept: Object.entries(UU).filter((function(UU) {
                var jU = BU(UU, 2),
                  eU = jU[0],
                  nU = jU[1],
                  FU = !0;
                return xU(eU) || (console.warn('Skipped "'.concat(eU, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), FU = !1), Array.isArray(nU) && nU.every(vU) || (console.warn('Skipped "'.concat(eU, '" because an invalid file extension was provided.')), FU = !1), FU
              })).reduce((function(UU, jU) {
                var eU = BU(jU, 2),
                  nU = eU[0],
                  FU = eU[1];
                return oU(oU({}, UU), {}, EU({}, nU, FU))
              }), {})
            }] : UU
          }(eU)
        }), [eU]),
        YU = (0, nU.useMemo)((function() {
          return "function" === typeof zU ? zU : Wj
        }), [zU]),
        IU = (0, nU.useMemo)((function() {
          return "function" === typeof aU ? aU : Wj
        }), [aU]),
        GU = (0, nU.useRef)(null),
        hU = (0, nU.useRef)(null),
        VU = nj((0, nU.useReducer)(Jj, Aj), 2),
        yU = VU[0],
        iU = VU[1],
        PU = yU.kN,
        dU = yU.isFileDialogActive,
        Fj = (0, nU.useRef)("undefined" !== typeof window && window.isSecureContext && fU && "showOpenFilePicker" in window),
        Oj = function() {
          !Fj.current && dU && setTimeout((function() {
            hU.current && (hU.current.files.length || (iU({
              type: "closeDialog"
            }), IU()))
          }), 300)
        };
      (0, nU.useEffect)((function() {
        return window.addEventListener("focus", Oj, !1),
          function() {
            window.removeEventListener("focus", Oj, !1)
          }
      }), [hU, dU, IU, Fj]);
      var pj = (0, nU.useRef)([]),
        qj = function(UU) {
          GU.current && GU.current.contains(UU.target) || (UU.preventDefault(), pj.current = [])
        };
      (0, nU.useEffect)((function() {
        return HU && (document.addEventListener("dragover", bU, !1), document.addEventListener("drop", qj, !1)),
          function() {
            HU && (document.removeEventListener("dragover", bU), document.removeEventListener("drop", qj))
          }
      }), [GU, HU]), (0, nU.useEffect)((function() {
        return !FU && tU && GU.current && GU.current.focus(),
          function() {}
      }), [GU, tU, FU]);
      var lj = (0, nU.useCallback)((function(UU) {
          cU ? cU(UU) : console.error(UU)
        }), [cU]),
        aj = (0, nU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), Ej(UU), pj.current = [].concat(ej(pj.current), [UU.target]), sU(UU) && Promise.resolve(OU(UU)).then((function(jU) {
            if (!kU(UU) || SU) {
              var eU = jU.length,
                nU = eU > 0 && function(UU) {
                  var jU = UU.files,
                    eU = UU.accept,
                    nU = UU.minSize,
                    FU = UU.maxSize,
                    OU = UU.multiple,
                    pU = UU.maxFiles,
                    KU = UU.validator;
                  return !(!OU && jU.length > 1 || OU && pU >= 1 && jU.length > pU) && jU.every((function(UU) {
                    var jU = BU(QU(UU, eU), 1)[0],
                      OU = BU(CU(UU, nU, FU), 1)[0],
                      pU = KU ? KU(UU) : null;
                    return jU && OU && !pU
                  }))
                }({
                  files: jU,
                  accept: ZU,
                  minSize: KU,
                  maxSize: pU,
                  multiple: TU,
                  maxFiles: wU,
                  validator: XU
                });
              iU({
                isDragAccept: nU,
                isDragReject: eU > 0 && !nU,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), qU && qU(UU)
            }
          })).catch((function(UU) {
            return lj(UU)
          }))
        }), [OU, qU, lj, SU, ZU, KU, pU, TU, wU, XU]),
        zj = (0, nU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), Ej(UU);
          var jU = sU(UU);
          if (jU && UU.dataTransfer) try {
            UU.dataTransfer.dropEffect = "copy"
          } catch (eU) {}
          return jU && AU && AU(UU), !1
        }), [AU, SU]),
        fj = (0, nU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), Ej(UU);
          var jU = pj.current.filter((function(UU) {
              return GU.current && GU.current.contains(UU)
            })),
            eU = jU.indexOf(UU.target); - 1 !== eU && jU.splice(eU, 1), pj.current = jU, jU.length > 0 || (iU({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), sU(UU) && uU && uU(UU))
        }), [GU, uU, SU]),
        tj = (0, nU.useCallback)((function(UU, jU) {
          var eU = [],
            nU = [];
          UU.forEach((function(UU) {
            var jU = nj(QU(UU, ZU), 2),
              FU = jU[0],
              OU = jU[1],
              TU = nj(CU(UU, KU, pU), 2),
              wU = TU[0],
              qU = TU[1],
              uU = XU ? XU(UU) : null;
            if (FU && wU && !uU) eU.push(UU);
            else {
              var AU = [OU, qU];
              uU && (AU = AU.concat(uU)), nU.push({
                file: UU,
                errors: AU.filter((function(UU) {
                  return UU
                }))
              })
            }
          })), (!TU && eU.length > 1 || TU && wU >= 1 && eU.length > wU) && (eU.forEach((function(UU) {
            nU.push({
              file: UU,
              errors: [gU]
            })
          })), eU.splice(0)), iU({
            acceptedFiles: eU,
            fileRejections: nU,
            type: "setFiles"
          }), lU && lU(eU, nU, jU), nU.length > 0 && WU && WU(nU, jU), eU.length > 0 && JU && JU(eU, jU)
        }), [iU, TU, ZU, KU, pU, wU, lU, JU, WU, XU]),
        Hj = (0, nU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), Ej(UU), pj.current = [], sU(UU) && Promise.resolve(OU(UU)).then((function(jU) {
            kU(UU) && !SU || tj(jU, UU)
          })).catch((function(UU) {
            return lj(UU)
          })), iU({
            type: "reset"
          })
        }), [OU, tj, lj, SU]),
        Dj = (0, nU.useCallback)((function() {
          if (Fj.current) {
            iU({
              type: "openDialog"
            }), YU();
            var UU = {
              multiple: TU,
              types: rU
            };
            window.showOpenFilePicker(UU).then((function(UU) {
              return OU(UU)
            })).then((function(UU) {
              tj(UU, null), iU({
                type: "closeDialog"
              })
            })).catch((function(UU) {
              var jU;
              (jU = UU) instanceof DOMException && ("AbortError" === jU.name || jU.code === jU.ABORT_ERR) ? (IU(UU), iU({
                type: "closeDialog"
              })) : ! function(UU) {
                return UU instanceof DOMException && ("SecurityError" === UU.name || UU.code === UU.SECURITY_ERR)
              }(UU) ? lj(UU) : (Fj.current = !1, hU.current ? (hU.current.value = null, hU.current.click()) : lj(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else hU.current && (iU({
            type: "openDialog"
          }), YU(), hU.current.value = null, hU.current.click())
        }), [iU, YU, IU, fU, tj, lj, rU, TU]),
        Rj = (0, nU.useCallback)((function(UU) {
          GU.current && GU.current.isEqualNode(UU.target) && (" " !== UU.key && "Enter" !== UU.key && 32 !== UU.keyCode && 13 !== UU.keyCode || (UU.preventDefault(), Dj()))
        }), [GU, Dj]),
        Lj = (0, nU.useCallback)((function() {
          iU({
            type: "focus"
          })
        }), []),
        Sj = (0, nU.useCallback)((function() {
          iU({
            type: "blur"
          })
        }), []),
        cj = (0, nU.useCallback)((function() {
          DU || (! function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(UU) {
              return -1 !== UU.indexOf("MSIE") || -1 !== UU.indexOf("Trident/")
            }(UU) || function(UU) {
              return -1 !== UU.indexOf("Edge/")
            }(UU)
          }() ? Dj() : setTimeout(Dj, 0))
        }), [DU, Dj]),
        Nj = function(UU) {
          return FU ? null : UU
        },
        Xj = function(UU) {
          return RU ? null : Nj(UU)
        },
        oj = function(UU) {
          return LU ? null : Nj(UU)
        },
        Ej = function(UU) {
          SU && UU.stopPropagation()
        },
        Bj = (0, nU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jU = UU.refKey,
              eU = void 0 === jU ? "ref" : jU,
              nU = UU.role,
              OU = UU.onKeyDown,
              pU = UU.onFocus,
              KU = UU.onBlur,
              TU = UU.onClick,
              wU = UU.onDragEnter,
              qU = UU.onDragOver,
              uU = UU.onDragLeave,
              AU = UU.onDrop,
              lU = wj(UU, Uj);
            return Kj(Kj(Tj({
              onKeyDown: Xj(MU(OU, Rj)),
              onFocus: Xj(MU(pU, Lj)),
              onBlur: Xj(MU(KU, Sj)),
              onClick: Nj(MU(TU, cj)),
              onDragEnter: oj(MU(wU, aj)),
              onDragOver: oj(MU(qU, zj)),
              onDragLeave: oj(MU(uU, fj)),
              onDrop: oj(MU(AU, Hj)),
              role: "string" === typeof nU && "" !== nU ? nU : "presentation"
            }, eU, GU), FU || RU ? {} : {
              tabIndex: 0
            }), lU)
          }
        }), [GU, Rj, Lj, Sj, cj, aj, zj, fj, Hj, RU, LU, FU]),
        Zj = (0, nU.useCallback)((function(UU) {
          UU.stopPropagation()
        }), []),
        rj = (0, nU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jU = UU.refKey,
              eU = void 0 === jU ? "ref" : jU,
              nU = UU.onChange,
              FU = UU.onClick,
              OU = wj(UU, jj);
            return Kj(Kj({}, Tj({
              accept: ZU,
              multiple: TU,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Nj(MU(nU, Hj)),
              onClick: Nj(MU(FU, Zj)),
              tabIndex: -1
            }, eU, hU)), OU)
          }
        }), [hU, eU, TU, Hj, FU]);
      return Kj(Kj({}, yU), {}, {
        kN: PU && !FU,
        getRootProps: Bj,
        getInputProps: rj,
        rootRef: GU,
        inputRef: hU,
        open: Nj(Dj)
      })
    }

    function Jj(UU, jU) {
      switch (jU.type) {
        case "focus":
          return Kj(Kj({}, UU), {}, {
            kN: !0
          });
        case "blur":
          return Kj(Kj({}, UU), {}, {
            kN: !1
          });
        case "openDialog":
          return Kj(Kj({}, Aj), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Kj(Kj({}, UU), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Kj(Kj({}, UU), {}, {
            isDragActive: jU.isDragActive,
            isDragAccept: jU.isDragAccept,
            isDragReject: jU.isDragReject
          });
        case "setFiles":
          return Kj(Kj({}, UU), {}, {
            acceptedFiles: jU.acceptedFiles,
            fileRejections: jU.fileRejections
          });
        case "reset":
          return Kj({}, Aj);
        default:
          return UU
      }
    }

    function Wj() {}
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);