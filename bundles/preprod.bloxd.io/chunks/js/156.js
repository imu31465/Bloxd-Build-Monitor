export const id = 156;
export const ids = [156];
export const modules = {
  8053: (II, JI) => {
    JI.c = function(II, JI) {
      if (II && JI) {
        var iI = Array.isArray(JI) ? JI : JI.split(","),
          pI = II.name || "",
          rI = (II.type || "").toLowerCase(),
          mI = rI.replace(/\/.*$/, "");
        return iI.some((function(II) {
          var JI = II.trim().toLowerCase();
          return "." === JI.charAt(0) ? pI.toLowerCase().endsWith(JI) : JI.endsWith("/*") ? mI === JI.replace(/\/.*$/, "") : rI === JI
        }))
      }
      return !0
    }
  },
  8028: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eJ
    });
    var pI = iI(66),
      rI = iI(8036),
      mI = iI.n(rI);

    function EI(II, JI, iI, pI) {
      return new(iI || (iI = Promise))((function(rI, mI) {
        function EI(II) {
          try {
            wI(pI.next(II))
          } catch (JI) {
            mI(JI)
          }
        }

        function gI(II) {
          try {
            wI(pI.throw(II))
          } catch (JI) {
            mI(JI)
          }
        }

        function wI(II) {
          var JI;
          II.done ? rI(II.value) : (JI = II.value, JI instanceof iI ? JI : new iI((function(II) {
            II(JI)
          }))).then(EI, gI)
        }
        wI((pI = pI.apply(II, JI || [])).next())
      }))
    }

    function gI(II, JI) {
      var iI, pI, rI, mI, EI = {
        label: 0,
        sent: function() {
          if (1 & rI[0]) throw rI[1];
          return rI[1]
        },
        trys: [],
        ops: []
      };
      return mI = {
        next: gI(0),
        throw: gI(1),
        return: gI(2)
      }, "function" === typeof Symbol && (mI[Symbol.iterator] = function() {
        return this
      }), mI;

      function gI(gI) {
        return function(wI) {
          return function(gI) {
            if (iI) throw new TypeError("Generator is already executing.");
            for (; mI && (mI = 0, gI[0] && (EI = 0)), EI;) try {
              if (iI = 1, pI && (rI = 2 & gI[0] ? pI.return : gI[0] ? pI.throw || ((rI = pI.return) && rI.call(pI), 0) : pI.next) && !(rI = rI.call(pI, gI[1])).done) return rI;
              switch (pI = 0, rI && (gI = [2 & gI[0], rI.value]), gI[0]) {
                case 0:
                case 1:
                  rI = gI;
                  break;
                case 4:
                  return EI.label++, {
                    value: gI[1],
                    done: !1
                  };
                case 5:
                  EI.label++, pI = gI[1], gI = [0];
                  continue;
                case 7:
                  gI = EI.ops.pop(), EI.trys.pop();
                  continue;
                default:
                  if (!(rI = (rI = EI.trys).length > 0 && rI[rI.length - 1]) && (6 === gI[0] || 2 === gI[0])) {
                    EI = 0;
                    continue
                  }
                  if (3 === gI[0] && (!rI || gI[1] > rI[0] && gI[1] < rI[3])) {
                    EI.label = gI[1];
                    break
                  }
                  if (6 === gI[0] && EI.label < rI[1]) {
                    EI.label = rI[1], rI = gI;
                    break
                  }
                  if (rI && EI.label < rI[2]) {
                    EI.label = rI[2], EI.ops.push(gI);
                    break
                  }
                  rI[2] && EI.ops.pop(), EI.trys.pop();
                  continue
              }
              gI = JI.call(II, EI)
            } catch (wI) {
              gI = [6, wI], pI = 0
            } finally {
              iI = rI = 0
            }
            if (5 & gI[0]) throw gI[1];
            return {
              value: gI[0] ? gI[1] : void 0,
              done: !0
            }
          }([gI, wI])
        }
      }
    }
    Object.create;

    function wI(II, JI) {
      var iI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!iI) return II;
      var pI, rI, mI = iI.call(II),
        EI = [];
      try {
        for (;
          (void 0 === JI || JI-- > 0) && !(pI = mI.next()).done;) EI.push(pI.value)
      } catch (gI) {
        rI = {
          error: gI
        }
      } finally {
        try {
          pI && !pI.done && (iI = mI.return) && iI.call(mI)
        } finally {
          if (rI) throw rI.error
        }
      }
      return EI
    }

    function MI(II, JI, iI) {
      if (iI || 2 === arguments.length)
        for (var pI, rI = 0, mI = JI.length; rI < mI; rI++) !pI && rI in JI || (pI || (pI = Array.prototype.slice.call(JI, 0, rI)), pI[rI] = JI[rI]);
      return II.concat(pI || Array.prototype.slice.call(JI))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var uI = new Map([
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
      ["ME", "application/vnd.ms-outlook"]
    ]);

    function xI(II, JI) {
      var iI = function(II) {
        var JI = II.name;
        if (JI && -1 !== JI.lastIndexOf(".") && !II.type) {
          var iI = JI.split(".").pop().toLowerCase(),
            pI = uI.get(iI);
          pI && Object.defineProperty(II, "type", {
            value: pI,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return II
      }(II);
      if ("string" !== typeof iI.path) {
        var pI = II.webkitRelativePath;
        Object.defineProperty(iI, "path", {
          value: "string" === typeof JI ? JI : "string" === typeof pI && pI.length > 0 ? pI : II.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return iI
    }
    var kI = [".DS_Store", "Thumbs.db"];

    function eI(II) {
      return "object" === typeof II && null !== II
    }

    function PI(II) {
      return HI(II.target.files).map((function(II) {
        return xI(II)
      }))
    }

    function DI(II) {
      return EI(this, void 0, void 0, (function() {
        return gI(this, (function(JI) {
          switch (JI.label) {
            case 0:
              return [4, Promise.all(II.map((function(II) {
                return II.getFile()
              })))];
            case 1:
              return [2, JI.sent().map((function(II) {
                return xI(II)
              }))]
          }
        }))
      }))
    }

    function LI(II, JI) {
      return EI(this, void 0, void 0, (function() {
        var iI;
        return gI(this, (function(pI) {
          switch (pI.label) {
            case 0:
              return II.items ? (iI = HI(II.items).filter((function(II) {
                return "file" === II.kind
              })), "drop" !== JI ? [2, iI] : [4, Promise.all(iI.map(qI))]) : [3, 2];
            case 1:
              return [2, XI(hI(pI.sent()))];
            case 2:
              return [2, XI(HI(II.files).map((function(II) {
                return xI(II)
              })))]
          }
        }))
      }))
    }

    function XI(II) {
      return II.filter((function(II) {
        return -1 === kI.indexOf(II.name)
      }))
    }

    function HI(II) {
      if (null === II) return [];
      for (var JI = [], iI = 0; iI < II.length; iI++) {
        var pI = II[iI];
        JI.push(pI)
      }
      return JI
    }

    function qI(II) {
      if ("function" !== typeof II.webkitGetAsEntry) return ZI(II);
      var JI = II.webkitGetAsEntry();
      return JI && JI.isDirectory ? yI(JI) : ZI(II)
    }

    function hI(II) {
      return II.reduce((function(II, JI) {
        return MI(MI([], wI(II), !1), wI(Array.isArray(JI) ? hI(JI) : [JI]), !1)
      }), [])
    }

    function ZI(II) {
      var JI = II.getAsFile();
      if (!JI) return Promise.reject("".concat(II, " is not a File"));
      var iI = xI(JI);
      return Promise.resolve(iI)
    }

    function KI(II) {
      return EI(this, void 0, void 0, (function() {
        return gI(this, (function(JI) {
          return [2, II.isDirectory ? yI(II) : cI(II)]
        }))
      }))
    }

    function yI(II) {
      var JI = II.createReader();
      return new Promise((function(II, iI) {
        var pI = [];
        ! function rI() {
          var mI = this;
          JI.readEntries((function(JI) {
            return EI(mI, void 0, void 0, (function() {
              var mI, EI, wI;
              return gI(this, (function(gI) {
                switch (gI.label) {
                  case 0:
                    if (JI.length) return [3, 5];
                    gI.label = 1;
                  case 1:
                    return gI.trys.push([1, 3, , 4]), [4, Promise.all(pI)];
                  case 2:
                    return mI = gI.sent(), II(mI), [3, 4];
                  case 3:
                    return EI = gI.sent(), iI(EI), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    wI = Promise.all(JI.map(KI)), pI.push(wI), rI(), gI.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(II) {
            iI(II)
          }))
        }()
      }))
    }

    function cI(II) {
      return EI(this, void 0, void 0, (function() {
        return gI(this, (function(JI) {
          return [2, new Promise((function(JI, iI) {
            II.file((function(iI) {
              var pI = xI(iI, II.fullPath);
              JI(pI)
            }), (function(II) {
              iI(II)
            }))
          }))]
        }))
      }))
    }
    var nI = iI(8053);

    function CI(II) {
      return function(II) {
        if (Array.isArray(II)) return WI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || bI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FI(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function NI(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? FI(Object(iI), !0).forEach((function(JI) {
          AI(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : FI(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }

    function AI(II, JI, iI) {
      return JI in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function VI(II, JI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, JI) {
        var iI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == iI) return;
        var pI, rI, mI = [],
          EI = !0,
          gI = !1;
        try {
          for (iI = iI.call(II); !(EI = (pI = iI.next()).done) && (mI.push(pI.value), !JI || mI.length !== JI); EI = !0);
        } catch (wI) {
          gI = !0, rI = wI
        } finally {
          try {
            EI || null == iI.return || iI.return()
          } finally {
            if (gI) throw rI
          }
        }
        return mI
      }(II, JI) || bI(II, JI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bI(II, JI) {
      if (II) {
        if ("string" === typeof II) return WI(II, JI);
        var iI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? WI(II, JI) : void 0
      }
    }

    function WI(II, JI) {
      (null == JI || JI > II.length) && (JI = II.length);
      for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
      return pI
    }
    var GI = "file-invalid-type",
      jI = "file-too-large",
      oI = "file-too-small",
      fI = "too-many-files",
      sI = function(II) {
        II = Array.isArray(II) && 1 === II.length ? II[0] : II;
        var JI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
        return {
          code: GI,
          message: "File type must be ".concat(JI)
        }
      },
      tI = function(II) {
        return {
          code: jI,
          message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      SI = function(II) {
        return {
          code: oI,
          message: "File is smaller than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
        }
      },
      TI = {
        code: fI,
        message: "Too many files"
      };

    function dI(II, JI) {
      var iI = "application/x-moz-file" === II.type || (0, nI.c)(II, JI);
      return [iI, iI ? null : sI(JI)]
    }

    function aI(II, JI, iI) {
      if (OI(II.size))
        if (OI(JI) && OI(iI)) {
          if (II.size > iI) return [!1, tI(iI)];
          if (II.size < JI) return [!1, SI(JI)]
        } else {
          if (OI(JI) && II.size < JI) return [!1, SI(JI)];
          if (OI(iI) && II.size > iI) return [!1, tI(iI)]
        } return [!0, null]
    }

    function OI(II) {
      return void 0 !== II && null !== II
    }

    function YI(II) {
      return "function" === typeof II.isPropagationStopped ? II.isPropagationStopped() : "undefined" !== typeof II.cancelBubble && II.cancelBubble
    }

    function RI(II) {
      return II.dataTransfer ? Array.prototype.some.call(II.dataTransfer.types, (function(II) {
        return "Files" === II || "application/x-moz-file" === II
      })) : !!II.target && !!II.target.files
    }

    function QI(II) {
      II.preventDefault()
    }

    function UI() {
      for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
      return function(II) {
        for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
        return JI.some((function(JI) {
          return !YI(II) && JI && JI.apply(void 0, [II].concat(pI)), YI(II)
        }))
      }
    }

    function lI(II) {
      return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
    }

    function vI(II) {
      return /^.*\.[\w]+$/.test(II)
    }
    var zI = ["children"],
      BI = ["open"],
      IJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      JJ = ["refKey", "onChange", "onClick"];

    function iJ(II) {
      return function(II) {
        if (Array.isArray(II)) return mJ(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || rJ(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pJ(II, JI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, JI) {
        var iI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null == iI) return;
        var pI, rI, mI = [],
          EI = !0,
          gI = !1;
        try {
          for (iI = iI.call(II); !(EI = (pI = iI.next()).done) && (mI.push(pI.value), !JI || mI.length !== JI); EI = !0);
        } catch (wI) {
          gI = !0, rI = wI
        } finally {
          try {
            EI || null == iI.return || iI.return()
          } finally {
            if (gI) throw rI
          }
        }
        return mI
      }(II, JI) || rJ(II, JI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rJ(II, JI) {
      if (II) {
        if ("string" === typeof II) return mJ(II, JI);
        var iI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === iI && II.constructor && (iI = II.constructor.name), "Map" === iI || "Set" === iI ? Array.from(II) : "Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI) ? mJ(II, JI) : void 0
      }
    }

    function mJ(II, JI) {
      (null == JI || JI > II.length) && (JI = II.length);
      for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
      return pI
    }

    function EJ(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function gJ(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? EJ(Object(iI), !0).forEach((function(JI) {
          wJ(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : EJ(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }

    function wJ(II, JI, iI) {
      return JI in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function MJ(II, JI) {
      if (null == II) return {};
      var iI, pI, rI = function(II, JI) {
        if (null == II) return {};
        var iI, pI, rI = {},
          mI = Object.keys(II);
        for (pI = 0; pI < mI.length; pI++) iI = mI[pI], JI.indexOf(iI) >= 0 || (rI[iI] = II[iI]);
        return rI
      }(II, JI);
      if (Object.getOwnPropertySymbols) {
        var mI = Object.getOwnPropertySymbols(II);
        for (pI = 0; pI < mI.length; pI++) iI = mI[pI], JI.indexOf(iI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, iI) && (rI[iI] = II[iI])
      }
      return rI
    }
    var uJ = (0, pI.forwardRef)((function(II, JI) {
      var iI = II.children,
        rI = eJ(MJ(II, zI)),
        mI = rI.open,
        EI = MJ(rI, BI);
      return (0, pI.useImperativeHandle)(JI, (function() {
        return {
          open: mI
        }
      }), [mI]), pI.createElement(pI.Fragment, null, iI(gJ(gJ({}, EI), {}, {
        open: mI
      })))
    }));
    uJ.displayName = "Dropzone";
    var xJ = {
      disabled: !1,
      getFilesFromEvent: function(II) {
        return EI(this, void 0, void 0, (function() {
          return gI(this, (function(JI) {
            return eI(II) && eI(II.dataTransfer) ? [2, LI(II.dataTransfer, II.type)] : function(II) {
              return eI(II) && eI(II.target)
            }(II) ? [2, PI(II)] : Array.isArray(II) && II.every((function(II) {
              return "getFile" in II && "function" === typeof II.getFile
            })) ? [2, DI(II)] : [2, []]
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
    uJ.defaultProps = xJ, uJ.propTypes = {
      children: mI().func,
      accept: mI().objectOf(mI().arrayOf(mI().string)),
      multiple: mI().bool,
      preventDropOnDocument: mI().bool,
      noClick: mI().bool,
      noKeyboard: mI().bool,
      noDrag: mI().bool,
      noDragEventsBubbling: mI().bool,
      minSize: mI().number,
      maxSize: mI().number,
      maxFiles: mI().number,
      disabled: mI().bool,
      getFilesFromEvent: mI().func,
      onFileDialogCancel: mI().func,
      onFileDialogOpen: mI().func,
      useFsAccessApi: mI().bool,
      autoFocus: mI().bool,
      onDragEnter: mI().func,
      onDragLeave: mI().func,
      onDragOver: mI().func,
      onDrop: mI().func,
      onDropAccepted: mI().func,
      onDropRejected: mI().func,
      onError: mI().func,
      validator: mI().func
    };
    var kJ = {
      rC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function eJ() {
      var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JI = gJ(gJ({}, xJ), II),
        iI = JI.accept,
        rI = JI.disabled,
        mI = JI.getFilesFromEvent,
        EI = JI.maxSize,
        gI = JI.minSize,
        wI = JI.multiple,
        MI = JI.maxFiles,
        uI = JI.onDragEnter,
        xI = JI.onDragLeave,
        kI = JI.onDragOver,
        eI = JI.onDrop,
        PI = JI.onDropAccepted,
        DI = JI.onDropRejected,
        LI = JI.onFileDialogCancel,
        XI = JI.onFileDialogOpen,
        HI = JI.useFsAccessApi,
        qI = JI.autoFocus,
        hI = JI.preventDropOnDocument,
        ZI = JI.noClick,
        KI = JI.noKeyboard,
        yI = JI.noDrag,
        cI = JI.noDragEventsBubbling,
        nI = JI.onError,
        FI = JI.validator,
        bI = (0, pI.useMemo)((function() {
          return function(II) {
            if (OI(II)) return Object.entries(II).reduce((function(II, JI) {
              var iI = VI(JI, 2),
                pI = iI[0],
                rI = iI[1];
              return [].concat(CI(II), [pI], CI(rI))
            }), []).filter((function(II) {
              return lI(II) || vI(II)
            })).join(",")
          }(iI)
        }), [iI]),
        WI = (0, pI.useMemo)((function() {
          return function(II) {
            return OI(II) ? [{
              description: "Files",
              accept: Object.entries(II).filter((function(II) {
                var JI = VI(II, 2),
                  iI = JI[0],
                  pI = JI[1],
                  rI = !0;
                return lI(iI) || (console.warn('Skipped "'.concat(iI, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), rI = !1), Array.isArray(pI) && pI.every(vI) || (console.warn('Skipped "'.concat(iI, '" because an invalid file extension was provided.')), rI = !1), rI
              })).reduce((function(II, JI) {
                var iI = VI(JI, 2),
                  pI = iI[0],
                  rI = iI[1];
                return NI(NI({}, II), {}, AI({}, pI, rI))
              }), {})
            }] : II
          }(iI)
        }), [iI]),
        GI = (0, pI.useMemo)((function() {
          return "function" === typeof XI ? XI : DJ
        }), [XI]),
        jI = (0, pI.useMemo)((function() {
          return "function" === typeof LI ? LI : DJ
        }), [LI]),
        oI = (0, pI.useRef)(null),
        fI = (0, pI.useRef)(null),
        sI = pJ((0, pI.useReducer)(PJ, kJ), 2),
        tI = sI[0],
        SI = sI[1],
        zI = tI.rC,
        BI = tI.isFileDialogActive,
        rJ = (0, pI.useRef)("undefined" !== typeof window && window.isSecureContext && HI && "showOpenFilePicker" in window),
        mJ = function() {
          !rJ.current && BI && setTimeout((function() {
            fI.current && (fI.current.files.length || (SI({
              type: "closeDialog"
            }), jI()))
          }), 300)
        };
      (0, pI.useEffect)((function() {
        return window.addEventListener("focus", mJ, !1),
          function() {
            window.removeEventListener("focus", mJ, !1)
          }
      }), [fI, BI, jI, rJ]);
      var EJ = (0, pI.useRef)([]),
        uJ = function(II) {
          oI.current && oI.current.contains(II.target) || (II.preventDefault(), EJ.current = [])
        };
      (0, pI.useEffect)((function() {
        return hI && (document.addEventListener("dragover", QI, !1), document.addEventListener("drop", uJ, !1)),
          function() {
            hI && (document.removeEventListener("dragover", QI), document.removeEventListener("drop", uJ))
          }
      }), [oI, hI]), (0, pI.useEffect)((function() {
        return !rI && qI && oI.current && oI.current.focus(),
          function() {}
      }), [oI, qI, rI]);
      var eJ = (0, pI.useCallback)((function(II) {
          nI ? nI(II) : console.error(II)
        }), [nI]),
        LJ = (0, pI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), AJ(II), EJ.current = [].concat(iJ(EJ.current), [II.target]), RI(II) && Promise.resolve(mI(II)).then((function(JI) {
            if (!YI(II) || cI) {
              var iI = JI.length,
                pI = iI > 0 && function(II) {
                  var JI = II.files,
                    iI = II.accept,
                    pI = II.minSize,
                    rI = II.maxSize,
                    mI = II.multiple,
                    EI = II.maxFiles,
                    gI = II.validator;
                  return !(!mI && JI.length > 1 || mI && EI >= 1 && JI.length > EI) && JI.every((function(II) {
                    var JI = VI(dI(II, iI), 1)[0],
                      mI = VI(aI(II, pI, rI), 1)[0],
                      EI = gI ? gI(II) : null;
                    return JI && mI && !EI
                  }))
                }({
                  files: JI,
                  accept: bI,
                  minSize: gI,
                  maxSize: EI,
                  multiple: wI,
                  maxFiles: MI,
                  validator: FI
                });
              SI({
                isDragAccept: pI,
                isDragReject: iI > 0 && !pI,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), uI && uI(II)
            }
          })).catch((function(II) {
            return eJ(II)
          }))
        }), [mI, uI, eJ, cI, bI, gI, EI, wI, MI, FI]),
        XJ = (0, pI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), AJ(II);
          var JI = RI(II);
          if (JI && II.dataTransfer) try {
            II.dataTransfer.dropEffect = "copy"
          } catch (iI) {}
          return JI && kI && kI(II), !1
        }), [kI, cI]),
        HJ = (0, pI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), AJ(II);
          var JI = EJ.current.filter((function(II) {
              return oI.current && oI.current.contains(II)
            })),
            iI = JI.indexOf(II.target); - 1 !== iI && JI.splice(iI, 1), EJ.current = JI, JI.length > 0 || (SI({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), RI(II) && xI && xI(II))
        }), [oI, xI, cI]),
        qJ = (0, pI.useCallback)((function(II, JI) {
          var iI = [],
            pI = [];
          II.forEach((function(II) {
            var JI = pJ(dI(II, bI), 2),
              rI = JI[0],
              mI = JI[1],
              wI = pJ(aI(II, gI, EI), 2),
              MI = wI[0],
              uI = wI[1],
              xI = FI ? FI(II) : null;
            if (rI && MI && !xI) iI.push(II);
            else {
              var kI = [mI, uI];
              xI && (kI = kI.concat(xI)), pI.push({
                file: II,
                errors: kI.filter((function(II) {
                  return II
                }))
              })
            }
          })), (!wI && iI.length > 1 || wI && MI >= 1 && iI.length > MI) && (iI.forEach((function(II) {
            pI.push({
              file: II,
              errors: [TI]
            })
          })), iI.splice(0)), SI({
            acceptedFiles: iI,
            fileRejections: pI,
            type: "setFiles"
          }), eI && eI(iI, pI, JI), pI.length > 0 && DI && DI(pI, JI), iI.length > 0 && PI && PI(iI, JI)
        }), [SI, wI, bI, gI, EI, MI, eI, PI, DI, FI]),
        hJ = (0, pI.useCallback)((function(II) {
          II.preventDefault(), II.persist(), AJ(II), EJ.current = [], RI(II) && Promise.resolve(mI(II)).then((function(JI) {
            YI(II) && !cI || qJ(JI, II)
          })).catch((function(II) {
            return eJ(II)
          })), SI({
            type: "reset"
          })
        }), [mI, qJ, eJ, cI]),
        ZJ = (0, pI.useCallback)((function() {
          if (rJ.current) {
            SI({
              type: "openDialog"
            }), GI();
            var II = {
              multiple: wI,
              types: WI
            };
            window.showOpenFilePicker(II).then((function(II) {
              return mI(II)
            })).then((function(II) {
              qJ(II, null), SI({
                type: "closeDialog"
              })
            })).catch((function(II) {
              var JI;
              (JI = II) instanceof DOMException && ("AbortError" === JI.name || JI.code === JI.ABORT_ERR) ? (jI(II), SI({
                type: "closeDialog"
              })) : ! function(II) {
                return II instanceof DOMException && ("SecurityError" === II.name || II.code === II.SECURITY_ERR)
              }(II) ? eJ(II) : (rJ.current = !1, fI.current ? (fI.current.value = null, fI.current.click()) : eJ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else fI.current && (SI({
            type: "openDialog"
          }), GI(), fI.current.value = null, fI.current.click())
        }), [SI, GI, jI, HI, qJ, eJ, WI, wI]),
        KJ = (0, pI.useCallback)((function(II) {
          oI.current && oI.current.isEqualNode(II.target) && (" " !== II.key && "Enter" !== II.key && 32 !== II.keyCode && 13 !== II.keyCode || (II.preventDefault(), ZJ()))
        }), [oI, ZJ]),
        yJ = (0, pI.useCallback)((function() {
          SI({
            type: "focus"
          })
        }), []),
        cJ = (0, pI.useCallback)((function() {
          SI({
            type: "blur"
          })
        }), []),
        nJ = (0, pI.useCallback)((function() {
          ZI || (! function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(II) {
              return -1 !== II.indexOf("MSIE") || -1 !== II.indexOf("Trident/")
            }(II) || function(II) {
              return -1 !== II.indexOf("Edge/")
            }(II)
          }() ? ZJ() : setTimeout(ZJ, 0))
        }), [ZI, ZJ]),
        CJ = function(II) {
          return rI ? null : II
        },
        FJ = function(II) {
          return KI ? null : CJ(II)
        },
        NJ = function(II) {
          return yI ? null : CJ(II)
        },
        AJ = function(II) {
          cI && II.stopPropagation()
        },
        VJ = (0, pI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JI = II.refKey,
              iI = void 0 === JI ? "ref" : JI,
              pI = II.role,
              mI = II.onKeyDown,
              EI = II.onFocus,
              gI = II.onBlur,
              wI = II.onClick,
              MI = II.onDragEnter,
              uI = II.onDragOver,
              xI = II.onDragLeave,
              kI = II.onDrop,
              eI = MJ(II, IJ);
            return gJ(gJ(wJ({
              onKeyDown: FJ(UI(mI, KJ)),
              onFocus: FJ(UI(EI, yJ)),
              onBlur: FJ(UI(gI, cJ)),
              onClick: CJ(UI(wI, nJ)),
              onDragEnter: NJ(UI(MI, LJ)),
              onDragOver: NJ(UI(uI, XJ)),
              onDragLeave: NJ(UI(xI, HJ)),
              onDrop: NJ(UI(kI, hJ)),
              role: "string" === typeof pI && "" !== pI ? pI : "presentation"
            }, iI, oI), rI || KI ? {} : {
              tabIndex: 0
            }), eI)
          }
        }), [oI, KJ, yJ, cJ, nJ, LJ, XJ, HJ, hJ, KI, yI, rI]),
        bJ = (0, pI.useCallback)((function(II) {
          II.stopPropagation()
        }), []),
        WJ = (0, pI.useMemo)((function() {
          return function() {
            var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JI = II.refKey,
              iI = void 0 === JI ? "ref" : JI,
              pI = II.onChange,
              rI = II.onClick,
              mI = MJ(II, JJ);
            return gJ(gJ({}, wJ({
              accept: bI,
              multiple: wI,
              type: "file",
              style: {
                display: "none"
              },
              onChange: CJ(UI(pI, hJ)),
              onClick: CJ(UI(rI, bJ)),
              tabIndex: -1
            }, iI, fI)), mI)
          }
        }), [fI, iI, wI, hJ, rI]);
      return gJ(gJ({}, tI), {}, {
        rC: zI && !rI,
        getRootProps: VJ,
        getInputProps: WJ,
        rootRef: oI,
        inputRef: fI,
        open: CJ(ZJ)
      })
    }

    function PJ(II, JI) {
      switch (JI.type) {
        case "focus":
          return gJ(gJ({}, II), {}, {
            rC: !0
          });
        case "blur":
          return gJ(gJ({}, II), {}, {
            rC: !1
          });
        case "openDialog":
          return gJ(gJ({}, kJ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return gJ(gJ({}, II), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return gJ(gJ({}, II), {}, {
            isDragActive: JI.isDragActive,
            isDragAccept: JI.isDragAccept,
            isDragReject: JI.isDragReject
          });
        case "setFiles":
          return gJ(gJ({}, II), {}, {
            acceptedFiles: JI.acceptedFiles,
            fileRejections: JI.fileRejections
          });
        case "reset":
          return gJ({}, kJ);
        default:
          return II
      }
    }

    function DJ() {}
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);