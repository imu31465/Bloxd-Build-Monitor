export const id = 130;
export const ids = [130];
export const modules = {
  6602: (UU, uU) => {
    uU.c = function(UU, uU) {
      if (UU && uU) {
        var FU = Array.isArray(uU) ? uU : uU.split(","),
          tU = UU.name || "",
          aU = (UU.type || "").toLowerCase(),
          gU = aU.replace(/\/.*$/, "");
        return FU.some((function(UU) {
          var uU = UU.trim().toLowerCase();
          return "." === uU.charAt(0) ? tU.toLowerCase().endsWith(uU) : uU.endsWith("/*") ? gU === uU.replace(/\/.*$/, "") : aU === uU
        }))
      }
      return !0
    }
  },
  6583: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => Ku
    });
    var tU = FU(55),
      aU = FU(6586),
      gU = FU.n(aU);

    function pU(UU, uU, FU, tU) {
      return new(FU || (FU = Promise))((function(aU, gU) {
        function pU(UU) {
          try {
            NU(tU.next(UU))
          } catch (uU) {
            gU(uU)
          }
        }

        function nU(UU) {
          try {
            NU(tU.throw(UU))
          } catch (uU) {
            gU(uU)
          }
        }

        function NU(UU) {
          var uU;
          UU.done ? aU(UU.value) : (uU = UU.value, uU instanceof FU ? uU : new FU((function(UU) {
            UU(uU)
          }))).then(pU, nU)
        }
        NU((tU = tU.apply(UU, uU || [])).next())
      }))
    }

    function nU(UU, uU) {
      var FU, tU, aU, gU, pU = {
        label: 0,
        sent: function() {
          if (1 & aU[0]) throw aU[1];
          return aU[1]
        },
        trys: [],
        ops: []
      };
      return gU = {
        next: nU(0),
        throw: nU(1),
        return: nU(2)
      }, "function" === typeof Symbol && (gU[Symbol.iterator] = function() {
        return this
      }), gU;

      function nU(nU) {
        return function(NU) {
          return function(nU) {
            if (FU) throw new TypeError("Generator is already executing.");
            for (; gU && (gU = 0, nU[0] && (pU = 0)), pU;) try {
              if (FU = 1, tU && (aU = 2 & nU[0] ? tU.return : nU[0] ? tU.throw || ((aU = tU.return) && aU.call(tU), 0) : tU.next) && !(aU = aU.call(tU, nU[1])).done) return aU;
              switch (tU = 0, aU && (nU = [2 & nU[0], aU.value]), nU[0]) {
                case 0:
                case 1:
                  aU = nU;
                  break;
                case 4:
                  return pU.label++, {
                    value: nU[1],
                    done: !1
                  };
                case 5:
                  pU.label++, tU = nU[1], nU = [0];
                  continue;
                case 7:
                  nU = pU.ops.pop(), pU.trys.pop();
                  continue;
                default:
                  if (!(aU = (aU = pU.trys).length > 0 && aU[aU.length - 1]) && (6 === nU[0] || 2 === nU[0])) {
                    pU = 0;
                    continue
                  }
                  if (3 === nU[0] && (!aU || nU[1] > aU[0] && nU[1] < aU[3])) {
                    pU.label = nU[1];
                    break
                  }
                  if (6 === nU[0] && pU.label < aU[1]) {
                    pU.label = aU[1], aU = nU;
                    break
                  }
                  if (aU && pU.label < aU[2]) {
                    pU.label = aU[2], pU.ops.push(nU);
                    break
                  }
                  aU[2] && pU.ops.pop(), pU.trys.pop();
                  continue
              }
              nU = uU.call(UU, pU)
            } catch (NU) {
              nU = [6, NU], tU = 0
            } finally {
              FU = aU = 0
            }
            if (5 & nU[0]) throw nU[1];
            return {
              value: nU[0] ? nU[1] : void 0,
              done: !0
            }
          }([nU, NU])
        }
      }
    }
    Object.create;

    function NU(UU, uU) {
      var FU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!FU) return UU;
      var tU, aU, gU = FU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === uU || uU-- > 0) && !(tU = gU.next()).done;) pU.push(tU.value)
      } catch (nU) {
        aU = {
          error: nU
        }
      } finally {
        try {
          tU && !tU.done && (FU = gU.return) && FU.call(gU)
        } finally {
          if (aU) throw aU.error
        }
      }
      return pU
    }

    function dU(UU, uU, FU) {
      if (FU || 2 === arguments.length)
        for (var tU, aU = 0, gU = uU.length; aU < gU; aU++) !tU && aU in uU || (tU || (tU = Array.prototype.slice.call(uU, 0, aU)), tU[aU] = uU[aU]);
      return UU.concat(tU || Array.prototype.slice.call(uU))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var AU = new Map([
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
      ["QN", "application/vnd.ms-outlook"]
    ]);

    function oU(UU, uU) {
      var FU = function(UU) {
        var uU = UU.name;
        if (uU && -1 !== uU.lastIndexOf(".") && !UU.type) {
          var FU = uU.split(".").pop().toLowerCase(),
            tU = AU.get(FU);
          tU && Object.defineProperty(UU, "type", {
            value: tU,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return UU
      }(UU);
      if ("string" !== typeof FU.path) {
        var tU = UU.webkitRelativePath;
        Object.defineProperty(FU, "path", {
          value: "string" === typeof uU ? uU : "string" === typeof tU && tU.length > 0 ? tU : UU.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return FU
    }
    var WU = [".DS_Store", "Thumbs.db"];

    function KU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function xU(UU) {
      return qU(UU.target.files).map((function(UU) {
        return oU(UU)
      }))
    }

    function LU(UU) {
      return pU(this, void 0, void 0, (function() {
        return nU(this, (function(uU) {
          switch (uU.label) {
            case 0:
              return [4, Promise.all(UU.map((function(UU) {
                return UU.getFile()
              })))];
            case 1:
              return [2, uU.sent().map((function(UU) {
                return oU(UU)
              }))]
          }
        }))
      }))
    }

    function eU(UU, uU) {
      return pU(this, void 0, void 0, (function() {
        var FU;
        return nU(this, (function(tU) {
          switch (tU.label) {
            case 0:
              return UU.items ? (FU = qU(UU.items).filter((function(UU) {
                return "file" === UU.kind
              })), "drop" !== uU ? [2, FU] : [4, Promise.all(FU.map(CU))]) : [3, 2];
            case 1:
              return [2, bU(vU(tU.sent()))];
            case 2:
              return [2, bU(qU(UU.files).map((function(UU) {
                return oU(UU)
              })))]
          }
        }))
      }))
    }

    function bU(UU) {
      return UU.filter((function(UU) {
        return -1 === WU.indexOf(UU.name)
      }))
    }

    function qU(UU) {
      if (null === UU) return [];
      for (var uU = [], FU = 0; FU < UU.length; FU++) {
        var tU = UU[FU];
        uU.push(tU)
      }
      return uU
    }

    function CU(UU) {
      if ("function" !== typeof UU.webkitGetAsEntry) return iU(UU);
      var uU = UU.webkitGetAsEntry();
      return uU && uU.isDirectory ? GU(uU) : iU(UU)
    }

    function vU(UU) {
      return UU.reduce((function(UU, uU) {
        return dU(dU([], NU(UU), !1), NU(Array.isArray(uU) ? vU(uU) : [uU]), !1)
      }), [])
    }

    function iU(UU) {
      var uU = UU.getAsFile();
      if (!uU) return Promise.reject("".concat(UU, " is not a File"));
      var FU = oU(uU);
      return Promise.resolve(FU)
    }

    function sU(UU) {
      return pU(this, void 0, void 0, (function() {
        return nU(this, (function(uU) {
          return [2, UU.isDirectory ? GU(UU) : PU(UU)]
        }))
      }))
    }

    function GU(UU) {
      var uU = UU.createReader();
      return new Promise((function(UU, FU) {
        var tU = [];
        ! function aU() {
          var gU = this;
          uU.readEntries((function(uU) {
            return pU(gU, void 0, void 0, (function() {
              var gU, pU, NU;
              return nU(this, (function(nU) {
                switch (nU.label) {
                  case 0:
                    if (uU.length) return [3, 5];
                    nU.label = 1;
                  case 1:
                    return nU.trys.push([1, 3, , 4]), [4, Promise.all(tU)];
                  case 2:
                    return gU = nU.sent(), UU(gU), [3, 4];
                  case 3:
                    return pU = nU.sent(), FU(pU), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    NU = Promise.all(uU.map(sU)), tU.push(NU), aU(), nU.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(UU) {
            FU(UU)
          }))
        }()
      }))
    }

    function PU(UU) {
      return pU(this, void 0, void 0, (function() {
        return nU(this, (function(uU) {
          return [2, new Promise((function(uU, FU) {
            UU.file((function(FU) {
              var tU = oU(FU, UU.fullPath);
              uU(tU)
            }), (function(UU) {
              FU(UU)
            }))
          }))]
        }))
      }))
    }
    var hU = FU(6602);

    function EU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return ZU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || SU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function cU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? yU(Object(FU), !0).forEach((function(uU) {
          zU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : yU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function zU(UU, uU, FU) {
      return uU in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function JU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null == FU) return;
        var tU, aU, gU = [],
          pU = !0,
          nU = !1;
        try {
          for (FU = FU.call(UU); !(pU = (tU = FU.next()).done) && (gU.push(tU.value), !uU || gU.length !== uU); pU = !0);
        } catch (NU) {
          nU = !0, aU = NU
        } finally {
          try {
            pU || null == FU.return || FU.return()
          } finally {
            if (nU) throw aU
          }
        }
        return gU
      }(UU, uU) || SU(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SU(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return ZU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? ZU(UU, uU) : void 0
      }
    }

    function ZU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var jU = "file-invalid-type",
      QU = "file-too-large",
      rU = "file-too-small",
      IU = "too-many-files",
      kU = function(UU) {
        UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
        var uU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
        return {
          code: jU,
          message: "File type must be ".concat(uU)
        }
      },
      BU = function(UU) {
        return {
          code: QU,
          message: "File is larger than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      MU = function(UU) {
        return {
          code: rU,
          message: "File is smaller than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
        }
      },
      XU = {
        code: IU,
        message: "Too many files"
      };

    function RU(UU, uU) {
      var FU = "application/x-moz-file" === UU.type || (0, hU.c)(UU, uU);
      return [FU, FU ? null : kU(uU)]
    }

    function fU(UU, uU, FU) {
      if (lU(UU.size))
        if (lU(uU) && lU(FU)) {
          if (UU.size > FU) return [!1, BU(FU)];
          if (UU.size < uU) return [!1, MU(uU)]
        } else {
          if (lU(uU) && UU.size < uU) return [!1, MU(uU)];
          if (lU(FU) && UU.size > FU) return [!1, BU(FU)]
        } return [!0, null]
    }

    function lU(UU) {
      return void 0 !== UU && null !== UU
    }

    function OU(UU) {
      return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
    }

    function TU(UU) {
      return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
        return "Files" === UU || "application/x-moz-file" === UU
      })) : !!UU.target && !!UU.target.files
    }

    function HU(UU) {
      UU.preventDefault()
    }

    function mU() {
      for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
      return function(UU) {
        for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
        return uU.some((function(uU) {
          return !OU(UU) && uU && uU.apply(void 0, [UU].concat(tU)), OU(UU)
        }))
      }
    }

    function wU(UU) {
      return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
    }

    function YU(UU) {
      return /^.*\.[\w]+$/.test(UU)
    }
    var VU = ["children"],
      DU = ["open"],
      Uu = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      uu = ["refKey", "onChange", "onClick"];

    function Fu(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return gu(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || au(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tu(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null == FU) return;
        var tU, aU, gU = [],
          pU = !0,
          nU = !1;
        try {
          for (FU = FU.call(UU); !(pU = (tU = FU.next()).done) && (gU.push(tU.value), !uU || gU.length !== uU); pU = !0);
        } catch (NU) {
          nU = !0, aU = NU
        } finally {
          try {
            pU || null == FU.return || FU.return()
          } finally {
            if (nU) throw aU
          }
        }
        return gU
      }(UU, uU) || au(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function au(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return gu(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? gu(UU, uU) : void 0
      }
    }

    function gu(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function pu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function nu(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? pu(Object(FU), !0).forEach((function(uU) {
          Nu(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : pu(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function Nu(UU, uU, FU) {
      return uU in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function du(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU, tU, aU = {},
          gU = Object.keys(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || (aU[FU] = UU[FU]);
        return aU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var Au = (0, tU.forwardRef)((function(UU, uU) {
      var FU = UU.children,
        aU = Ku(du(UU, VU)),
        gU = aU.open,
        pU = du(aU, DU);
      return (0, tU.useImperativeHandle)(uU, (function() {
        return {
          open: gU
        }
      }), [gU]), tU.createElement(tU.Fragment, null, FU(nu(nu({}, pU), {}, {
        open: gU
      })))
    }));
    Au.displayName = "Dropzone";
    var ou = {
      disabled: !1,
      getFilesFromEvent: function(UU) {
        return pU(this, void 0, void 0, (function() {
          return nU(this, (function(uU) {
            return KU(UU) && KU(UU.dataTransfer) ? [2, eU(UU.dataTransfer, UU.type)] : function(UU) {
              return KU(UU) && KU(UU.target)
            }(UU) ? [2, xU(UU)] : Array.isArray(UU) && UU.every((function(UU) {
              return "getFile" in UU && "function" === typeof UU.getFile
            })) ? [2, LU(UU)] : [2, []]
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
    Au.defaultProps = ou, Au.propTypes = {
      children: gU().func,
      accept: gU().objectOf(gU().arrayOf(gU().string)),
      multiple: gU().bool,
      preventDropOnDocument: gU().bool,
      noClick: gU().bool,
      noKeyboard: gU().bool,
      noDrag: gU().bool,
      noDragEventsBubbling: gU().bool,
      minSize: gU().number,
      maxSize: gU().number,
      maxFiles: gU().number,
      disabled: gU().bool,
      getFilesFromEvent: gU().func,
      onFileDialogCancel: gU().func,
      onFileDialogOpen: gU().func,
      useFsAccessApi: gU().bool,
      autoFocus: gU().bool,
      onDragEnter: gU().func,
      onDragLeave: gU().func,
      onDragOver: gU().func,
      onDrop: gU().func,
      onDropAccepted: gU().func,
      onDropRejected: gU().func,
      onError: gU().func,
      validator: gU().func
    };
    var Wu = {
      UH: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Ku() {
      var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        uU = nu(nu({}, ou), UU),
        FU = uU.accept,
        aU = uU.disabled,
        gU = uU.getFilesFromEvent,
        pU = uU.maxSize,
        nU = uU.minSize,
        NU = uU.multiple,
        dU = uU.maxFiles,
        AU = uU.onDragEnter,
        oU = uU.onDragLeave,
        WU = uU.onDragOver,
        KU = uU.onDrop,
        xU = uU.onDropAccepted,
        LU = uU.onDropRejected,
        eU = uU.onFileDialogCancel,
        bU = uU.onFileDialogOpen,
        qU = uU.useFsAccessApi,
        CU = uU.autoFocus,
        vU = uU.preventDropOnDocument,
        iU = uU.noClick,
        sU = uU.noKeyboard,
        GU = uU.noDrag,
        PU = uU.noDragEventsBubbling,
        hU = uU.onError,
        yU = uU.validator,
        SU = (0, tU.useMemo)((function() {
          return function(UU) {
            if (lU(UU)) return Object.entries(UU).reduce((function(UU, uU) {
              var FU = JU(uU, 2),
                tU = FU[0],
                aU = FU[1];
              return [].concat(EU(UU), [tU], EU(aU))
            }), []).filter((function(UU) {
              return wU(UU) || YU(UU)
            })).join(",")
          }(FU)
        }), [FU]),
        ZU = (0, tU.useMemo)((function() {
          return function(UU) {
            return lU(UU) ? [{
              description: "Files",
              accept: Object.entries(UU).filter((function(UU) {
                var uU = JU(UU, 2),
                  FU = uU[0],
                  tU = uU[1],
                  aU = !0;
                return wU(FU) || (console.warn('Skipped "'.concat(FU, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), aU = !1), Array.isArray(tU) && tU.every(YU) || (console.warn('Skipped "'.concat(FU, '" because an invalid file extension was provided.')), aU = !1), aU
              })).reduce((function(UU, uU) {
                var FU = JU(uU, 2),
                  tU = FU[0],
                  aU = FU[1];
                return cU(cU({}, UU), {}, zU({}, tU, aU))
              }), {})
            }] : UU
          }(FU)
        }), [FU]),
        jU = (0, tU.useMemo)((function() {
          return "function" === typeof bU ? bU : Lu
        }), [bU]),
        QU = (0, tU.useMemo)((function() {
          return "function" === typeof eU ? eU : Lu
        }), [eU]),
        rU = (0, tU.useRef)(null),
        IU = (0, tU.useRef)(null),
        kU = tu((0, tU.useReducer)(xu, Wu), 2),
        BU = kU[0],
        MU = kU[1],
        VU = BU.UH,
        DU = BU.isFileDialogActive,
        au = (0, tU.useRef)("undefined" !== typeof window && window.isSecureContext && qU && "showOpenFilePicker" in window),
        gu = function() {
          !au.current && DU && setTimeout((function() {
            IU.current && (IU.current.files.length || (MU({
              type: "closeDialog"
            }), QU()))
          }), 300)
        };
      (0, tU.useEffect)((function() {
        return window.addEventListener("focus", gu, !1),
          function() {
            window.removeEventListener("focus", gu, !1)
          }
      }), [IU, DU, QU, au]);
      var pu = (0, tU.useRef)([]),
        Au = function(UU) {
          rU.current && rU.current.contains(UU.target) || (UU.preventDefault(), pu.current = [])
        };
      (0, tU.useEffect)((function() {
        return vU && (document.addEventListener("dragover", HU, !1), document.addEventListener("drop", Au, !1)),
          function() {
            vU && (document.removeEventListener("dragover", HU), document.removeEventListener("drop", Au))
          }
      }), [rU, vU]), (0, tU.useEffect)((function() {
        return !aU && CU && rU.current && rU.current.focus(),
          function() {}
      }), [rU, CU, aU]);
      var Ku = (0, tU.useCallback)((function(UU) {
          hU ? hU(UU) : console.error(UU)
        }), [hU]),
        eu = (0, tU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), zu(UU), pu.current = [].concat(Fu(pu.current), [UU.target]), TU(UU) && Promise.resolve(gU(UU)).then((function(uU) {
            if (!OU(UU) || PU) {
              var FU = uU.length,
                tU = FU > 0 && function(UU) {
                  var uU = UU.files,
                    FU = UU.accept,
                    tU = UU.minSize,
                    aU = UU.maxSize,
                    gU = UU.multiple,
                    pU = UU.maxFiles,
                    nU = UU.validator;
                  return !(!gU && uU.length > 1 || gU && pU >= 1 && uU.length > pU) && uU.every((function(UU) {
                    var uU = JU(RU(UU, FU), 1)[0],
                      gU = JU(fU(UU, tU, aU), 1)[0],
                      pU = nU ? nU(UU) : null;
                    return uU && gU && !pU
                  }))
                }({
                  files: uU,
                  accept: SU,
                  minSize: nU,
                  maxSize: pU,
                  multiple: NU,
                  maxFiles: dU,
                  validator: yU
                });
              MU({
                isDragAccept: tU,
                isDragReject: FU > 0 && !tU,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), AU && AU(UU)
            }
          })).catch((function(UU) {
            return Ku(UU)
          }))
        }), [gU, AU, Ku, PU, SU, nU, pU, NU, dU, yU]),
        bu = (0, tU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), zu(UU);
          var uU = TU(UU);
          if (uU && UU.dataTransfer) try {
            UU.dataTransfer.dropEffect = "copy"
          } catch (FU) {}
          return uU && WU && WU(UU), !1
        }), [WU, PU]),
        qu = (0, tU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), zu(UU);
          var uU = pu.current.filter((function(UU) {
              return rU.current && rU.current.contains(UU)
            })),
            FU = uU.indexOf(UU.target); - 1 !== FU && uU.splice(FU, 1), pu.current = uU, uU.length > 0 || (MU({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), TU(UU) && oU && oU(UU))
        }), [rU, oU, PU]),
        Cu = (0, tU.useCallback)((function(UU, uU) {
          var FU = [],
            tU = [];
          UU.forEach((function(UU) {
            var uU = tu(RU(UU, SU), 2),
              aU = uU[0],
              gU = uU[1],
              NU = tu(fU(UU, nU, pU), 2),
              dU = NU[0],
              AU = NU[1],
              oU = yU ? yU(UU) : null;
            if (aU && dU && !oU) FU.push(UU);
            else {
              var WU = [gU, AU];
              oU && (WU = WU.concat(oU)), tU.push({
                file: UU,
                errors: WU.filter((function(UU) {
                  return UU
                }))
              })
            }
          })), (!NU && FU.length > 1 || NU && dU >= 1 && FU.length > dU) && (FU.forEach((function(UU) {
            tU.push({
              file: UU,
              errors: [XU]
            })
          })), FU.splice(0)), MU({
            acceptedFiles: FU,
            fileRejections: tU,
            type: "setFiles"
          }), KU && KU(FU, tU, uU), tU.length > 0 && LU && LU(tU, uU), FU.length > 0 && xU && xU(FU, uU)
        }), [MU, NU, SU, nU, pU, dU, KU, xU, LU, yU]),
        vu = (0, tU.useCallback)((function(UU) {
          UU.preventDefault(), UU.persist(), zu(UU), pu.current = [], TU(UU) && Promise.resolve(gU(UU)).then((function(uU) {
            OU(UU) && !PU || Cu(uU, UU)
          })).catch((function(UU) {
            return Ku(UU)
          })), MU({
            type: "reset"
          })
        }), [gU, Cu, Ku, PU]),
        iu = (0, tU.useCallback)((function() {
          if (au.current) {
            MU({
              type: "openDialog"
            }), jU();
            var UU = {
              multiple: NU,
              types: ZU
            };
            window.showOpenFilePicker(UU).then((function(UU) {
              return gU(UU)
            })).then((function(UU) {
              Cu(UU, null), MU({
                type: "closeDialog"
              })
            })).catch((function(UU) {
              var uU;
              (uU = UU) instanceof DOMException && ("AbortError" === uU.name || uU.code === uU.ABORT_ERR) ? (QU(UU), MU({
                type: "closeDialog"
              })) : ! function(UU) {
                return UU instanceof DOMException && ("SecurityError" === UU.name || UU.code === UU.SECURITY_ERR)
              }(UU) ? Ku(UU) : (au.current = !1, IU.current ? (IU.current.value = null, IU.current.click()) : Ku(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else IU.current && (MU({
            type: "openDialog"
          }), jU(), IU.current.value = null, IU.current.click())
        }), [MU, jU, QU, qU, Cu, Ku, ZU, NU]),
        su = (0, tU.useCallback)((function(UU) {
          rU.current && rU.current.isEqualNode(UU.target) && (" " !== UU.key && "Enter" !== UU.key && 32 !== UU.keyCode && 13 !== UU.keyCode || (UU.preventDefault(), iu()))
        }), [rU, iu]),
        Gu = (0, tU.useCallback)((function() {
          MU({
            type: "focus"
          })
        }), []),
        Pu = (0, tU.useCallback)((function() {
          MU({
            type: "blur"
          })
        }), []),
        hu = (0, tU.useCallback)((function() {
          iU || (! function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(UU) {
              return -1 !== UU.indexOf("MSIE") || -1 !== UU.indexOf("Trident/")
            }(UU) || function(UU) {
              return -1 !== UU.indexOf("Edge/")
            }(UU)
          }() ? iu() : setTimeout(iu, 0))
        }), [iU, iu]),
        Eu = function(UU) {
          return aU ? null : UU
        },
        yu = function(UU) {
          return sU ? null : Eu(UU)
        },
        cu = function(UU) {
          return GU ? null : Eu(UU)
        },
        zu = function(UU) {
          PU && UU.stopPropagation()
        },
        Ju = (0, tU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              uU = UU.refKey,
              FU = void 0 === uU ? "ref" : uU,
              tU = UU.role,
              gU = UU.onKeyDown,
              pU = UU.onFocus,
              nU = UU.onBlur,
              NU = UU.onClick,
              dU = UU.onDragEnter,
              AU = UU.onDragOver,
              oU = UU.onDragLeave,
              WU = UU.onDrop,
              KU = du(UU, Uu);
            return nu(nu(Nu({
              onKeyDown: yu(mU(gU, su)),
              onFocus: yu(mU(pU, Gu)),
              onBlur: yu(mU(nU, Pu)),
              onClick: Eu(mU(NU, hu)),
              onDragEnter: cu(mU(dU, eu)),
              onDragOver: cu(mU(AU, bu)),
              onDragLeave: cu(mU(oU, qu)),
              onDrop: cu(mU(WU, vu)),
              role: "string" === typeof tU && "" !== tU ? tU : "presentation"
            }, FU, rU), aU || sU ? {} : {
              tabIndex: 0
            }), KU)
          }
        }), [rU, su, Gu, Pu, hu, eu, bu, qu, vu, sU, GU, aU]),
        Su = (0, tU.useCallback)((function(UU) {
          UU.stopPropagation()
        }), []),
        Zu = (0, tU.useMemo)((function() {
          return function() {
            var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              uU = UU.refKey,
              FU = void 0 === uU ? "ref" : uU,
              tU = UU.onChange,
              aU = UU.onClick,
              gU = du(UU, uu);
            return nu(nu({}, Nu({
              accept: SU,
              multiple: NU,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Eu(mU(tU, vu)),
              onClick: Eu(mU(aU, Su)),
              tabIndex: -1
            }, FU, IU)), gU)
          }
        }), [IU, FU, NU, vu, aU]);
      return nu(nu({}, BU), {}, {
        UH: VU && !aU,
        getRootProps: Ju,
        getInputProps: Zu,
        rootRef: rU,
        inputRef: IU,
        open: Eu(iu)
      })
    }

    function xu(UU, uU) {
      switch (uU.type) {
        case "focus":
          return nu(nu({}, UU), {}, {
            UH: !0
          });
        case "blur":
          return nu(nu({}, UU), {}, {
            UH: !1
          });
        case "openDialog":
          return nu(nu({}, Wu), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return nu(nu({}, UU), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return nu(nu({}, UU), {}, {
            isDragActive: uU.isDragActive,
            isDragAccept: uU.isDragAccept,
            isDragReject: uU.isDragReject
          });
        case "setFiles":
          return nu(nu({}, UU), {}, {
            acceptedFiles: uU.acceptedFiles,
            fileRejections: uU.fileRejections
          });
        case "reset":
          return nu({}, Wu);
        default:
          return UU
      }
    }

    function Lu() {}
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);