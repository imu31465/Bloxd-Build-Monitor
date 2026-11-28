export const id = 128;
export const ids = [128];
export const modules = {
  5986: (JJ, ZJ) => {
    ZJ.c = function(JJ, ZJ) {
      if (JJ && ZJ) {
        var cJ = Array.isArray(ZJ) ? ZJ : ZJ.split(","),
          eJ = JJ.name || "",
          sJ = (JJ.type || "").toLowerCase(),
          nJ = sJ.replace(/\/.*$/, "");
        return cJ.some((function(JJ) {
          var ZJ = JJ.trim().toLowerCase();
          return "." === ZJ.charAt(0) ? eJ.toLowerCase().endsWith(ZJ) : ZJ.endsWith("/*") ? nJ === ZJ.replace(/\/.*$/, "") : sJ === ZJ
        }))
      }
      return !0
    }
  },
  5965: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => RZ
    });
    var eJ = cJ(45),
      sJ = cJ(5974),
      nJ = cJ.n(sJ);

    function WJ(JJ, ZJ, cJ, eJ) {
      return new(cJ || (cJ = Promise))((function(sJ, nJ) {
        function WJ(JJ) {
          try {
            xJ(eJ.next(JJ))
          } catch (ZJ) {
            nJ(ZJ)
          }
        }

        function PJ(JJ) {
          try {
            xJ(eJ.throw(JJ))
          } catch (ZJ) {
            nJ(ZJ)
          }
        }

        function xJ(JJ) {
          var ZJ;
          JJ.done ? sJ(JJ.value) : (ZJ = JJ.value, ZJ instanceof cJ ? ZJ : new cJ((function(JJ) {
            JJ(ZJ)
          }))).then(WJ, PJ)
        }
        xJ((eJ = eJ.apply(JJ, ZJ || [])).next())
      }))
    }

    function PJ(JJ, ZJ) {
      var cJ, eJ, sJ, nJ, WJ = {
        label: 0,
        sent: function() {
          if (1 & sJ[0]) throw sJ[1];
          return sJ[1]
        },
        trys: [],
        ops: []
      };
      return nJ = {
        next: PJ(0),
        throw: PJ(1),
        return: PJ(2)
      }, "function" === typeof Symbol && (nJ[Symbol.iterator] = function() {
        return this
      }), nJ;

      function PJ(PJ) {
        return function(xJ) {
          return function(PJ) {
            if (cJ) throw new TypeError("Generator is already executing.");
            for (; nJ && (nJ = 0, PJ[0] && (WJ = 0)), WJ;) try {
              if (cJ = 1, eJ && (sJ = 2 & PJ[0] ? eJ.return : PJ[0] ? eJ.throw || ((sJ = eJ.return) && sJ.call(eJ), 0) : eJ.next) && !(sJ = sJ.call(eJ, PJ[1])).done) return sJ;
              switch (eJ = 0, sJ && (PJ = [2 & PJ[0], sJ.value]), PJ[0]) {
                case 0:
                case 1:
                  sJ = PJ;
                  break;
                case 4:
                  return WJ.label++, {
                    value: PJ[1],
                    done: !1
                  };
                case 5:
                  WJ.label++, eJ = PJ[1], PJ = [0];
                  continue;
                case 7:
                  PJ = WJ.ops.pop(), WJ.trys.pop();
                  continue;
                default:
                  if (!(sJ = (sJ = WJ.trys).length > 0 && sJ[sJ.length - 1]) && (6 === PJ[0] || 2 === PJ[0])) {
                    WJ = 0;
                    continue
                  }
                  if (3 === PJ[0] && (!sJ || PJ[1] > sJ[0] && PJ[1] < sJ[3])) {
                    WJ.label = PJ[1];
                    break
                  }
                  if (6 === PJ[0] && WJ.label < sJ[1]) {
                    WJ.label = sJ[1], sJ = PJ;
                    break
                  }
                  if (sJ && WJ.label < sJ[2]) {
                    WJ.label = sJ[2], WJ.ops.push(PJ);
                    break
                  }
                  sJ[2] && WJ.ops.pop(), WJ.trys.pop();
                  continue
              }
              PJ = ZJ.call(JJ, WJ)
            } catch (xJ) {
              PJ = [6, xJ], eJ = 0
            } finally {
              cJ = sJ = 0
            }
            if (5 & PJ[0]) throw PJ[1];
            return {
              value: PJ[0] ? PJ[1] : void 0,
              done: !0
            }
          }([PJ, xJ])
        }
      }
    }
    Object.create;

    function xJ(JJ, ZJ) {
      var cJ = "function" === typeof Symbol && JJ[Symbol.iterator];
      if (!cJ) return JJ;
      var eJ, sJ, nJ = cJ.call(JJ),
        WJ = [];
      try {
        for (;
          (void 0 === ZJ || ZJ-- > 0) && !(eJ = nJ.next()).done;) WJ.push(eJ.value)
      } catch (PJ) {
        sJ = {
          error: PJ
        }
      } finally {
        try {
          eJ && !eJ.done && (cJ = nJ.return) && cJ.call(nJ)
        } finally {
          if (sJ) throw sJ.error
        }
      }
      return WJ
    }

    function FJ(JJ, ZJ, cJ) {
      if (cJ || 2 === arguments.length)
        for (var eJ, sJ = 0, nJ = ZJ.length; sJ < nJ; sJ++) !eJ && sJ in ZJ || (eJ || (eJ = Array.prototype.slice.call(ZJ, 0, sJ)), eJ[sJ] = ZJ[sJ]);
      return JJ.concat(eJ || Array.prototype.slice.call(ZJ))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var iJ = new Map([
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
      ["HW", "application/vnd.ms-outlook"]
    ]);

    function hJ(JJ, ZJ) {
      var cJ = function(JJ) {
        var ZJ = JJ.name;
        if (ZJ && -1 !== ZJ.lastIndexOf(".") && !JJ.type) {
          var cJ = ZJ.split(".").pop().toLowerCase(),
            eJ = iJ.get(cJ);
          eJ && Object.defineProperty(JJ, "type", {
            value: eJ,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return JJ
      }(JJ);
      if ("string" !== typeof cJ.path) {
        var eJ = JJ.webkitRelativePath;
        Object.defineProperty(cJ, "path", {
          value: "string" === typeof ZJ ? ZJ : "string" === typeof eJ && eJ.length > 0 ? eJ : JJ.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return cJ
    }
    var SJ = [".DS_Store", "Thumbs.db"];

    function RJ(JJ) {
      return "object" === typeof JJ && null !== JJ
    }

    function CJ(JJ) {
      return qJ(JJ.target.files).map((function(JJ) {
        return hJ(JJ)
      }))
    }

    function tJ(JJ) {
      return WJ(this, void 0, void 0, (function() {
        return PJ(this, (function(ZJ) {
          switch (ZJ.label) {
            case 0:
              return [4, Promise.all(JJ.map((function(JJ) {
                return JJ.getFile()
              })))];
            case 1:
              return [2, ZJ.sent().map((function(JJ) {
                return hJ(JJ)
              }))]
          }
        }))
      }))
    }

    function gJ(JJ, ZJ) {
      return WJ(this, void 0, void 0, (function() {
        var cJ;
        return PJ(this, (function(eJ) {
          switch (eJ.label) {
            case 0:
              return JJ.items ? (cJ = qJ(JJ.items).filter((function(JJ) {
                return "file" === JJ.kind
              })), "drop" !== ZJ ? [2, cJ] : [4, Promise.all(cJ.map(jJ))]) : [3, 2];
            case 1:
              return [2, pJ(IJ(eJ.sent()))];
            case 2:
              return [2, pJ(qJ(JJ.files).map((function(JJ) {
                return hJ(JJ)
              })))]
          }
        }))
      }))
    }

    function pJ(JJ) {
      return JJ.filter((function(JJ) {
        return -1 === SJ.indexOf(JJ.name)
      }))
    }

    function qJ(JJ) {
      if (null === JJ) return [];
      for (var ZJ = [], cJ = 0; cJ < JJ.length; cJ++) {
        var eJ = JJ[cJ];
        ZJ.push(eJ)
      }
      return ZJ
    }

    function jJ(JJ) {
      if ("function" !== typeof JJ.webkitGetAsEntry) return wJ(JJ);
      var ZJ = JJ.webkitGetAsEntry();
      return ZJ && ZJ.isDirectory ? AJ(ZJ) : wJ(JJ)
    }

    function IJ(JJ) {
      return JJ.reduce((function(JJ, ZJ) {
        return FJ(FJ([], xJ(JJ), !1), xJ(Array.isArray(ZJ) ? IJ(ZJ) : [ZJ]), !1)
      }), [])
    }

    function wJ(JJ) {
      var ZJ = JJ.getAsFile();
      if (!ZJ) return Promise.reject("".concat(JJ, " is not a File"));
      var cJ = hJ(ZJ);
      return Promise.resolve(cJ)
    }

    function LJ(JJ) {
      return WJ(this, void 0, void 0, (function() {
        return PJ(this, (function(ZJ) {
          return [2, JJ.isDirectory ? AJ(JJ) : bJ(JJ)]
        }))
      }))
    }

    function AJ(JJ) {
      var ZJ = JJ.createReader();
      return new Promise((function(JJ, cJ) {
        var eJ = [];
        ! function sJ() {
          var nJ = this;
          ZJ.readEntries((function(ZJ) {
            return WJ(nJ, void 0, void 0, (function() {
              var nJ, WJ, xJ;
              return PJ(this, (function(PJ) {
                switch (PJ.label) {
                  case 0:
                    if (ZJ.length) return [3, 5];
                    PJ.label = 1;
                  case 1:
                    return PJ.trys.push([1, 3, , 4]), [4, Promise.all(eJ)];
                  case 2:
                    return nJ = PJ.sent(), JJ(nJ), [3, 4];
                  case 3:
                    return WJ = PJ.sent(), cJ(WJ), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    xJ = Promise.all(ZJ.map(LJ)), eJ.push(xJ), sJ(), PJ.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(JJ) {
            cJ(JJ)
          }))
        }()
      }))
    }

    function bJ(JJ) {
      return WJ(this, void 0, void 0, (function() {
        return PJ(this, (function(ZJ) {
          return [2, new Promise((function(ZJ, cJ) {
            JJ.file((function(cJ) {
              var eJ = hJ(cJ, JJ.fullPath);
              ZJ(eJ)
            }), (function(JJ) {
              cJ(JJ)
            }))
          }))]
        }))
      }))
    }
    var EJ = cJ(5986);

    function HJ(JJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return GJ(JJ)
      }(JJ) || function(JJ) {
        if ("undefined" !== typeof Symbol && null != JJ[Symbol.iterator] || null != JJ["@@iterator"]) return Array.from(JJ)
      }(JJ) || VJ(JJ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aJ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function vJ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? aJ(Object(cJ), !0).forEach((function(ZJ) {
          zJ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : aJ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }

    function zJ(JJ, ZJ, cJ) {
      return ZJ in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function QJ(JJ, ZJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return JJ
      }(JJ) || function(JJ, ZJ) {
        var cJ = null == JJ ? null : "undefined" !== typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
        if (null == cJ) return;
        var eJ, sJ, nJ = [],
          WJ = !0,
          PJ = !1;
        try {
          for (cJ = cJ.call(JJ); !(WJ = (eJ = cJ.next()).done) && (nJ.push(eJ.value), !ZJ || nJ.length !== ZJ); WJ = !0);
        } catch (xJ) {
          PJ = !0, sJ = xJ
        } finally {
          try {
            WJ || null == cJ.return || cJ.return()
          } finally {
            if (PJ) throw sJ
          }
        }
        return nJ
      }(JJ, ZJ) || VJ(JJ, ZJ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VJ(JJ, ZJ) {
      if (JJ) {
        if ("string" === typeof JJ) return GJ(JJ, ZJ);
        var cJ = Object.prototype.toString.call(JJ).slice(8, -1);
        return "Object" === cJ && JJ.constructor && (cJ = JJ.constructor.name), "Map" === cJ || "Set" === cJ ? Array.from(JJ) : "Arguments" === cJ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(cJ) ? GJ(JJ, ZJ) : void 0
      }
    }

    function GJ(JJ, ZJ) {
      (null == ZJ || ZJ > JJ.length) && (ZJ = JJ.length);
      for (var cJ = 0, eJ = new Array(ZJ); cJ < ZJ; cJ++) eJ[cJ] = JJ[cJ];
      return eJ
    }
    var kJ = "file-invalid-type",
      dJ = "file-too-large",
      MJ = "file-too-small",
      YJ = "too-many-files",
      uJ = function(JJ) {
        JJ = Array.isArray(JJ) && 1 === JJ.length ? JJ[0] : JJ;
        var ZJ = Array.isArray(JJ) ? "one of ".concat(JJ.join(", ")) : JJ;
        return {
          code: kJ,
          message: "File type must be ".concat(ZJ)
        }
      },
      OJ = function(JJ) {
        return {
          code: dJ,
          message: "File is larger than ".concat(JJ, " ").concat(1 === JJ ? "byte" : "bytes")
        }
      },
      KJ = function(JJ) {
        return {
          code: MJ,
          message: "File is smaller than ".concat(JJ, " ").concat(1 === JJ ? "byte" : "bytes")
        }
      },
      lJ = {
        code: YJ,
        message: "Too many files"
      };

    function NJ(JJ, ZJ) {
      var cJ = "application/x-moz-file" === JJ.type || (0, EJ.c)(JJ, ZJ);
      return [cJ, cJ ? null : uJ(ZJ)]
    }

    function yJ(JJ, ZJ, cJ) {
      if (DJ(JJ.size))
        if (DJ(ZJ) && DJ(cJ)) {
          if (JJ.size > cJ) return [!1, OJ(cJ)];
          if (JJ.size < ZJ) return [!1, KJ(ZJ)]
        } else {
          if (DJ(ZJ) && JJ.size < ZJ) return [!1, KJ(ZJ)];
          if (DJ(cJ) && JJ.size > cJ) return [!1, OJ(cJ)]
        } return [!0, null]
    }

    function DJ(JJ) {
      return void 0 !== JJ && null !== JJ
    }

    function BJ(JJ) {
      return "function" === typeof JJ.isPropagationStopped ? JJ.isPropagationStopped() : "undefined" !== typeof JJ.cancelBubble && JJ.cancelBubble
    }

    function rJ(JJ) {
      return JJ.dataTransfer ? Array.prototype.some.call(JJ.dataTransfer.types, (function(JJ) {
        return "Files" === JJ || "application/x-moz-file" === JJ
      })) : !!JJ.target && !!JJ.target.files
    }

    function mJ(JJ) {
      JJ.preventDefault()
    }

    function fJ() {
      for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
      return function(JJ) {
        for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
        return ZJ.some((function(ZJ) {
          return !BJ(JJ) && ZJ && ZJ.apply(void 0, [JJ].concat(eJ)), BJ(JJ)
        }))
      }
    }

    function XJ(JJ) {
      return "audio/*" === JJ || "video/*" === JJ || "image/*" === JJ || "text/*" === JJ || /\w+\/[-+.\w]+/g.test(JJ)
    }

    function UJ(JJ) {
      return /^.*\.[\w]+$/.test(JJ)
    }
    var TJ = ["children"],
      oJ = ["open"],
      JZ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      ZZ = ["refKey", "onChange", "onClick"];

    function cZ(JJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return nZ(JJ)
      }(JJ) || function(JJ) {
        if ("undefined" !== typeof Symbol && null != JJ[Symbol.iterator] || null != JJ["@@iterator"]) return Array.from(JJ)
      }(JJ) || sZ(JJ) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eZ(JJ, ZJ) {
      return function(JJ) {
        if (Array.isArray(JJ)) return JJ
      }(JJ) || function(JJ, ZJ) {
        var cJ = null == JJ ? null : "undefined" !== typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
        if (null == cJ) return;
        var eJ, sJ, nJ = [],
          WJ = !0,
          PJ = !1;
        try {
          for (cJ = cJ.call(JJ); !(WJ = (eJ = cJ.next()).done) && (nJ.push(eJ.value), !ZJ || nJ.length !== ZJ); WJ = !0);
        } catch (xJ) {
          PJ = !0, sJ = xJ
        } finally {
          try {
            WJ || null == cJ.return || cJ.return()
          } finally {
            if (PJ) throw sJ
          }
        }
        return nJ
      }(JJ, ZJ) || sZ(JJ, ZJ) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sZ(JJ, ZJ) {
      if (JJ) {
        if ("string" === typeof JJ) return nZ(JJ, ZJ);
        var cJ = Object.prototype.toString.call(JJ).slice(8, -1);
        return "Object" === cJ && JJ.constructor && (cJ = JJ.constructor.name), "Map" === cJ || "Set" === cJ ? Array.from(JJ) : "Arguments" === cJ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(cJ) ? nZ(JJ, ZJ) : void 0
      }
    }

    function nZ(JJ, ZJ) {
      (null == ZJ || ZJ > JJ.length) && (ZJ = JJ.length);
      for (var cJ = 0, eJ = new Array(ZJ); cJ < ZJ; cJ++) eJ[cJ] = JJ[cJ];
      return eJ
    }

    function WZ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function PZ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? WZ(Object(cJ), !0).forEach((function(ZJ) {
          xZ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : WZ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }

    function xZ(JJ, ZJ, cJ) {
      return ZJ in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function FZ(JJ, ZJ) {
      if (null == JJ) return {};
      var cJ, eJ, sJ = function(JJ, ZJ) {
        if (null == JJ) return {};
        var cJ, eJ, sJ = {},
          nJ = Object.keys(JJ);
        for (eJ = 0; eJ < nJ.length; eJ++) cJ = nJ[eJ], ZJ.indexOf(cJ) >= 0 || (sJ[cJ] = JJ[cJ]);
        return sJ
      }(JJ, ZJ);
      if (Object.getOwnPropertySymbols) {
        var nJ = Object.getOwnPropertySymbols(JJ);
        for (eJ = 0; eJ < nJ.length; eJ++) cJ = nJ[eJ], ZJ.indexOf(cJ) >= 0 || Object.prototype.propertyIsEnumerable.call(JJ, cJ) && (sJ[cJ] = JJ[cJ])
      }
      return sJ
    }
    var iZ = (0, eJ.forwardRef)((function(JJ, ZJ) {
      var cJ = JJ.children,
        sJ = RZ(FZ(JJ, TJ)),
        nJ = sJ.open,
        WJ = FZ(sJ, oJ);
      return (0, eJ.useImperativeHandle)(ZJ, (function() {
        return {
          open: nJ
        }
      }), [nJ]), eJ.createElement(eJ.Fragment, null, cJ(PZ(PZ({}, WJ), {}, {
        open: nJ
      })))
    }));
    iZ.displayName = "Dropzone";
    var hZ = {
      disabled: !1,
      getFilesFromEvent: function(JJ) {
        return WJ(this, void 0, void 0, (function() {
          return PJ(this, (function(ZJ) {
            return RJ(JJ) && RJ(JJ.dataTransfer) ? [2, gJ(JJ.dataTransfer, JJ.type)] : function(JJ) {
              return RJ(JJ) && RJ(JJ.target)
            }(JJ) ? [2, CJ(JJ)] : Array.isArray(JJ) && JJ.every((function(JJ) {
              return "getFile" in JJ && "function" === typeof JJ.getFile
            })) ? [2, tJ(JJ)] : [2, []]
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
    iZ.defaultProps = hZ, iZ.propTypes = {
      children: nJ().func,
      accept: nJ().objectOf(nJ().arrayOf(nJ().string)),
      multiple: nJ().bool,
      preventDropOnDocument: nJ().bool,
      noClick: nJ().bool,
      noKeyboard: nJ().bool,
      noDrag: nJ().bool,
      noDragEventsBubbling: nJ().bool,
      minSize: nJ().number,
      maxSize: nJ().number,
      maxFiles: nJ().number,
      disabled: nJ().bool,
      getFilesFromEvent: nJ().func,
      onFileDialogCancel: nJ().func,
      onFileDialogOpen: nJ().func,
      useFsAccessApi: nJ().bool,
      autoFocus: nJ().bool,
      onDragEnter: nJ().func,
      onDragLeave: nJ().func,
      onDragOver: nJ().func,
      onDrop: nJ().func,
      onDropAccepted: nJ().func,
      onDropRejected: nJ().func,
      onError: nJ().func,
      validator: nJ().func
    };
    var SZ = {
      QG: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function RZ() {
      var JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ZJ = PZ(PZ({}, hZ), JJ),
        cJ = ZJ.accept,
        sJ = ZJ.disabled,
        nJ = ZJ.getFilesFromEvent,
        WJ = ZJ.maxSize,
        PJ = ZJ.minSize,
        xJ = ZJ.multiple,
        FJ = ZJ.maxFiles,
        iJ = ZJ.onDragEnter,
        hJ = ZJ.onDragLeave,
        SJ = ZJ.onDragOver,
        RJ = ZJ.onDrop,
        CJ = ZJ.onDropAccepted,
        tJ = ZJ.onDropRejected,
        gJ = ZJ.onFileDialogCancel,
        pJ = ZJ.onFileDialogOpen,
        qJ = ZJ.useFsAccessApi,
        jJ = ZJ.autoFocus,
        IJ = ZJ.preventDropOnDocument,
        wJ = ZJ.noClick,
        LJ = ZJ.noKeyboard,
        AJ = ZJ.noDrag,
        bJ = ZJ.noDragEventsBubbling,
        EJ = ZJ.onError,
        aJ = ZJ.validator,
        VJ = (0, eJ.useMemo)((function() {
          return function(JJ) {
            if (DJ(JJ)) return Object.entries(JJ).reduce((function(JJ, ZJ) {
              var cJ = QJ(ZJ, 2),
                eJ = cJ[0],
                sJ = cJ[1];
              return [].concat(HJ(JJ), [eJ], HJ(sJ))
            }), []).filter((function(JJ) {
              return XJ(JJ) || UJ(JJ)
            })).join(",")
          }(cJ)
        }), [cJ]),
        GJ = (0, eJ.useMemo)((function() {
          return function(JJ) {
            return DJ(JJ) ? [{
              description: "Files",
              accept: Object.entries(JJ).filter((function(JJ) {
                var ZJ = QJ(JJ, 2),
                  cJ = ZJ[0],
                  eJ = ZJ[1],
                  sJ = !0;
                return XJ(cJ) || (console.warn('Skipped "'.concat(cJ, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), sJ = !1), Array.isArray(eJ) && eJ.every(UJ) || (console.warn('Skipped "'.concat(cJ, '" because an invalid file extension was provided.')), sJ = !1), sJ
              })).reduce((function(JJ, ZJ) {
                var cJ = QJ(ZJ, 2),
                  eJ = cJ[0],
                  sJ = cJ[1];
                return vJ(vJ({}, JJ), {}, zJ({}, eJ, sJ))
              }), {})
            }] : JJ
          }(cJ)
        }), [cJ]),
        kJ = (0, eJ.useMemo)((function() {
          return "function" === typeof pJ ? pJ : tZ
        }), [pJ]),
        dJ = (0, eJ.useMemo)((function() {
          return "function" === typeof gJ ? gJ : tZ
        }), [gJ]),
        MJ = (0, eJ.useRef)(null),
        YJ = (0, eJ.useRef)(null),
        uJ = eZ((0, eJ.useReducer)(CZ, SZ), 2),
        OJ = uJ[0],
        KJ = uJ[1],
        TJ = OJ.QG,
        oJ = OJ.isFileDialogActive,
        sZ = (0, eJ.useRef)("undefined" !== typeof window && window.isSecureContext && qJ && "showOpenFilePicker" in window),
        nZ = function() {
          !sZ.current && oJ && setTimeout((function() {
            YJ.current && (YJ.current.files.length || (KJ({
              type: "closeDialog"
            }), dJ()))
          }), 300)
        };
      (0, eJ.useEffect)((function() {
        return window.addEventListener("focus", nZ, !1),
          function() {
            window.removeEventListener("focus", nZ, !1)
          }
      }), [YJ, oJ, dJ, sZ]);
      var WZ = (0, eJ.useRef)([]),
        iZ = function(JJ) {
          MJ.current && MJ.current.contains(JJ.target) || (JJ.preventDefault(), WZ.current = [])
        };
      (0, eJ.useEffect)((function() {
        return IJ && (document.addEventListener("dragover", mJ, !1), document.addEventListener("drop", iZ, !1)),
          function() {
            IJ && (document.removeEventListener("dragover", mJ), document.removeEventListener("drop", iZ))
          }
      }), [MJ, IJ]), (0, eJ.useEffect)((function() {
        return !sJ && jJ && MJ.current && MJ.current.focus(),
          function() {}
      }), [MJ, jJ, sJ]);
      var RZ = (0, eJ.useCallback)((function(JJ) {
          EJ ? EJ(JJ) : console.error(JJ)
        }), [EJ]),
        gZ = (0, eJ.useCallback)((function(JJ) {
          JJ.preventDefault(), JJ.persist(), zZ(JJ), WZ.current = [].concat(cZ(WZ.current), [JJ.target]), rJ(JJ) && Promise.resolve(nJ(JJ)).then((function(ZJ) {
            if (!BJ(JJ) || bJ) {
              var cJ = ZJ.length,
                eJ = cJ > 0 && function(JJ) {
                  var ZJ = JJ.files,
                    cJ = JJ.accept,
                    eJ = JJ.minSize,
                    sJ = JJ.maxSize,
                    nJ = JJ.multiple,
                    WJ = JJ.maxFiles,
                    PJ = JJ.validator;
                  return !(!nJ && ZJ.length > 1 || nJ && WJ >= 1 && ZJ.length > WJ) && ZJ.every((function(JJ) {
                    var ZJ = QJ(NJ(JJ, cJ), 1)[0],
                      nJ = QJ(yJ(JJ, eJ, sJ), 1)[0],
                      WJ = PJ ? PJ(JJ) : null;
                    return ZJ && nJ && !WJ
                  }))
                }({
                  files: ZJ,
                  accept: VJ,
                  minSize: PJ,
                  maxSize: WJ,
                  multiple: xJ,
                  maxFiles: FJ,
                  validator: aJ
                });
              KJ({
                isDragAccept: eJ,
                isDragReject: cJ > 0 && !eJ,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), iJ && iJ(JJ)
            }
          })).catch((function(JJ) {
            return RZ(JJ)
          }))
        }), [nJ, iJ, RZ, bJ, VJ, PJ, WJ, xJ, FJ, aJ]),
        pZ = (0, eJ.useCallback)((function(JJ) {
          JJ.preventDefault(), JJ.persist(), zZ(JJ);
          var ZJ = rJ(JJ);
          if (ZJ && JJ.dataTransfer) try {
            JJ.dataTransfer.dropEffect = "copy"
          } catch (cJ) {}
          return ZJ && SJ && SJ(JJ), !1
        }), [SJ, bJ]),
        qZ = (0, eJ.useCallback)((function(JJ) {
          JJ.preventDefault(), JJ.persist(), zZ(JJ);
          var ZJ = WZ.current.filter((function(JJ) {
              return MJ.current && MJ.current.contains(JJ)
            })),
            cJ = ZJ.indexOf(JJ.target); - 1 !== cJ && ZJ.splice(cJ, 1), WZ.current = ZJ, ZJ.length > 0 || (KJ({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), rJ(JJ) && hJ && hJ(JJ))
        }), [MJ, hJ, bJ]),
        jZ = (0, eJ.useCallback)((function(JJ, ZJ) {
          var cJ = [],
            eJ = [];
          JJ.forEach((function(JJ) {
            var ZJ = eZ(NJ(JJ, VJ), 2),
              sJ = ZJ[0],
              nJ = ZJ[1],
              xJ = eZ(yJ(JJ, PJ, WJ), 2),
              FJ = xJ[0],
              iJ = xJ[1],
              hJ = aJ ? aJ(JJ) : null;
            if (sJ && FJ && !hJ) cJ.push(JJ);
            else {
              var SJ = [nJ, iJ];
              hJ && (SJ = SJ.concat(hJ)), eJ.push({
                file: JJ,
                errors: SJ.filter((function(JJ) {
                  return JJ
                }))
              })
            }
          })), (!xJ && cJ.length > 1 || xJ && FJ >= 1 && cJ.length > FJ) && (cJ.forEach((function(JJ) {
            eJ.push({
              file: JJ,
              errors: [lJ]
            })
          })), cJ.splice(0)), KJ({
            acceptedFiles: cJ,
            fileRejections: eJ,
            type: "setFiles"
          }), RJ && RJ(cJ, eJ, ZJ), eJ.length > 0 && tJ && tJ(eJ, ZJ), cJ.length > 0 && CJ && CJ(cJ, ZJ)
        }), [KJ, xJ, VJ, PJ, WJ, FJ, RJ, CJ, tJ, aJ]),
        IZ = (0, eJ.useCallback)((function(JJ) {
          JJ.preventDefault(), JJ.persist(), zZ(JJ), WZ.current = [], rJ(JJ) && Promise.resolve(nJ(JJ)).then((function(ZJ) {
            BJ(JJ) && !bJ || jZ(ZJ, JJ)
          })).catch((function(JJ) {
            return RZ(JJ)
          })), KJ({
            type: "reset"
          })
        }), [nJ, jZ, RZ, bJ]),
        wZ = (0, eJ.useCallback)((function() {
          if (sZ.current) {
            KJ({
              type: "openDialog"
            }), kJ();
            var JJ = {
              multiple: xJ,
              types: GJ
            };
            window.showOpenFilePicker(JJ).then((function(JJ) {
              return nJ(JJ)
            })).then((function(JJ) {
              jZ(JJ, null), KJ({
                type: "closeDialog"
              })
            })).catch((function(JJ) {
              var ZJ;
              (ZJ = JJ) instanceof DOMException && ("AbortError" === ZJ.name || ZJ.code === ZJ.ABORT_ERR) ? (dJ(JJ), KJ({
                type: "closeDialog"
              })) : ! function(JJ) {
                return JJ instanceof DOMException && ("SecurityError" === JJ.name || JJ.code === JJ.SECURITY_ERR)
              }(JJ) ? RZ(JJ) : (sZ.current = !1, YJ.current ? (YJ.current.value = null, YJ.current.click()) : RZ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else YJ.current && (KJ({
            type: "openDialog"
          }), kJ(), YJ.current.value = null, YJ.current.click())
        }), [KJ, kJ, dJ, qJ, jZ, RZ, GJ, xJ]),
        LZ = (0, eJ.useCallback)((function(JJ) {
          MJ.current && MJ.current.isEqualNode(JJ.target) && (" " !== JJ.key && "Enter" !== JJ.key && 32 !== JJ.keyCode && 13 !== JJ.keyCode || (JJ.preventDefault(), wZ()))
        }), [MJ, wZ]),
        AZ = (0, eJ.useCallback)((function() {
          KJ({
            type: "focus"
          })
        }), []),
        bZ = (0, eJ.useCallback)((function() {
          KJ({
            type: "blur"
          })
        }), []),
        EZ = (0, eJ.useCallback)((function() {
          wJ || (! function() {
            var JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(JJ) {
              return -1 !== JJ.indexOf("MSIE") || -1 !== JJ.indexOf("Trident/")
            }(JJ) || function(JJ) {
              return -1 !== JJ.indexOf("Edge/")
            }(JJ)
          }() ? wZ() : setTimeout(wZ, 0))
        }), [wJ, wZ]),
        HZ = function(JJ) {
          return sJ ? null : JJ
        },
        aZ = function(JJ) {
          return LJ ? null : HZ(JJ)
        },
        vZ = function(JJ) {
          return AJ ? null : HZ(JJ)
        },
        zZ = function(JJ) {
          bJ && JJ.stopPropagation()
        },
        QZ = (0, eJ.useMemo)((function() {
          return function() {
            var JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ZJ = JJ.refKey,
              cJ = void 0 === ZJ ? "ref" : ZJ,
              eJ = JJ.role,
              nJ = JJ.onKeyDown,
              WJ = JJ.onFocus,
              PJ = JJ.onBlur,
              xJ = JJ.onClick,
              FJ = JJ.onDragEnter,
              iJ = JJ.onDragOver,
              hJ = JJ.onDragLeave,
              SJ = JJ.onDrop,
              RJ = FZ(JJ, JZ);
            return PZ(PZ(xZ({
              onKeyDown: aZ(fJ(nJ, LZ)),
              onFocus: aZ(fJ(WJ, AZ)),
              onBlur: aZ(fJ(PJ, bZ)),
              onClick: HZ(fJ(xJ, EZ)),
              onDragEnter: vZ(fJ(FJ, gZ)),
              onDragOver: vZ(fJ(iJ, pZ)),
              onDragLeave: vZ(fJ(hJ, qZ)),
              onDrop: vZ(fJ(SJ, IZ)),
              role: "string" === typeof eJ && "" !== eJ ? eJ : "presentation"
            }, cJ, MJ), sJ || LJ ? {} : {
              tabIndex: 0
            }), RJ)
          }
        }), [MJ, LZ, AZ, bZ, EZ, gZ, pZ, qZ, IZ, LJ, AJ, sJ]),
        VZ = (0, eJ.useCallback)((function(JJ) {
          JJ.stopPropagation()
        }), []),
        GZ = (0, eJ.useMemo)((function() {
          return function() {
            var JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ZJ = JJ.refKey,
              cJ = void 0 === ZJ ? "ref" : ZJ,
              eJ = JJ.onChange,
              sJ = JJ.onClick,
              nJ = FZ(JJ, ZZ);
            return PZ(PZ({}, xZ({
              accept: VJ,
              multiple: xJ,
              type: "file",
              style: {
                display: "none"
              },
              onChange: HZ(fJ(eJ, IZ)),
              onClick: HZ(fJ(sJ, VZ)),
              tabIndex: -1
            }, cJ, YJ)), nJ)
          }
        }), [YJ, cJ, xJ, IZ, sJ]);
      return PZ(PZ({}, OJ), {}, {
        QG: TJ && !sJ,
        getRootProps: QZ,
        getInputProps: GZ,
        rootRef: MJ,
        inputRef: YJ,
        open: HZ(wZ)
      })
    }

    function CZ(JJ, ZJ) {
      switch (ZJ.type) {
        case "focus":
          return PZ(PZ({}, JJ), {}, {
            QG: !0
          });
        case "blur":
          return PZ(PZ({}, JJ), {}, {
            QG: !1
          });
        case "openDialog":
          return PZ(PZ({}, SZ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return PZ(PZ({}, JJ), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return PZ(PZ({}, JJ), {}, {
            isDragActive: ZJ.isDragActive,
            isDragAccept: ZJ.isDragAccept,
            isDragReject: ZJ.isDragReject
          });
        case "setFiles":
          return PZ(PZ({}, JJ), {}, {
            acceptedFiles: ZJ.acceptedFiles,
            fileRejections: ZJ.fileRejections
          });
        case "reset":
          return PZ({}, SZ);
        default:
          return JJ
      }
    }

    function tZ() {}
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);