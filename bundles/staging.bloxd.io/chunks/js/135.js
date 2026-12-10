export const id = 135;
export const ids = [135];
export const modules = {
  7399: (NN, nN) => {
    nN.b = function(NN, nN) {
      if (NN && nN) {
        var eN = Array.isArray(nN) ? nN : nN.split(","),
          tN = NN.name || "",
          ON = (NN.type || "").toLowerCase(),
          VN = ON.replace(/\/.*$/, "");
        return eN.some((function(NN) {
          var nN = NN.trim().toLowerCase();
          return "." === nN.charAt(0) ? tN.toLowerCase().endsWith(nN) : nN.endsWith("/*") ? VN === nN.replace(/\/.*$/, "") : ON === nN
        }))
      }
      return !0
    }
  },
  7380: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => Ln
    });
    var tN = eN(77),
      ON = eN(7385),
      VN = eN.n(ON);

    function uN(NN, nN, eN, tN) {
      return new(eN || (eN = Promise))((function(ON, VN) {
        function uN(NN) {
          try {
            HN(tN.next(NN))
          } catch (nN) {
            VN(nN)
          }
        }

        function KN(NN) {
          try {
            HN(tN.throw(NN))
          } catch (nN) {
            VN(nN)
          }
        }

        function HN(NN) {
          var nN;
          NN.done ? ON(NN.value) : (nN = NN.value, nN instanceof eN ? nN : new eN((function(NN) {
            NN(nN)
          }))).then(uN, KN)
        }
        HN((tN = tN.apply(NN, nN || [])).next())
      }))
    }

    function KN(NN, nN) {
      var eN, tN, ON, VN, uN = {
        label: 0,
        sent: function() {
          if (1 & ON[0]) throw ON[1];
          return ON[1]
        },
        trys: [],
        ops: []
      };
      return VN = {
        next: KN(0),
        throw: KN(1),
        return: KN(2)
      }, "function" === typeof Symbol && (VN[Symbol.iterator] = function() {
        return this
      }), VN;

      function KN(KN) {
        return function(HN) {
          return function(KN) {
            if (eN) throw new TypeError("Generator is already executing.");
            for (; VN && (VN = 0, KN[0] && (uN = 0)), uN;) try {
              if (eN = 1, tN && (ON = 2 & KN[0] ? tN.return : KN[0] ? tN.throw || ((ON = tN.return) && ON.call(tN), 0) : tN.next) && !(ON = ON.call(tN, KN[1])).done) return ON;
              switch (tN = 0, ON && (KN = [2 & KN[0], ON.value]), KN[0]) {
                case 0:
                case 1:
                  ON = KN;
                  break;
                case 4:
                  return uN.label++, {
                    value: KN[1],
                    done: !1
                  };
                case 5:
                  uN.label++, tN = KN[1], KN = [0];
                  continue;
                case 7:
                  KN = uN.ops.pop(), uN.trys.pop();
                  continue;
                default:
                  if (!(ON = (ON = uN.trys).length > 0 && ON[ON.length - 1]) && (6 === KN[0] || 2 === KN[0])) {
                    uN = 0;
                    continue
                  }
                  if (3 === KN[0] && (!ON || KN[1] > ON[0] && KN[1] < ON[3])) {
                    uN.label = KN[1];
                    break
                  }
                  if (6 === KN[0] && uN.label < ON[1]) {
                    uN.label = ON[1], ON = KN;
                    break
                  }
                  if (ON && uN.label < ON[2]) {
                    uN.label = ON[2], uN.ops.push(KN);
                    break
                  }
                  ON[2] && uN.ops.pop(), uN.trys.pop();
                  continue
              }
              KN = nN.call(NN, uN)
            } catch (HN) {
              KN = [6, HN], tN = 0
            } finally {
              eN = ON = 0
            }
            if (5 & KN[0]) throw KN[1];
            return {
              value: KN[0] ? KN[1] : void 0,
              done: !0
            }
          }([KN, HN])
        }
      }
    }
    Object.create;

    function HN(NN, nN) {
      var eN = "function" === typeof Symbol && NN[Symbol.iterator];
      if (!eN) return NN;
      var tN, ON, VN = eN.call(NN),
        uN = [];
      try {
        for (;
          (void 0 === nN || nN-- > 0) && !(tN = VN.next()).done;) uN.push(tN.value)
      } catch (KN) {
        ON = {
          error: KN
        }
      } finally {
        try {
          tN && !tN.done && (eN = VN.return) && eN.call(VN)
        } finally {
          if (ON) throw ON.error
        }
      }
      return uN
    }

    function FN(NN, nN, eN) {
      if (eN || 2 === arguments.length)
        for (var tN, ON = 0, VN = nN.length; ON < VN; ON++) !tN && ON in nN || (tN || (tN = Array.prototype.slice.call(nN, 0, ON)), tN[ON] = nN[ON]);
      return NN.concat(tN || Array.prototype.slice.call(nN))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var fN = new Map([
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
      ["tr", "application/vnd.ms-outlook"]
    ]);

    function rN(NN, nN) {
      var eN = function(NN) {
        var nN = NN.name;
        if (nN && -1 !== nN.lastIndexOf(".") && !NN.type) {
          var eN = nN.split(".").pop().toLowerCase(),
            tN = fN.get(eN);
          tN && Object.defineProperty(NN, "type", {
            value: tN,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return NN
      }(NN);
      if ("string" !== typeof eN.path) {
        var tN = NN.webkitRelativePath;
        Object.defineProperty(eN, "path", {
          value: "string" === typeof nN ? nN : "string" === typeof tN && tN.length > 0 ? tN : NN.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return eN
    }
    var dN = [".DS_Store", "Thumbs.db"];

    function LN(NN) {
      return "object" === typeof NN && null !== NN
    }

    function BN(NN) {
      return RN(NN.target.files).map((function(NN) {
        return rN(NN)
      }))
    }

    function jN(NN) {
      return uN(this, void 0, void 0, (function() {
        return KN(this, (function(nN) {
          switch (nN.label) {
            case 0:
              return [4, Promise.all(NN.map((function(NN) {
                return NN.getFile()
              })))];
            case 1:
              return [2, nN.sent().map((function(NN) {
                return rN(NN)
              }))]
          }
        }))
      }))
    }

    function TN(NN, nN) {
      return uN(this, void 0, void 0, (function() {
        var eN;
        return KN(this, (function(tN) {
          switch (tN.label) {
            case 0:
              return NN.items ? (eN = RN(NN.items).filter((function(NN) {
                return "file" === NN.kind
              })), "drop" !== nN ? [2, eN] : [4, Promise.all(eN.map(XN))]) : [3, 2];
            case 1:
              return [2, hN(YN(tN.sent()))];
            case 2:
              return [2, hN(RN(NN.files).map((function(NN) {
                return rN(NN)
              })))]
          }
        }))
      }))
    }

    function hN(NN) {
      return NN.filter((function(NN) {
        return -1 === dN.indexOf(NN.name)
      }))
    }

    function RN(NN) {
      if (null === NN) return [];
      for (var nN = [], eN = 0; eN < NN.length; eN++) {
        var tN = NN[eN];
        nN.push(tN)
      }
      return nN
    }

    function XN(NN) {
      if ("function" !== typeof NN.webkitGetAsEntry) return gN(NN);
      var nN = NN.webkitGetAsEntry();
      return nN && nN.isDirectory ? iN(nN) : gN(NN)
    }

    function YN(NN) {
      return NN.reduce((function(NN, nN) {
        return FN(FN([], HN(NN), !1), HN(Array.isArray(nN) ? YN(nN) : [nN]), !1)
      }), [])
    }

    function gN(NN) {
      var nN = NN.getAsFile();
      if (!nN) return Promise.reject("".concat(NN, " is not a File"));
      var eN = rN(nN);
      return Promise.resolve(eN)
    }

    function JN(NN) {
      return uN(this, void 0, void 0, (function() {
        return KN(this, (function(nN) {
          return [2, NN.isDirectory ? iN(NN) : wN(NN)]
        }))
      }))
    }

    function iN(NN) {
      var nN = NN.createReader();
      return new Promise((function(NN, eN) {
        var tN = [];
        ! function ON() {
          var VN = this;
          nN.readEntries((function(nN) {
            return uN(VN, void 0, void 0, (function() {
              var VN, uN, HN;
              return KN(this, (function(KN) {
                switch (KN.label) {
                  case 0:
                    if (nN.length) return [3, 5];
                    KN.label = 1;
                  case 1:
                    return KN.trys.push([1, 3, , 4]), [4, Promise.all(tN)];
                  case 2:
                    return VN = KN.sent(), NN(VN), [3, 4];
                  case 3:
                    return uN = KN.sent(), eN(uN), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    HN = Promise.all(nN.map(JN)), tN.push(HN), ON(), KN.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(NN) {
            eN(NN)
          }))
        }()
      }))
    }

    function wN(NN) {
      return uN(this, void 0, void 0, (function() {
        return KN(this, (function(nN) {
          return [2, new Promise((function(nN, eN) {
            NN.file((function(eN) {
              var tN = rN(eN, NN.fullPath);
              nN(tN)
            }), (function(NN) {
              eN(NN)
            }))
          }))]
        }))
      }))
    }
    var ZN = eN(7399);

    function bN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return CN(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || yN(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function sN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? GN(Object(eN), !0).forEach((function(nN) {
          cN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : GN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function cN(NN, nN, eN) {
      return nN in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function oN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" !== typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null == eN) return;
        var tN, ON, VN = [],
          uN = !0,
          KN = !1;
        try {
          for (eN = eN.call(NN); !(uN = (tN = eN.next()).done) && (VN.push(tN.value), !nN || VN.length !== nN); uN = !0);
        } catch (HN) {
          KN = !0, ON = HN
        } finally {
          try {
            uN || null == eN.return || eN.return()
          } finally {
            if (KN) throw ON
          }
        }
        return VN
      }(NN, nN) || yN(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yN(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return CN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? CN(NN, nN) : void 0
      }
    }

    function CN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var MN = "file-invalid-type",
      DN = "file-too-large",
      pN = "file-too-small",
      vN = "too-many-files",
      IN = function(NN) {
        NN = Array.isArray(NN) && 1 === NN.length ? NN[0] : NN;
        var nN = Array.isArray(NN) ? "one of ".concat(NN.join(", ")) : NN;
        return {
          code: MN,
          message: "File type must be ".concat(nN)
        }
      },
      SN = function(NN) {
        return {
          code: DN,
          message: "File is larger than ".concat(NN, " ").concat(1 === NN ? "byte" : "bytes")
        }
      },
      kN = function(NN) {
        return {
          code: pN,
          message: "File is smaller than ".concat(NN, " ").concat(1 === NN ? "byte" : "bytes")
        }
      },
      UN = {
        code: vN,
        message: "Too many files"
      };

    function QN(NN, nN) {
      var eN = "application/x-moz-file" === NN.type || (0, ZN.b)(NN, nN);
      return [eN, eN ? null : IN(nN)]
    }

    function lN(NN, nN, eN) {
      if (xN(NN.size))
        if (xN(nN) && xN(eN)) {
          if (NN.size > eN) return [!1, SN(eN)];
          if (NN.size < nN) return [!1, kN(nN)]
        } else {
          if (xN(nN) && NN.size < nN) return [!1, kN(nN)];
          if (xN(eN) && NN.size > eN) return [!1, SN(eN)]
        } return [!0, null]
    }

    function xN(NN) {
      return void 0 !== NN && null !== NN
    }

    function aN(NN) {
      return "function" === typeof NN.isPropagationStopped ? NN.isPropagationStopped() : "undefined" !== typeof NN.cancelBubble && NN.cancelBubble
    }

    function PN(NN) {
      return NN.dataTransfer ? Array.prototype.some.call(NN.dataTransfer.types, (function(NN) {
        return "Files" === NN || "application/x-moz-file" === NN
      })) : !!NN.target && !!NN.target.files
    }

    function EN(NN) {
      NN.preventDefault()
    }

    function mN() {
      for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
      return function(NN) {
        for (var eN = arguments.length, tN = new Array(eN > 1 ? eN - 1 : 0), ON = 1; ON < eN; ON++) tN[ON - 1] = arguments[ON];
        return nN.some((function(nN) {
          return !aN(NN) && nN && nN.apply(void 0, [NN].concat(tN)), aN(NN)
        }))
      }
    }

    function WN(NN) {
      return "audio/*" === NN || "video/*" === NN || "image/*" === NN || "text/*" === NN || /\w+\/[-+.\w]+/g.test(NN)
    }

    function zN(NN) {
      return /^.*\.[\w]+$/.test(NN)
    }
    var qN = ["children"],
      AN = ["open"],
      Nn = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      nn = ["refKey", "onChange", "onClick"];

    function en(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return Vn(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || On(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tn(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" !== typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null == eN) return;
        var tN, ON, VN = [],
          uN = !0,
          KN = !1;
        try {
          for (eN = eN.call(NN); !(uN = (tN = eN.next()).done) && (VN.push(tN.value), !nN || VN.length !== nN); uN = !0);
        } catch (HN) {
          KN = !0, ON = HN
        } finally {
          try {
            uN || null == eN.return || eN.return()
          } finally {
            if (KN) throw ON
          }
        }
        return VN
      }(NN, nN) || On(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function On(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return Vn(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? Vn(NN, nN) : void 0
      }
    }

    function Vn(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function un(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function Kn(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? un(Object(eN), !0).forEach((function(nN) {
          Hn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : un(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function Hn(NN, nN, eN) {
      return nN in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Fn(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN, tN, ON = {},
          VN = Object.keys(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || (ON[eN] = NN[eN]);
        return ON
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var fn = (0, tN.forwardRef)((function(NN, nN) {
      var eN = NN.children,
        ON = Ln(Fn(NN, qN)),
        VN = ON.open,
        uN = Fn(ON, AN);
      return (0, tN.useImperativeHandle)(nN, (function() {
        return {
          open: VN
        }
      }), [VN]), tN.createElement(tN.Fragment, null, eN(Kn(Kn({}, uN), {}, {
        open: VN
      })))
    }));
    fn.displayName = "Dropzone";
    var rn = {
      disabled: !1,
      getFilesFromEvent: function(NN) {
        return uN(this, void 0, void 0, (function() {
          return KN(this, (function(nN) {
            return LN(NN) && LN(NN.dataTransfer) ? [2, TN(NN.dataTransfer, NN.type)] : function(NN) {
              return LN(NN) && LN(NN.target)
            }(NN) ? [2, BN(NN)] : Array.isArray(NN) && NN.every((function(NN) {
              return "getFile" in NN && "function" === typeof NN.getFile
            })) ? [2, jN(NN)] : [2, []]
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
    fn.defaultProps = rn, fn.propTypes = {
      children: VN().func,
      accept: VN().objectOf(VN().arrayOf(VN().string)),
      multiple: VN().bool,
      preventDropOnDocument: VN().bool,
      noClick: VN().bool,
      noKeyboard: VN().bool,
      noDrag: VN().bool,
      noDragEventsBubbling: VN().bool,
      minSize: VN().number,
      maxSize: VN().number,
      maxFiles: VN().number,
      disabled: VN().bool,
      getFilesFromEvent: VN().func,
      onFileDialogCancel: VN().func,
      onFileDialogOpen: VN().func,
      useFsAccessApi: VN().bool,
      autoFocus: VN().bool,
      onDragEnter: VN().func,
      onDragLeave: VN().func,
      onDragOver: VN().func,
      onDrop: VN().func,
      onDropAccepted: VN().func,
      onDropRejected: VN().func,
      onError: VN().func,
      validator: VN().func
    };
    var dn = {
      iG: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Ln() {
      var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        nN = Kn(Kn({}, rn), NN),
        eN = nN.accept,
        ON = nN.disabled,
        VN = nN.getFilesFromEvent,
        uN = nN.maxSize,
        KN = nN.minSize,
        HN = nN.multiple,
        FN = nN.maxFiles,
        fN = nN.onDragEnter,
        rN = nN.onDragLeave,
        dN = nN.onDragOver,
        LN = nN.onDrop,
        BN = nN.onDropAccepted,
        jN = nN.onDropRejected,
        TN = nN.onFileDialogCancel,
        hN = nN.onFileDialogOpen,
        RN = nN.useFsAccessApi,
        XN = nN.autoFocus,
        YN = nN.preventDropOnDocument,
        gN = nN.noClick,
        JN = nN.noKeyboard,
        iN = nN.noDrag,
        wN = nN.noDragEventsBubbling,
        ZN = nN.onError,
        GN = nN.validator,
        yN = (0, tN.useMemo)((function() {
          return function(NN) {
            if (xN(NN)) return Object.entries(NN).reduce((function(NN, nN) {
              var eN = oN(nN, 2),
                tN = eN[0],
                ON = eN[1];
              return [].concat(bN(NN), [tN], bN(ON))
            }), []).filter((function(NN) {
              return WN(NN) || zN(NN)
            })).join(",")
          }(eN)
        }), [eN]),
        CN = (0, tN.useMemo)((function() {
          return function(NN) {
            return xN(NN) ? [{
              description: "Files",
              accept: Object.entries(NN).filter((function(NN) {
                var nN = oN(NN, 2),
                  eN = nN[0],
                  tN = nN[1],
                  ON = !0;
                return WN(eN) || (console.warn('Skipped "'.concat(eN, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), ON = !1), Array.isArray(tN) && tN.every(zN) || (console.warn('Skipped "'.concat(eN, '" because an invalid file extension was provided.')), ON = !1), ON
              })).reduce((function(NN, nN) {
                var eN = oN(nN, 2),
                  tN = eN[0],
                  ON = eN[1];
                return sN(sN({}, NN), {}, cN({}, tN, ON))
              }), {})
            }] : NN
          }(eN)
        }), [eN]),
        MN = (0, tN.useMemo)((function() {
          return "function" === typeof hN ? hN : jn
        }), [hN]),
        DN = (0, tN.useMemo)((function() {
          return "function" === typeof TN ? TN : jn
        }), [TN]),
        pN = (0, tN.useRef)(null),
        vN = (0, tN.useRef)(null),
        IN = tn((0, tN.useReducer)(Bn, dn), 2),
        SN = IN[0],
        kN = IN[1],
        qN = SN.iG,
        AN = SN.isFileDialogActive,
        On = (0, tN.useRef)("undefined" !== typeof window && window.isSecureContext && RN && "showOpenFilePicker" in window),
        Vn = function() {
          !On.current && AN && setTimeout((function() {
            vN.current && (vN.current.files.length || (kN({
              type: "closeDialog"
            }), DN()))
          }), 300)
        };
      (0, tN.useEffect)((function() {
        return window.addEventListener("focus", Vn, !1),
          function() {
            window.removeEventListener("focus", Vn, !1)
          }
      }), [vN, AN, DN, On]);
      var un = (0, tN.useRef)([]),
        fn = function(NN) {
          pN.current && pN.current.contains(NN.target) || (NN.preventDefault(), un.current = [])
        };
      (0, tN.useEffect)((function() {
        return YN && (document.addEventListener("dragover", EN, !1), document.addEventListener("drop", fn, !1)),
          function() {
            YN && (document.removeEventListener("dragover", EN), document.removeEventListener("drop", fn))
          }
      }), [pN, YN]), (0, tN.useEffect)((function() {
        return !ON && XN && pN.current && pN.current.focus(),
          function() {}
      }), [pN, XN, ON]);
      var Ln = (0, tN.useCallback)((function(NN) {
          ZN ? ZN(NN) : console.error(NN)
        }), [ZN]),
        Tn = (0, tN.useCallback)((function(NN) {
          NN.preventDefault(), NN.persist(), yn(NN), un.current = [].concat(en(un.current), [NN.target]), PN(NN) && Promise.resolve(VN(NN)).then((function(nN) {
            if (!aN(NN) || wN) {
              var eN = nN.length,
                tN = eN > 0 && function(NN) {
                  var nN = NN.files,
                    eN = NN.accept,
                    tN = NN.minSize,
                    ON = NN.maxSize,
                    VN = NN.multiple,
                    uN = NN.maxFiles,
                    KN = NN.validator;
                  return !(!VN && nN.length > 1 || VN && uN >= 1 && nN.length > uN) && nN.every((function(NN) {
                    var nN = oN(QN(NN, eN), 1)[0],
                      VN = oN(lN(NN, tN, ON), 1)[0],
                      uN = KN ? KN(NN) : null;
                    return nN && VN && !uN
                  }))
                }({
                  files: nN,
                  accept: yN,
                  minSize: KN,
                  maxSize: uN,
                  multiple: HN,
                  maxFiles: FN,
                  validator: GN
                });
              kN({
                isDragAccept: tN,
                isDragReject: eN > 0 && !tN,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), fN && fN(NN)
            }
          })).catch((function(NN) {
            return Ln(NN)
          }))
        }), [VN, fN, Ln, wN, yN, KN, uN, HN, FN, GN]),
        hn = (0, tN.useCallback)((function(NN) {
          NN.preventDefault(), NN.persist(), yn(NN);
          var nN = PN(NN);
          if (nN && NN.dataTransfer) try {
            NN.dataTransfer.dropEffect = "copy"
          } catch (eN) {}
          return nN && dN && dN(NN), !1
        }), [dN, wN]),
        Rn = (0, tN.useCallback)((function(NN) {
          NN.preventDefault(), NN.persist(), yn(NN);
          var nN = un.current.filter((function(NN) {
              return pN.current && pN.current.contains(NN)
            })),
            eN = nN.indexOf(NN.target); - 1 !== eN && nN.splice(eN, 1), un.current = nN, nN.length > 0 || (kN({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), PN(NN) && rN && rN(NN))
        }), [pN, rN, wN]),
        Xn = (0, tN.useCallback)((function(NN, nN) {
          var eN = [],
            tN = [];
          NN.forEach((function(NN) {
            var nN = tn(QN(NN, yN), 2),
              ON = nN[0],
              VN = nN[1],
              HN = tn(lN(NN, KN, uN), 2),
              FN = HN[0],
              fN = HN[1],
              rN = GN ? GN(NN) : null;
            if (ON && FN && !rN) eN.push(NN);
            else {
              var dN = [VN, fN];
              rN && (dN = dN.concat(rN)), tN.push({
                file: NN,
                errors: dN.filter((function(NN) {
                  return NN
                }))
              })
            }
          })), (!HN && eN.length > 1 || HN && FN >= 1 && eN.length > FN) && (eN.forEach((function(NN) {
            tN.push({
              file: NN,
              errors: [UN]
            })
          })), eN.splice(0)), kN({
            acceptedFiles: eN,
            fileRejections: tN,
            type: "setFiles"
          }), LN && LN(eN, tN, nN), tN.length > 0 && jN && jN(tN, nN), eN.length > 0 && BN && BN(eN, nN)
        }), [kN, HN, yN, KN, uN, FN, LN, BN, jN, GN]),
        Yn = (0, tN.useCallback)((function(NN) {
          NN.preventDefault(), NN.persist(), yn(NN), un.current = [], PN(NN) && Promise.resolve(VN(NN)).then((function(nN) {
            aN(NN) && !wN || Xn(nN, NN)
          })).catch((function(NN) {
            return Ln(NN)
          })), kN({
            type: "reset"
          })
        }), [VN, Xn, Ln, wN]),
        gn = (0, tN.useCallback)((function() {
          if (On.current) {
            kN({
              type: "openDialog"
            }), MN();
            var NN = {
              multiple: HN,
              types: CN
            };
            window.showOpenFilePicker(NN).then((function(NN) {
              return VN(NN)
            })).then((function(NN) {
              Xn(NN, null), kN({
                type: "closeDialog"
              })
            })).catch((function(NN) {
              var nN;
              (nN = NN) instanceof DOMException && ("AbortError" === nN.name || nN.code === nN.ABORT_ERR) ? (DN(NN), kN({
                type: "closeDialog"
              })) : ! function(NN) {
                return NN instanceof DOMException && ("SecurityError" === NN.name || NN.code === NN.SECURITY_ERR)
              }(NN) ? Ln(NN) : (On.current = !1, vN.current ? (vN.current.value = null, vN.current.click()) : Ln(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else vN.current && (kN({
            type: "openDialog"
          }), MN(), vN.current.value = null, vN.current.click())
        }), [kN, MN, DN, RN, Xn, Ln, CN, HN]),
        Jn = (0, tN.useCallback)((function(NN) {
          pN.current && pN.current.isEqualNode(NN.target) && (" " !== NN.key && "Enter" !== NN.key && 32 !== NN.keyCode && 13 !== NN.keyCode || (NN.preventDefault(), gn()))
        }), [pN, gn]),
        wn = (0, tN.useCallback)((function() {
          kN({
            type: "focus"
          })
        }), []),
        Zn = (0, tN.useCallback)((function() {
          kN({
            type: "blur"
          })
        }), []),
        bn = (0, tN.useCallback)((function() {
          gN || (! function() {
            var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(NN) {
              return -1 !== NN.indexOf("MSIE") || -1 !== NN.indexOf("Trident/")
            }(NN) || function(NN) {
              return -1 !== NN.indexOf("Edge/")
            }(NN)
          }() ? gn() : setTimeout(gn, 0))
        }), [gN, gn]),
        Gn = function(NN) {
          return ON ? null : NN
        },
        sn = function(NN) {
          return JN ? null : Gn(NN)
        },
        cn = function(NN) {
          return iN ? null : Gn(NN)
        },
        yn = function(NN) {
          wN && NN.stopPropagation()
        },
        Cn = (0, tN.useMemo)((function() {
          return function() {
            var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              nN = NN.refKey,
              eN = void 0 === nN ? "ref" : nN,
              tN = NN.role,
              VN = NN.onKeyDown,
              uN = NN.onFocus,
              KN = NN.onBlur,
              HN = NN.onClick,
              FN = NN.onDragEnter,
              fN = NN.onDragOver,
              rN = NN.onDragLeave,
              dN = NN.onDrop,
              LN = Fn(NN, Nn);
            return Kn(Kn(Hn({
              onKeyDown: sn(mN(VN, Jn)),
              onFocus: sn(mN(uN, wn)),
              onBlur: sn(mN(KN, Zn)),
              onClick: Gn(mN(HN, bn)),
              onDragEnter: cn(mN(FN, Tn)),
              onDragOver: cn(mN(fN, hn)),
              onDragLeave: cn(mN(rN, Rn)),
              onDrop: cn(mN(dN, Yn)),
              role: "string" === typeof tN && "" !== tN ? tN : "presentation"
            }, eN, pN), ON || JN ? {} : {
              tabIndex: 0
            }), LN)
          }
        }), [pN, Jn, wn, Zn, bn, Tn, hn, Rn, Yn, JN, iN, ON]),
        Mn = (0, tN.useCallback)((function(NN) {
          NN.stopPropagation()
        }), []),
        Dn = (0, tN.useMemo)((function() {
          return function() {
            var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              nN = NN.refKey,
              eN = void 0 === nN ? "ref" : nN,
              tN = NN.onChange,
              ON = NN.onClick,
              VN = Fn(NN, nn);
            return Kn(Kn({}, Hn({
              accept: yN,
              multiple: HN,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Gn(mN(tN, Yn)),
              onClick: Gn(mN(ON, Mn)),
              tabIndex: -1
            }, eN, vN)), VN)
          }
        }), [vN, eN, HN, Yn, ON]);
      return Kn(Kn({}, SN), {}, {
        iG: qN && !ON,
        getRootProps: Cn,
        getInputProps: Dn,
        rootRef: pN,
        inputRef: vN,
        open: Gn(gn)
      })
    }

    function Bn(NN, nN) {
      switch (nN.type) {
        case "focus":
          return Kn(Kn({}, NN), {}, {
            iG: !0
          });
        case "blur":
          return Kn(Kn({}, NN), {}, {
            iG: !1
          });
        case "openDialog":
          return Kn(Kn({}, dn), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Kn(Kn({}, NN), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Kn(Kn({}, NN), {}, {
            isDragActive: nN.isDragActive,
            isDragAccept: nN.isDragAccept,
            isDragReject: nN.isDragReject
          });
        case "setFiles":
          return Kn(Kn({}, NN), {}, {
            acceptedFiles: nN.acceptedFiles,
            fileRejections: nN.fileRejections
          });
        case "reset":
          return Kn({}, dn);
        default:
          return NN
      }
    }

    function jn() {}
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);