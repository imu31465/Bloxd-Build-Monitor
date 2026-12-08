export const id = 135;
export const ids = [135];
export const modules = {
  7061: (PP, JP) => {
    JP.b = function(PP, JP) {
      if (PP && JP) {
        var RP = Array.isArray(JP) ? JP : JP.split(","),
          AP = PP.name || "",
          fP = (PP.type || "").toLowerCase(),
          sP = fP.replace(/\/.*$/, "");
        return RP.some((function(PP) {
          var JP = PP.trim().toLowerCase();
          return "." === JP.charAt(0) ? AP.toLowerCase().endsWith(JP) : JP.endsWith("/*") ? sP === JP.replace(/\/.*$/, "") : fP === JP
        }))
      }
      return !0
    }
  },
  7038: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => vJ
    });
    var AP = RP(71),
      fP = RP(7046),
      sP = RP.n(fP);

    function SP(PP, JP, RP, AP) {
      return new(RP || (RP = Promise))((function(fP, sP) {
        function SP(PP) {
          try {
            lP(AP.next(PP))
          } catch (JP) {
            sP(JP)
          }
        }

        function GP(PP) {
          try {
            lP(AP.throw(PP))
          } catch (JP) {
            sP(JP)
          }
        }

        function lP(PP) {
          var JP;
          PP.done ? fP(PP.value) : (JP = PP.value, JP instanceof RP ? JP : new RP((function(PP) {
            PP(JP)
          }))).then(SP, GP)
        }
        lP((AP = AP.apply(PP, JP || [])).next())
      }))
    }

    function GP(PP, JP) {
      var RP, AP, fP, sP, SP = {
        label: 0,
        sent: function() {
          if (1 & fP[0]) throw fP[1];
          return fP[1]
        },
        trys: [],
        ops: []
      };
      return sP = {
        next: GP(0),
        throw: GP(1),
        return: GP(2)
      }, "function" === typeof Symbol && (sP[Symbol.iterator] = function() {
        return this
      }), sP;

      function GP(GP) {
        return function(lP) {
          return function(GP) {
            if (RP) throw new TypeError("Generator is already executing.");
            for (; sP && (sP = 0, GP[0] && (SP = 0)), SP;) try {
              if (RP = 1, AP && (fP = 2 & GP[0] ? AP.return : GP[0] ? AP.throw || ((fP = AP.return) && fP.call(AP), 0) : AP.next) && !(fP = fP.call(AP, GP[1])).done) return fP;
              switch (AP = 0, fP && (GP = [2 & GP[0], fP.value]), GP[0]) {
                case 0:
                case 1:
                  fP = GP;
                  break;
                case 4:
                  return SP.label++, {
                    value: GP[1],
                    done: !1
                  };
                case 5:
                  SP.label++, AP = GP[1], GP = [0];
                  continue;
                case 7:
                  GP = SP.ops.pop(), SP.trys.pop();
                  continue;
                default:
                  if (!(fP = (fP = SP.trys).length > 0 && fP[fP.length - 1]) && (6 === GP[0] || 2 === GP[0])) {
                    SP = 0;
                    continue
                  }
                  if (3 === GP[0] && (!fP || GP[1] > fP[0] && GP[1] < fP[3])) {
                    SP.label = GP[1];
                    break
                  }
                  if (6 === GP[0] && SP.label < fP[1]) {
                    SP.label = fP[1], fP = GP;
                    break
                  }
                  if (fP && SP.label < fP[2]) {
                    SP.label = fP[2], SP.ops.push(GP);
                    break
                  }
                  fP[2] && SP.ops.pop(), SP.trys.pop();
                  continue
              }
              GP = JP.call(PP, SP)
            } catch (lP) {
              GP = [6, lP], AP = 0
            } finally {
              RP = fP = 0
            }
            if (5 & GP[0]) throw GP[1];
            return {
              value: GP[0] ? GP[1] : void 0,
              done: !0
            }
          }([GP, lP])
        }
      }
    }
    Object.create;

    function lP(PP, JP) {
      var RP = "function" === typeof Symbol && PP[Symbol.iterator];
      if (!RP) return PP;
      var AP, fP, sP = RP.call(PP),
        SP = [];
      try {
        for (;
          (void 0 === JP || JP-- > 0) && !(AP = sP.next()).done;) SP.push(AP.value)
      } catch (GP) {
        fP = {
          error: GP
        }
      } finally {
        try {
          AP && !AP.done && (RP = sP.return) && RP.call(sP)
        } finally {
          if (fP) throw fP.error
        }
      }
      return SP
    }

    function wP(PP, JP, RP) {
      if (RP || 2 === arguments.length)
        for (var AP, fP = 0, sP = JP.length; fP < sP; fP++) !AP && fP in JP || (AP || (AP = Array.prototype.slice.call(JP, 0, fP)), AP[fP] = JP[fP]);
      return PP.concat(AP || Array.prototype.slice.call(JP))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var IP = new Map([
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
      ["GI", "application/vnd.ms-outlook"]
    ]);

    function gP(PP, JP) {
      var RP = function(PP) {
        var JP = PP.name;
        if (JP && -1 !== JP.lastIndexOf(".") && !PP.type) {
          var RP = JP.split(".").pop().toLowerCase(),
            AP = IP.get(RP);
          AP && Object.defineProperty(PP, "type", {
            value: AP,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return PP
      }(PP);
      if ("string" !== typeof RP.path) {
        var AP = PP.webkitRelativePath;
        Object.defineProperty(RP, "path", {
          value: "string" === typeof JP ? JP : "string" === typeof AP && AP.length > 0 ? AP : PP.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return RP
    }
    var jP = [".DS_Store", "Thumbs.db"];

    function vP(PP) {
      return "object" === typeof PP && null !== PP
    }

    function yP(PP) {
      return LP(PP.target.files).map((function(PP) {
        return gP(PP)
      }))
    }

    function zP(PP) {
      return SP(this, void 0, void 0, (function() {
        return GP(this, (function(JP) {
          switch (JP.label) {
            case 0:
              return [4, Promise.all(PP.map((function(PP) {
                return PP.getFile()
              })))];
            case 1:
              return [2, JP.sent().map((function(PP) {
                return gP(PP)
              }))]
          }
        }))
      }))
    }

    function pP(PP, JP) {
      return SP(this, void 0, void 0, (function() {
        var RP;
        return GP(this, (function(AP) {
          switch (AP.label) {
            case 0:
              return PP.items ? (RP = LP(PP.items).filter((function(PP) {
                return "file" === PP.kind
              })), "drop" !== JP ? [2, RP] : [4, Promise.all(RP.map(HP))]) : [3, 2];
            case 1:
              return [2, xP(ZP(AP.sent()))];
            case 2:
              return [2, xP(LP(PP.files).map((function(PP) {
                return gP(PP)
              })))]
          }
        }))
      }))
    }

    function xP(PP) {
      return PP.filter((function(PP) {
        return -1 === jP.indexOf(PP.name)
      }))
    }

    function LP(PP) {
      if (null === PP) return [];
      for (var JP = [], RP = 0; RP < PP.length; RP++) {
        var AP = PP[RP];
        JP.push(AP)
      }
      return JP
    }

    function HP(PP) {
      if ("function" !== typeof PP.webkitGetAsEntry) return nP(PP);
      var JP = PP.webkitGetAsEntry();
      return JP && JP.isDirectory ? TP(JP) : nP(PP)
    }

    function ZP(PP) {
      return PP.reduce((function(PP, JP) {
        return wP(wP([], lP(PP), !1), lP(Array.isArray(JP) ? ZP(JP) : [JP]), !1)
      }), [])
    }

    function nP(PP) {
      var JP = PP.getAsFile();
      if (!JP) return Promise.reject("".concat(PP, " is not a File"));
      var RP = gP(JP);
      return Promise.resolve(RP)
    }

    function DP(PP) {
      return SP(this, void 0, void 0, (function() {
        return GP(this, (function(JP) {
          return [2, PP.isDirectory ? TP(PP) : hP(PP)]
        }))
      }))
    }

    function TP(PP) {
      var JP = PP.createReader();
      return new Promise((function(PP, RP) {
        var AP = [];
        ! function fP() {
          var sP = this;
          JP.readEntries((function(JP) {
            return SP(sP, void 0, void 0, (function() {
              var sP, SP, lP;
              return GP(this, (function(GP) {
                switch (GP.label) {
                  case 0:
                    if (JP.length) return [3, 5];
                    GP.label = 1;
                  case 1:
                    return GP.trys.push([1, 3, , 4]), [4, Promise.all(AP)];
                  case 2:
                    return sP = GP.sent(), PP(sP), [3, 4];
                  case 3:
                    return SP = GP.sent(), RP(SP), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    lP = Promise.all(JP.map(DP)), AP.push(lP), fP(), GP.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(PP) {
            RP(PP)
          }))
        }()
      }))
    }

    function hP(PP) {
      return SP(this, void 0, void 0, (function() {
        return GP(this, (function(JP) {
          return [2, new Promise((function(JP, RP) {
            PP.file((function(RP) {
              var AP = gP(RP, PP.fullPath);
              JP(AP)
            }), (function(PP) {
              RP(PP)
            }))
          }))]
        }))
      }))
    }
    var aP = RP(7061);

    function YP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return XP(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || rP(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function WP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? iP(Object(RP), !0).forEach((function(JP) {
          mP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : iP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function mP(PP, JP, RP) {
      return JP in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function OP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" !== typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null == RP) return;
        var AP, fP, sP = [],
          SP = !0,
          GP = !1;
        try {
          for (RP = RP.call(PP); !(SP = (AP = RP.next()).done) && (sP.push(AP.value), !JP || sP.length !== JP); SP = !0);
        } catch (lP) {
          GP = !0, fP = lP
        } finally {
          try {
            SP || null == RP.return || RP.return()
          } finally {
            if (GP) throw fP
          }
        }
        return sP
      }(PP, JP) || rP(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rP(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return XP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? XP(PP, JP) : void 0
      }
    }

    function XP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var oP = "file-invalid-type",
      NP = "file-too-large",
      cP = "file-too-small",
      FP = "too-many-files",
      kP = function(PP) {
        PP = Array.isArray(PP) && 1 === PP.length ? PP[0] : PP;
        var JP = Array.isArray(PP) ? "one of ".concat(PP.join(", ")) : PP;
        return {
          code: oP,
          message: "File type must be ".concat(JP)
        }
      },
      qP = function(PP) {
        return {
          code: NP,
          message: "File is larger than ".concat(PP, " ").concat(1 === PP ? "byte" : "bytes")
        }
      },
      eP = function(PP) {
        return {
          code: cP,
          message: "File is smaller than ".concat(PP, " ").concat(1 === PP ? "byte" : "bytes")
        }
      },
      dP = {
        code: FP,
        message: "Too many files"
      };

    function KP(PP, JP) {
      var RP = "application/x-moz-file" === PP.type || (0, aP.b)(PP, JP);
      return [RP, RP ? null : kP(JP)]
    }

    function BP(PP, JP, RP) {
      if (QP(PP.size))
        if (QP(JP) && QP(RP)) {
          if (PP.size > RP) return [!1, qP(RP)];
          if (PP.size < JP) return [!1, eP(JP)]
        } else {
          if (QP(JP) && PP.size < JP) return [!1, eP(JP)];
          if (QP(RP) && PP.size > RP) return [!1, qP(RP)]
        } return [!0, null]
    }

    function QP(PP) {
      return void 0 !== PP && null !== PP
    }

    function CP(PP) {
      return "function" === typeof PP.isPropagationStopped ? PP.isPropagationStopped() : "undefined" !== typeof PP.cancelBubble && PP.cancelBubble
    }

    function MP(PP) {
      return PP.dataTransfer ? Array.prototype.some.call(PP.dataTransfer.types, (function(PP) {
        return "Files" === PP || "application/x-moz-file" === PP
      })) : !!PP.target && !!PP.target.files
    }

    function UP(PP) {
      PP.preventDefault()
    }

    function tP() {
      for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
      return function(PP) {
        for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
        return JP.some((function(JP) {
          return !CP(PP) && JP && JP.apply(void 0, [PP].concat(AP)), CP(PP)
        }))
      }
    }

    function bP(PP) {
      return "audio/*" === PP || "video/*" === PP || "image/*" === PP || "text/*" === PP || /\w+\/[-+.\w]+/g.test(PP)
    }

    function VP(PP) {
      return /^.*\.[\w]+$/.test(PP)
    }
    var EP = ["children"],
      uP = ["open"],
      PJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      JJ = ["refKey", "onChange", "onClick"];

    function RJ(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return sJ(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || fJ(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AJ(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" !== typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null == RP) return;
        var AP, fP, sP = [],
          SP = !0,
          GP = !1;
        try {
          for (RP = RP.call(PP); !(SP = (AP = RP.next()).done) && (sP.push(AP.value), !JP || sP.length !== JP); SP = !0);
        } catch (lP) {
          GP = !0, fP = lP
        } finally {
          try {
            SP || null == RP.return || RP.return()
          } finally {
            if (GP) throw fP
          }
        }
        return sP
      }(PP, JP) || fJ(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fJ(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return sJ(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? sJ(PP, JP) : void 0
      }
    }

    function sJ(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function SJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function GJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? SJ(Object(RP), !0).forEach((function(JP) {
          lJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : SJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function lJ(PP, JP, RP) {
      return JP in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function wJ(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP, AP, fP = {},
          sP = Object.keys(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || (fP[RP] = PP[RP]);
        return fP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var IJ = (0, AP.forwardRef)((function(PP, JP) {
      var RP = PP.children,
        fP = vJ(wJ(PP, EP)),
        sP = fP.open,
        SP = wJ(fP, uP);
      return (0, AP.useImperativeHandle)(JP, (function() {
        return {
          open: sP
        }
      }), [sP]), AP.createElement(AP.Fragment, null, RP(GJ(GJ({}, SP), {}, {
        open: sP
      })))
    }));
    IJ.displayName = "Dropzone";
    var gJ = {
      disabled: !1,
      getFilesFromEvent: function(PP) {
        return SP(this, void 0, void 0, (function() {
          return GP(this, (function(JP) {
            return vP(PP) && vP(PP.dataTransfer) ? [2, pP(PP.dataTransfer, PP.type)] : function(PP) {
              return vP(PP) && vP(PP.target)
            }(PP) ? [2, yP(PP)] : Array.isArray(PP) && PP.every((function(PP) {
              return "getFile" in PP && "function" === typeof PP.getFile
            })) ? [2, zP(PP)] : [2, []]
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
    IJ.defaultProps = gJ, IJ.propTypes = {
      children: sP().func,
      accept: sP().objectOf(sP().arrayOf(sP().string)),
      multiple: sP().bool,
      preventDropOnDocument: sP().bool,
      noClick: sP().bool,
      noKeyboard: sP().bool,
      noDrag: sP().bool,
      noDragEventsBubbling: sP().bool,
      minSize: sP().number,
      maxSize: sP().number,
      maxFiles: sP().number,
      disabled: sP().bool,
      getFilesFromEvent: sP().func,
      onFileDialogCancel: sP().func,
      onFileDialogOpen: sP().func,
      useFsAccessApi: sP().bool,
      autoFocus: sP().bool,
      onDragEnter: sP().func,
      onDragLeave: sP().func,
      onDragOver: sP().func,
      onDrop: sP().func,
      onDropAccepted: sP().func,
      onDropRejected: sP().func,
      onError: sP().func,
      validator: sP().func
    };
    var jJ = {
      JY: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function vJ() {
      var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JP = GJ(GJ({}, gJ), PP),
        RP = JP.accept,
        fP = JP.disabled,
        sP = JP.getFilesFromEvent,
        SP = JP.maxSize,
        GP = JP.minSize,
        lP = JP.multiple,
        wP = JP.maxFiles,
        IP = JP.onDragEnter,
        gP = JP.onDragLeave,
        jP = JP.onDragOver,
        vP = JP.onDrop,
        yP = JP.onDropAccepted,
        zP = JP.onDropRejected,
        pP = JP.onFileDialogCancel,
        xP = JP.onFileDialogOpen,
        LP = JP.useFsAccessApi,
        HP = JP.autoFocus,
        ZP = JP.preventDropOnDocument,
        nP = JP.noClick,
        DP = JP.noKeyboard,
        TP = JP.noDrag,
        hP = JP.noDragEventsBubbling,
        aP = JP.onError,
        iP = JP.validator,
        rP = (0, AP.useMemo)((function() {
          return function(PP) {
            if (QP(PP)) return Object.entries(PP).reduce((function(PP, JP) {
              var RP = OP(JP, 2),
                AP = RP[0],
                fP = RP[1];
              return [].concat(YP(PP), [AP], YP(fP))
            }), []).filter((function(PP) {
              return bP(PP) || VP(PP)
            })).join(",")
          }(RP)
        }), [RP]),
        XP = (0, AP.useMemo)((function() {
          return function(PP) {
            return QP(PP) ? [{
              description: "Files",
              accept: Object.entries(PP).filter((function(PP) {
                var JP = OP(PP, 2),
                  RP = JP[0],
                  AP = JP[1],
                  fP = !0;
                return bP(RP) || (console.warn('Skipped "'.concat(RP, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), fP = !1), Array.isArray(AP) && AP.every(VP) || (console.warn('Skipped "'.concat(RP, '" because an invalid file extension was provided.')), fP = !1), fP
              })).reduce((function(PP, JP) {
                var RP = OP(JP, 2),
                  AP = RP[0],
                  fP = RP[1];
                return WP(WP({}, PP), {}, mP({}, AP, fP))
              }), {})
            }] : PP
          }(RP)
        }), [RP]),
        oP = (0, AP.useMemo)((function() {
          return "function" === typeof xP ? xP : zJ
        }), [xP]),
        NP = (0, AP.useMemo)((function() {
          return "function" === typeof pP ? pP : zJ
        }), [pP]),
        cP = (0, AP.useRef)(null),
        FP = (0, AP.useRef)(null),
        kP = AJ((0, AP.useReducer)(yJ, jJ), 2),
        qP = kP[0],
        eP = kP[1],
        EP = qP.JY,
        uP = qP.isFileDialogActive,
        fJ = (0, AP.useRef)("undefined" !== typeof window && window.isSecureContext && LP && "showOpenFilePicker" in window),
        sJ = function() {
          !fJ.current && uP && setTimeout((function() {
            FP.current && (FP.current.files.length || (eP({
              type: "closeDialog"
            }), NP()))
          }), 300)
        };
      (0, AP.useEffect)((function() {
        return window.addEventListener("focus", sJ, !1),
          function() {
            window.removeEventListener("focus", sJ, !1)
          }
      }), [FP, uP, NP, fJ]);
      var SJ = (0, AP.useRef)([]),
        IJ = function(PP) {
          cP.current && cP.current.contains(PP.target) || (PP.preventDefault(), SJ.current = [])
        };
      (0, AP.useEffect)((function() {
        return ZP && (document.addEventListener("dragover", UP, !1), document.addEventListener("drop", IJ, !1)),
          function() {
            ZP && (document.removeEventListener("dragover", UP), document.removeEventListener("drop", IJ))
          }
      }), [cP, ZP]), (0, AP.useEffect)((function() {
        return !fP && HP && cP.current && cP.current.focus(),
          function() {}
      }), [cP, HP, fP]);
      var vJ = (0, AP.useCallback)((function(PP) {
          aP ? aP(PP) : console.error(PP)
        }), [aP]),
        pJ = (0, AP.useCallback)((function(PP) {
          PP.preventDefault(), PP.persist(), mJ(PP), SJ.current = [].concat(RJ(SJ.current), [PP.target]), MP(PP) && Promise.resolve(sP(PP)).then((function(JP) {
            if (!CP(PP) || hP) {
              var RP = JP.length,
                AP = RP > 0 && function(PP) {
                  var JP = PP.files,
                    RP = PP.accept,
                    AP = PP.minSize,
                    fP = PP.maxSize,
                    sP = PP.multiple,
                    SP = PP.maxFiles,
                    GP = PP.validator;
                  return !(!sP && JP.length > 1 || sP && SP >= 1 && JP.length > SP) && JP.every((function(PP) {
                    var JP = OP(KP(PP, RP), 1)[0],
                      sP = OP(BP(PP, AP, fP), 1)[0],
                      SP = GP ? GP(PP) : null;
                    return JP && sP && !SP
                  }))
                }({
                  files: JP,
                  accept: rP,
                  minSize: GP,
                  maxSize: SP,
                  multiple: lP,
                  maxFiles: wP,
                  validator: iP
                });
              eP({
                isDragAccept: AP,
                isDragReject: RP > 0 && !AP,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), IP && IP(PP)
            }
          })).catch((function(PP) {
            return vJ(PP)
          }))
        }), [sP, IP, vJ, hP, rP, GP, SP, lP, wP, iP]),
        xJ = (0, AP.useCallback)((function(PP) {
          PP.preventDefault(), PP.persist(), mJ(PP);
          var JP = MP(PP);
          if (JP && PP.dataTransfer) try {
            PP.dataTransfer.dropEffect = "copy"
          } catch (RP) {}
          return JP && jP && jP(PP), !1
        }), [jP, hP]),
        LJ = (0, AP.useCallback)((function(PP) {
          PP.preventDefault(), PP.persist(), mJ(PP);
          var JP = SJ.current.filter((function(PP) {
              return cP.current && cP.current.contains(PP)
            })),
            RP = JP.indexOf(PP.target); - 1 !== RP && JP.splice(RP, 1), SJ.current = JP, JP.length > 0 || (eP({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), MP(PP) && gP && gP(PP))
        }), [cP, gP, hP]),
        HJ = (0, AP.useCallback)((function(PP, JP) {
          var RP = [],
            AP = [];
          PP.forEach((function(PP) {
            var JP = AJ(KP(PP, rP), 2),
              fP = JP[0],
              sP = JP[1],
              lP = AJ(BP(PP, GP, SP), 2),
              wP = lP[0],
              IP = lP[1],
              gP = iP ? iP(PP) : null;
            if (fP && wP && !gP) RP.push(PP);
            else {
              var jP = [sP, IP];
              gP && (jP = jP.concat(gP)), AP.push({
                file: PP,
                errors: jP.filter((function(PP) {
                  return PP
                }))
              })
            }
          })), (!lP && RP.length > 1 || lP && wP >= 1 && RP.length > wP) && (RP.forEach((function(PP) {
            AP.push({
              file: PP,
              errors: [dP]
            })
          })), RP.splice(0)), eP({
            acceptedFiles: RP,
            fileRejections: AP,
            type: "setFiles"
          }), vP && vP(RP, AP, JP), AP.length > 0 && zP && zP(AP, JP), RP.length > 0 && yP && yP(RP, JP)
        }), [eP, lP, rP, GP, SP, wP, vP, yP, zP, iP]),
        ZJ = (0, AP.useCallback)((function(PP) {
          PP.preventDefault(), PP.persist(), mJ(PP), SJ.current = [], MP(PP) && Promise.resolve(sP(PP)).then((function(JP) {
            CP(PP) && !hP || HJ(JP, PP)
          })).catch((function(PP) {
            return vJ(PP)
          })), eP({
            type: "reset"
          })
        }), [sP, HJ, vJ, hP]),
        nJ = (0, AP.useCallback)((function() {
          if (fJ.current) {
            eP({
              type: "openDialog"
            }), oP();
            var PP = {
              multiple: lP,
              types: XP
            };
            window.showOpenFilePicker(PP).then((function(PP) {
              return sP(PP)
            })).then((function(PP) {
              HJ(PP, null), eP({
                type: "closeDialog"
              })
            })).catch((function(PP) {
              var JP;
              (JP = PP) instanceof DOMException && ("AbortError" === JP.name || JP.code === JP.ABORT_ERR) ? (NP(PP), eP({
                type: "closeDialog"
              })) : ! function(PP) {
                return PP instanceof DOMException && ("SecurityError" === PP.name || PP.code === PP.SECURITY_ERR)
              }(PP) ? vJ(PP) : (fJ.current = !1, FP.current ? (FP.current.value = null, FP.current.click()) : vJ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else FP.current && (eP({
            type: "openDialog"
          }), oP(), FP.current.value = null, FP.current.click())
        }), [eP, oP, NP, LP, HJ, vJ, XP, lP]),
        DJ = (0, AP.useCallback)((function(PP) {
          cP.current && cP.current.isEqualNode(PP.target) && (" " !== PP.key && "Enter" !== PP.key && 32 !== PP.keyCode && 13 !== PP.keyCode || (PP.preventDefault(), nJ()))
        }), [cP, nJ]),
        TJ = (0, AP.useCallback)((function() {
          eP({
            type: "focus"
          })
        }), []),
        hJ = (0, AP.useCallback)((function() {
          eP({
            type: "blur"
          })
        }), []),
        aJ = (0, AP.useCallback)((function() {
          nP || (! function() {
            var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(PP) {
              return -1 !== PP.indexOf("MSIE") || -1 !== PP.indexOf("Trident/")
            }(PP) || function(PP) {
              return -1 !== PP.indexOf("Edge/")
            }(PP)
          }() ? nJ() : setTimeout(nJ, 0))
        }), [nP, nJ]),
        YJ = function(PP) {
          return fP ? null : PP
        },
        iJ = function(PP) {
          return DP ? null : YJ(PP)
        },
        WJ = function(PP) {
          return TP ? null : YJ(PP)
        },
        mJ = function(PP) {
          hP && PP.stopPropagation()
        },
        OJ = (0, AP.useMemo)((function() {
          return function() {
            var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JP = PP.refKey,
              RP = void 0 === JP ? "ref" : JP,
              AP = PP.role,
              sP = PP.onKeyDown,
              SP = PP.onFocus,
              GP = PP.onBlur,
              lP = PP.onClick,
              wP = PP.onDragEnter,
              IP = PP.onDragOver,
              gP = PP.onDragLeave,
              jP = PP.onDrop,
              vP = wJ(PP, PJ);
            return GJ(GJ(lJ({
              onKeyDown: iJ(tP(sP, DJ)),
              onFocus: iJ(tP(SP, TJ)),
              onBlur: iJ(tP(GP, hJ)),
              onClick: YJ(tP(lP, aJ)),
              onDragEnter: WJ(tP(wP, pJ)),
              onDragOver: WJ(tP(IP, xJ)),
              onDragLeave: WJ(tP(gP, LJ)),
              onDrop: WJ(tP(jP, ZJ)),
              role: "string" === typeof AP && "" !== AP ? AP : "presentation"
            }, RP, cP), fP || DP ? {} : {
              tabIndex: 0
            }), vP)
          }
        }), [cP, DJ, TJ, hJ, aJ, pJ, xJ, LJ, ZJ, DP, TP, fP]),
        rJ = (0, AP.useCallback)((function(PP) {
          PP.stopPropagation()
        }), []),
        XJ = (0, AP.useMemo)((function() {
          return function() {
            var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JP = PP.refKey,
              RP = void 0 === JP ? "ref" : JP,
              AP = PP.onChange,
              fP = PP.onClick,
              sP = wJ(PP, JJ);
            return GJ(GJ({}, lJ({
              accept: rP,
              multiple: lP,
              type: "file",
              style: {
                display: "none"
              },
              onChange: YJ(tP(AP, ZJ)),
              onClick: YJ(tP(fP, rJ)),
              tabIndex: -1
            }, RP, FP)), sP)
          }
        }), [FP, RP, lP, ZJ, fP]);
      return GJ(GJ({}, qP), {}, {
        JY: EP && !fP,
        getRootProps: OJ,
        getInputProps: XJ,
        rootRef: cP,
        inputRef: FP,
        open: YJ(nJ)
      })
    }

    function yJ(PP, JP) {
      switch (JP.type) {
        case "focus":
          return GJ(GJ({}, PP), {}, {
            JY: !0
          });
        case "blur":
          return GJ(GJ({}, PP), {}, {
            JY: !1
          });
        case "openDialog":
          return GJ(GJ({}, jJ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return GJ(GJ({}, PP), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return GJ(GJ({}, PP), {}, {
            isDragActive: JP.isDragActive,
            isDragAccept: JP.isDragAccept,
            isDragReject: JP.isDragReject
          });
        case "setFiles":
          return GJ(GJ({}, PP), {}, {
            acceptedFiles: JP.acceptedFiles,
            fileRejections: JP.fileRejections
          });
        case "reset":
          return GJ({}, jJ);
        default:
          return PP
      }
    }

    function zJ() {}
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);