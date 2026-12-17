export const id = 158;
export const ids = [158];
export const modules = {
  7926: (OO, DO) => {
    DO.e = function(OO, DO) {
      if (OO && DO) {
        var MO = Array.isArray(DO) ? DO : DO.split(","),
          TO = OO.name || "",
          SO = (OO.type || "").toLowerCase(),
          HO = SO.replace(/\/.*$/, "");
        return MO.some((function(OO) {
          var DO = OO.trim().toLowerCase();
          return "." === DO.charAt(0) ? TO.toLowerCase().endsWith(DO) : DO.endsWith("/*") ? HO === DO.replace(/\/.*$/, "") : SO === DO
        }))
      }
      return !0
    }
  },
  7900: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zD
    });
    var TO = MO(63),
      SO = MO(7908),
      HO = MO.n(SO);

    function IO(OO, DO, MO, TO) {
      return new(MO || (MO = Promise))((function(SO, HO) {
        function IO(OO) {
          try {
            kO(TO.next(OO))
          } catch (DO) {
            HO(DO)
          }
        }

        function uO(OO) {
          try {
            kO(TO.throw(OO))
          } catch (DO) {
            HO(DO)
          }
        }

        function kO(OO) {
          var DO;
          OO.done ? SO(OO.value) : (DO = OO.value, DO instanceof MO ? DO : new MO((function(OO) {
            OO(DO)
          }))).then(IO, uO)
        }
        kO((TO = TO.apply(OO, DO || [])).next())
      }))
    }

    function uO(OO, DO) {
      var MO, TO, SO, HO, IO = {
        label: 0,
        sent: function() {
          if (1 & SO[0]) throw SO[1];
          return SO[1]
        },
        trys: [],
        ops: []
      };
      return HO = {
        next: uO(0),
        throw: uO(1),
        return: uO(2)
      }, "function" === typeof Symbol && (HO[Symbol.iterator] = function() {
        return this
      }), HO;

      function uO(uO) {
        return function(kO) {
          return function(uO) {
            if (MO) throw new TypeError("Generator is already executing.");
            for (; HO && (HO = 0, uO[0] && (IO = 0)), IO;) try {
              if (MO = 1, TO && (SO = 2 & uO[0] ? TO.return : uO[0] ? TO.throw || ((SO = TO.return) && SO.call(TO), 0) : TO.next) && !(SO = SO.call(TO, uO[1])).done) return SO;
              switch (TO = 0, SO && (uO = [2 & uO[0], SO.value]), uO[0]) {
                case 0:
                case 1:
                  SO = uO;
                  break;
                case 4:
                  return IO.label++, {
                    value: uO[1],
                    done: !1
                  };
                case 5:
                  IO.label++, TO = uO[1], uO = [0];
                  continue;
                case 7:
                  uO = IO.ops.pop(), IO.trys.pop();
                  continue;
                default:
                  if (!(SO = (SO = IO.trys).length > 0 && SO[SO.length - 1]) && (6 === uO[0] || 2 === uO[0])) {
                    IO = 0;
                    continue
                  }
                  if (3 === uO[0] && (!SO || uO[1] > SO[0] && uO[1] < SO[3])) {
                    IO.label = uO[1];
                    break
                  }
                  if (6 === uO[0] && IO.label < SO[1]) {
                    IO.label = SO[1], SO = uO;
                    break
                  }
                  if (SO && IO.label < SO[2]) {
                    IO.label = SO[2], IO.ops.push(uO);
                    break
                  }
                  SO[2] && IO.ops.pop(), IO.trys.pop();
                  continue
              }
              uO = DO.call(OO, IO)
            } catch (kO) {
              uO = [6, kO], TO = 0
            } finally {
              MO = SO = 0
            }
            if (5 & uO[0]) throw uO[1];
            return {
              value: uO[0] ? uO[1] : void 0,
              done: !0
            }
          }([uO, kO])
        }
      }
    }
    Object.create;

    function kO(OO, DO) {
      var MO = "function" === typeof Symbol && OO[Symbol.iterator];
      if (!MO) return OO;
      var TO, SO, HO = MO.call(OO),
        IO = [];
      try {
        for (;
          (void 0 === DO || DO-- > 0) && !(TO = HO.next()).done;) IO.push(TO.value)
      } catch (uO) {
        SO = {
          error: uO
        }
      } finally {
        try {
          TO && !TO.done && (MO = HO.return) && MO.call(HO)
        } finally {
          if (SO) throw SO.error
        }
      }
      return IO
    }

    function aO(OO, DO, MO) {
      if (MO || 2 === arguments.length)
        for (var TO, SO = 0, HO = DO.length; SO < HO; SO++) !TO && SO in DO || (TO || (TO = Array.prototype.slice.call(DO, 0, SO)), TO[SO] = DO[SO]);
      return OO.concat(TO || Array.prototype.slice.call(DO))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var QO = new Map([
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
      ["xu", "application/vnd.ms-outlook"]
    ]);

    function LO(OO, DO) {
      var MO = function(OO) {
        var DO = OO.name;
        if (DO && -1 !== DO.lastIndexOf(".") && !OO.type) {
          var MO = DO.split(".").pop().toLowerCase(),
            TO = QO.get(MO);
          TO && Object.defineProperty(OO, "type", {
            value: TO,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return OO
      }(OO);
      if ("string" !== typeof MO.path) {
        var TO = OO.webkitRelativePath;
        Object.defineProperty(MO, "path", {
          value: "string" === typeof DO ? DO : "string" === typeof TO && TO.length > 0 ? TO : OO.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return MO
    }
    var gO = [".DS_Store", "Thumbs.db"];

    function zO(OO) {
      return "object" === typeof OO && null !== OO
    }

    function EO(OO) {
      return pO(OO.target.files).map((function(OO) {
        return LO(OO)
      }))
    }

    function PO(OO) {
      return IO(this, void 0, void 0, (function() {
        return uO(this, (function(DO) {
          switch (DO.label) {
            case 0:
              return [4, Promise.all(OO.map((function(OO) {
                return OO.getFile()
              })))];
            case 1:
              return [2, DO.sent().map((function(OO) {
                return LO(OO)
              }))]
          }
        }))
      }))
    }

    function xO(OO, DO) {
      return IO(this, void 0, void 0, (function() {
        var MO;
        return uO(this, (function(TO) {
          switch (TO.label) {
            case 0:
              return OO.items ? (MO = pO(OO.items).filter((function(OO) {
                return "file" === OO.kind
              })), "drop" !== DO ? [2, MO] : [4, Promise.all(MO.map(wO))]) : [3, 2];
            case 1:
              return [2, XO(CO(TO.sent()))];
            case 2:
              return [2, XO(pO(OO.files).map((function(OO) {
                return LO(OO)
              })))]
          }
        }))
      }))
    }

    function XO(OO) {
      return OO.filter((function(OO) {
        return -1 === gO.indexOf(OO.name)
      }))
    }

    function pO(OO) {
      if (null === OO) return [];
      for (var DO = [], MO = 0; MO < OO.length; MO++) {
        var TO = OO[MO];
        DO.push(TO)
      }
      return DO
    }

    function wO(OO) {
      if ("function" !== typeof OO.webkitGetAsEntry) return ZO(OO);
      var DO = OO.webkitGetAsEntry();
      return DO && DO.isDirectory ? UO(DO) : ZO(OO)
    }

    function CO(OO) {
      return OO.reduce((function(OO, DO) {
        return aO(aO([], kO(OO), !1), kO(Array.isArray(DO) ? CO(DO) : [DO]), !1)
      }), [])
    }

    function ZO(OO) {
      var DO = OO.getAsFile();
      if (!DO) return Promise.reject("".concat(OO, " is not a File"));
      var MO = LO(DO);
      return Promise.resolve(MO)
    }

    function KO(OO) {
      return IO(this, void 0, void 0, (function() {
        return uO(this, (function(DO) {
          return [2, OO.isDirectory ? UO(OO) : sO(OO)]
        }))
      }))
    }

    function UO(OO) {
      var DO = OO.createReader();
      return new Promise((function(OO, MO) {
        var TO = [];
        ! function SO() {
          var HO = this;
          DO.readEntries((function(DO) {
            return IO(HO, void 0, void 0, (function() {
              var HO, IO, kO;
              return uO(this, (function(uO) {
                switch (uO.label) {
                  case 0:
                    if (DO.length) return [3, 5];
                    uO.label = 1;
                  case 1:
                    return uO.trys.push([1, 3, , 4]), [4, Promise.all(TO)];
                  case 2:
                    return HO = uO.sent(), OO(HO), [3, 4];
                  case 3:
                    return IO = uO.sent(), MO(IO), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    kO = Promise.all(DO.map(KO)), TO.push(kO), SO(), uO.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(OO) {
            MO(OO)
          }))
        }()
      }))
    }

    function sO(OO) {
      return IO(this, void 0, void 0, (function() {
        return uO(this, (function(DO) {
          return [2, new Promise((function(DO, MO) {
            OO.file((function(MO) {
              var TO = LO(MO, OO.fullPath);
              DO(TO)
            }), (function(OO) {
              MO(OO)
            }))
          }))]
        }))
      }))
    }
    var AO = MO(7926);

    function RO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return WO(OO)
      }(OO) || function(OO) {
        if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || YO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jO(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function eO(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? jO(Object(MO), !0).forEach((function(DO) {
          yO(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : jO(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }

    function yO(OO, DO, MO) {
      return DO in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function iO(OO, DO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, DO) {
        var MO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null == MO) return;
        var TO, SO, HO = [],
          IO = !0,
          uO = !1;
        try {
          for (MO = MO.call(OO); !(IO = (TO = MO.next()).done) && (HO.push(TO.value), !DO || HO.length !== DO); IO = !0);
        } catch (kO) {
          uO = !0, SO = kO
        } finally {
          try {
            IO || null == MO.return || MO.return()
          } finally {
            if (uO) throw SO
          }
        }
        return HO
      }(OO, DO) || YO(OO, DO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YO(OO, DO) {
      if (OO) {
        if ("string" === typeof OO) return WO(OO, DO);
        var MO = Object.prototype.toString.call(OO).slice(8, -1);
        return "Object" === MO && OO.constructor && (MO = OO.constructor.name), "Map" === MO || "Set" === MO ? Array.from(OO) : "Arguments" === MO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(MO) ? WO(OO, DO) : void 0
      }
    }

    function WO(OO, DO) {
      (null == DO || DO > OO.length) && (DO = OO.length);
      for (var MO = 0, TO = new Array(DO); MO < DO; MO++) TO[MO] = OO[MO];
      return TO
    }
    var fO = "file-invalid-type",
      NO = "file-too-large",
      lO = "file-too-small",
      dO = "too-many-files",
      qO = function(OO) {
        OO = Array.isArray(OO) && 1 === OO.length ? OO[0] : OO;
        var DO = Array.isArray(OO) ? "one of ".concat(OO.join(", ")) : OO;
        return {
          code: fO,
          message: "File type must be ".concat(DO)
        }
      },
      hO = function(OO) {
        return {
          code: NO,
          message: "File is larger than ".concat(OO, " ").concat(1 === OO ? "byte" : "bytes")
        }
      },
      rO = function(OO) {
        return {
          code: lO,
          message: "File is smaller than ".concat(OO, " ").concat(1 === OO ? "byte" : "bytes")
        }
      },
      cO = {
        code: dO,
        message: "Too many files"
      };

    function JO(OO, DO) {
      var MO = "application/x-moz-file" === OO.type || (0, AO.e)(OO, DO);
      return [MO, MO ? null : qO(DO)]
    }

    function BO(OO, DO, MO) {
      if (mO(OO.size))
        if (mO(DO) && mO(MO)) {
          if (OO.size > MO) return [!1, hO(MO)];
          if (OO.size < DO) return [!1, rO(DO)]
        } else {
          if (mO(DO) && OO.size < DO) return [!1, rO(DO)];
          if (mO(MO) && OO.size > MO) return [!1, hO(MO)]
        } return [!0, null]
    }

    function mO(OO) {
      return void 0 !== OO && null !== OO
    }

    function FO(OO) {
      return "function" === typeof OO.isPropagationStopped ? OO.isPropagationStopped() : "undefined" !== typeof OO.cancelBubble && OO.cancelBubble
    }

    function tO(OO) {
      return OO.dataTransfer ? Array.prototype.some.call(OO.dataTransfer.types, (function(OO) {
        return "Files" === OO || "application/x-moz-file" === OO
      })) : !!OO.target && !!OO.target.files
    }

    function oO(OO) {
      OO.preventDefault()
    }

    function vO() {
      for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
      return function(OO) {
        for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
        return DO.some((function(DO) {
          return !FO(OO) && DO && DO.apply(void 0, [OO].concat(TO)), FO(OO)
        }))
      }
    }

    function VO(OO) {
      return "audio/*" === OO || "video/*" === OO || "image/*" === OO || "text/*" === OO || /\w+\/[-+.\w]+/g.test(OO)
    }

    function bO(OO) {
      return /^.*\.[\w]+$/.test(OO)
    }
    var GO = ["children"],
      nO = ["open"],
      OD = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      DD = ["refKey", "onChange", "onClick"];

    function MD(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return HD(OO)
      }(OO) || function(OO) {
        if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || SD(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TD(OO, DO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, DO) {
        var MO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null == MO) return;
        var TO, SO, HO = [],
          IO = !0,
          uO = !1;
        try {
          for (MO = MO.call(OO); !(IO = (TO = MO.next()).done) && (HO.push(TO.value), !DO || HO.length !== DO); IO = !0);
        } catch (kO) {
          uO = !0, SO = kO
        } finally {
          try {
            IO || null == MO.return || MO.return()
          } finally {
            if (uO) throw SO
          }
        }
        return HO
      }(OO, DO) || SD(OO, DO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SD(OO, DO) {
      if (OO) {
        if ("string" === typeof OO) return HD(OO, DO);
        var MO = Object.prototype.toString.call(OO).slice(8, -1);
        return "Object" === MO && OO.constructor && (MO = OO.constructor.name), "Map" === MO || "Set" === MO ? Array.from(OO) : "Arguments" === MO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(MO) ? HD(OO, DO) : void 0
      }
    }

    function HD(OO, DO) {
      (null == DO || DO > OO.length) && (DO = OO.length);
      for (var MO = 0, TO = new Array(DO); MO < DO; MO++) TO[MO] = OO[MO];
      return TO
    }

    function ID(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function uD(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? ID(Object(MO), !0).forEach((function(DO) {
          kD(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : ID(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }

    function kD(OO, DO, MO) {
      return DO in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function aD(OO, DO) {
      if (null == OO) return {};
      var MO, TO, SO = function(OO, DO) {
        if (null == OO) return {};
        var MO, TO, SO = {},
          HO = Object.keys(OO);
        for (TO = 0; TO < HO.length; TO++) MO = HO[TO], DO.indexOf(MO) >= 0 || (SO[MO] = OO[MO]);
        return SO
      }(OO, DO);
      if (Object.getOwnPropertySymbols) {
        var HO = Object.getOwnPropertySymbols(OO);
        for (TO = 0; TO < HO.length; TO++) MO = HO[TO], DO.indexOf(MO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
      }
      return SO
    }
    var QD = (0, TO.forwardRef)((function(OO, DO) {
      var MO = OO.children,
        SO = zD(aD(OO, GO)),
        HO = SO.open,
        IO = aD(SO, nO);
      return (0, TO.useImperativeHandle)(DO, (function() {
        return {
          open: HO
        }
      }), [HO]), TO.createElement(TO.Fragment, null, MO(uD(uD({}, IO), {}, {
        open: HO
      })))
    }));
    QD.displayName = "Dropzone";
    var LD = {
      disabled: !1,
      getFilesFromEvent: function(OO) {
        return IO(this, void 0, void 0, (function() {
          return uO(this, (function(DO) {
            return zO(OO) && zO(OO.dataTransfer) ? [2, xO(OO.dataTransfer, OO.type)] : function(OO) {
              return zO(OO) && zO(OO.target)
            }(OO) ? [2, EO(OO)] : Array.isArray(OO) && OO.every((function(OO) {
              return "getFile" in OO && "function" === typeof OO.getFile
            })) ? [2, PO(OO)] : [2, []]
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
    QD.defaultProps = LD, QD.propTypes = {
      children: HO().func,
      accept: HO().objectOf(HO().arrayOf(HO().string)),
      multiple: HO().bool,
      preventDropOnDocument: HO().bool,
      noClick: HO().bool,
      noKeyboard: HO().bool,
      noDrag: HO().bool,
      noDragEventsBubbling: HO().bool,
      minSize: HO().number,
      maxSize: HO().number,
      maxFiles: HO().number,
      disabled: HO().bool,
      getFilesFromEvent: HO().func,
      onFileDialogCancel: HO().func,
      onFileDialogOpen: HO().func,
      useFsAccessApi: HO().bool,
      autoFocus: HO().bool,
      onDragEnter: HO().func,
      onDragLeave: HO().func,
      onDragOver: HO().func,
      onDrop: HO().func,
      onDropAccepted: HO().func,
      onDropRejected: HO().func,
      onError: HO().func,
      validator: HO().func
    };
    var gD = {
      bK: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function zD() {
      var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        DO = uD(uD({}, LD), OO),
        MO = DO.accept,
        SO = DO.disabled,
        HO = DO.getFilesFromEvent,
        IO = DO.maxSize,
        uO = DO.minSize,
        kO = DO.multiple,
        aO = DO.maxFiles,
        QO = DO.onDragEnter,
        LO = DO.onDragLeave,
        gO = DO.onDragOver,
        zO = DO.onDrop,
        EO = DO.onDropAccepted,
        PO = DO.onDropRejected,
        xO = DO.onFileDialogCancel,
        XO = DO.onFileDialogOpen,
        pO = DO.useFsAccessApi,
        wO = DO.autoFocus,
        CO = DO.preventDropOnDocument,
        ZO = DO.noClick,
        KO = DO.noKeyboard,
        UO = DO.noDrag,
        sO = DO.noDragEventsBubbling,
        AO = DO.onError,
        jO = DO.validator,
        YO = (0, TO.useMemo)((function() {
          return function(OO) {
            if (mO(OO)) return Object.entries(OO).reduce((function(OO, DO) {
              var MO = iO(DO, 2),
                TO = MO[0],
                SO = MO[1];
              return [].concat(RO(OO), [TO], RO(SO))
            }), []).filter((function(OO) {
              return VO(OO) || bO(OO)
            })).join(",")
          }(MO)
        }), [MO]),
        WO = (0, TO.useMemo)((function() {
          return function(OO) {
            return mO(OO) ? [{
              description: "Files",
              accept: Object.entries(OO).filter((function(OO) {
                var DO = iO(OO, 2),
                  MO = DO[0],
                  TO = DO[1],
                  SO = !0;
                return VO(MO) || (console.warn('Skipped "'.concat(MO, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), SO = !1), Array.isArray(TO) && TO.every(bO) || (console.warn('Skipped "'.concat(MO, '" because an invalid file extension was provided.')), SO = !1), SO
              })).reduce((function(OO, DO) {
                var MO = iO(DO, 2),
                  TO = MO[0],
                  SO = MO[1];
                return eO(eO({}, OO), {}, yO({}, TO, SO))
              }), {})
            }] : OO
          }(MO)
        }), [MO]),
        fO = (0, TO.useMemo)((function() {
          return "function" === typeof XO ? XO : PD
        }), [XO]),
        NO = (0, TO.useMemo)((function() {
          return "function" === typeof xO ? xO : PD
        }), [xO]),
        lO = (0, TO.useRef)(null),
        dO = (0, TO.useRef)(null),
        qO = TD((0, TO.useReducer)(ED, gD), 2),
        hO = qO[0],
        rO = qO[1],
        GO = hO.bK,
        nO = hO.isFileDialogActive,
        SD = (0, TO.useRef)("undefined" !== typeof window && window.isSecureContext && pO && "showOpenFilePicker" in window),
        HD = function() {
          !SD.current && nO && setTimeout((function() {
            dO.current && (dO.current.files.length || (rO({
              type: "closeDialog"
            }), NO()))
          }), 300)
        };
      (0, TO.useEffect)((function() {
        return window.addEventListener("focus", HD, !1),
          function() {
            window.removeEventListener("focus", HD, !1)
          }
      }), [dO, nO, NO, SD]);
      var ID = (0, TO.useRef)([]),
        QD = function(OO) {
          lO.current && lO.current.contains(OO.target) || (OO.preventDefault(), ID.current = [])
        };
      (0, TO.useEffect)((function() {
        return CO && (document.addEventListener("dragover", oO, !1), document.addEventListener("drop", QD, !1)),
          function() {
            CO && (document.removeEventListener("dragover", oO), document.removeEventListener("drop", QD))
          }
      }), [lO, CO]), (0, TO.useEffect)((function() {
        return !SO && wO && lO.current && lO.current.focus(),
          function() {}
      }), [lO, wO, SO]);
      var zD = (0, TO.useCallback)((function(OO) {
          AO ? AO(OO) : console.error(OO)
        }), [AO]),
        xD = (0, TO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), yD(OO), ID.current = [].concat(MD(ID.current), [OO.target]), tO(OO) && Promise.resolve(HO(OO)).then((function(DO) {
            if (!FO(OO) || sO) {
              var MO = DO.length,
                TO = MO > 0 && function(OO) {
                  var DO = OO.files,
                    MO = OO.accept,
                    TO = OO.minSize,
                    SO = OO.maxSize,
                    HO = OO.multiple,
                    IO = OO.maxFiles,
                    uO = OO.validator;
                  return !(!HO && DO.length > 1 || HO && IO >= 1 && DO.length > IO) && DO.every((function(OO) {
                    var DO = iO(JO(OO, MO), 1)[0],
                      HO = iO(BO(OO, TO, SO), 1)[0],
                      IO = uO ? uO(OO) : null;
                    return DO && HO && !IO
                  }))
                }({
                  files: DO,
                  accept: YO,
                  minSize: uO,
                  maxSize: IO,
                  multiple: kO,
                  maxFiles: aO,
                  validator: jO
                });
              rO({
                isDragAccept: TO,
                isDragReject: MO > 0 && !TO,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), QO && QO(OO)
            }
          })).catch((function(OO) {
            return zD(OO)
          }))
        }), [HO, QO, zD, sO, YO, uO, IO, kO, aO, jO]),
        XD = (0, TO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), yD(OO);
          var DO = tO(OO);
          if (DO && OO.dataTransfer) try {
            OO.dataTransfer.dropEffect = "copy"
          } catch (MO) {}
          return DO && gO && gO(OO), !1
        }), [gO, sO]),
        pD = (0, TO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), yD(OO);
          var DO = ID.current.filter((function(OO) {
              return lO.current && lO.current.contains(OO)
            })),
            MO = DO.indexOf(OO.target); - 1 !== MO && DO.splice(MO, 1), ID.current = DO, DO.length > 0 || (rO({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), tO(OO) && LO && LO(OO))
        }), [lO, LO, sO]),
        wD = (0, TO.useCallback)((function(OO, DO) {
          var MO = [],
            TO = [];
          OO.forEach((function(OO) {
            var DO = TD(JO(OO, YO), 2),
              SO = DO[0],
              HO = DO[1],
              kO = TD(BO(OO, uO, IO), 2),
              aO = kO[0],
              QO = kO[1],
              LO = jO ? jO(OO) : null;
            if (SO && aO && !LO) MO.push(OO);
            else {
              var gO = [HO, QO];
              LO && (gO = gO.concat(LO)), TO.push({
                file: OO,
                errors: gO.filter((function(OO) {
                  return OO
                }))
              })
            }
          })), (!kO && MO.length > 1 || kO && aO >= 1 && MO.length > aO) && (MO.forEach((function(OO) {
            TO.push({
              file: OO,
              errors: [cO]
            })
          })), MO.splice(0)), rO({
            acceptedFiles: MO,
            fileRejections: TO,
            type: "setFiles"
          }), zO && zO(MO, TO, DO), TO.length > 0 && PO && PO(TO, DO), MO.length > 0 && EO && EO(MO, DO)
        }), [rO, kO, YO, uO, IO, aO, zO, EO, PO, jO]),
        CD = (0, TO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), yD(OO), ID.current = [], tO(OO) && Promise.resolve(HO(OO)).then((function(DO) {
            FO(OO) && !sO || wD(DO, OO)
          })).catch((function(OO) {
            return zD(OO)
          })), rO({
            type: "reset"
          })
        }), [HO, wD, zD, sO]),
        ZD = (0, TO.useCallback)((function() {
          if (SD.current) {
            rO({
              type: "openDialog"
            }), fO();
            var OO = {
              multiple: kO,
              types: WO
            };
            window.showOpenFilePicker(OO).then((function(OO) {
              return HO(OO)
            })).then((function(OO) {
              wD(OO, null), rO({
                type: "closeDialog"
              })
            })).catch((function(OO) {
              var DO;
              (DO = OO) instanceof DOMException && ("AbortError" === DO.name || DO.code === DO.ABORT_ERR) ? (NO(OO), rO({
                type: "closeDialog"
              })) : ! function(OO) {
                return OO instanceof DOMException && ("SecurityError" === OO.name || OO.code === OO.SECURITY_ERR)
              }(OO) ? zD(OO) : (SD.current = !1, dO.current ? (dO.current.value = null, dO.current.click()) : zD(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else dO.current && (rO({
            type: "openDialog"
          }), fO(), dO.current.value = null, dO.current.click())
        }), [rO, fO, NO, pO, wD, zD, WO, kO]),
        KD = (0, TO.useCallback)((function(OO) {
          lO.current && lO.current.isEqualNode(OO.target) && (" " !== OO.key && "Enter" !== OO.key && 32 !== OO.keyCode && 13 !== OO.keyCode || (OO.preventDefault(), ZD()))
        }), [lO, ZD]),
        UD = (0, TO.useCallback)((function() {
          rO({
            type: "focus"
          })
        }), []),
        sD = (0, TO.useCallback)((function() {
          rO({
            type: "blur"
          })
        }), []),
        AD = (0, TO.useCallback)((function() {
          ZO || (! function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(OO) {
              return -1 !== OO.indexOf("MSIE") || -1 !== OO.indexOf("Trident/")
            }(OO) || function(OO) {
              return -1 !== OO.indexOf("Edge/")
            }(OO)
          }() ? ZD() : setTimeout(ZD, 0))
        }), [ZO, ZD]),
        RD = function(OO) {
          return SO ? null : OO
        },
        jD = function(OO) {
          return KO ? null : RD(OO)
        },
        eD = function(OO) {
          return UO ? null : RD(OO)
        },
        yD = function(OO) {
          sO && OO.stopPropagation()
        },
        iD = (0, TO.useMemo)((function() {
          return function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              DO = OO.refKey,
              MO = void 0 === DO ? "ref" : DO,
              TO = OO.role,
              HO = OO.onKeyDown,
              IO = OO.onFocus,
              uO = OO.onBlur,
              kO = OO.onClick,
              aO = OO.onDragEnter,
              QO = OO.onDragOver,
              LO = OO.onDragLeave,
              gO = OO.onDrop,
              zO = aD(OO, OD);
            return uD(uD(kD({
              onKeyDown: jD(vO(HO, KD)),
              onFocus: jD(vO(IO, UD)),
              onBlur: jD(vO(uO, sD)),
              onClick: RD(vO(kO, AD)),
              onDragEnter: eD(vO(aO, xD)),
              onDragOver: eD(vO(QO, XD)),
              onDragLeave: eD(vO(LO, pD)),
              onDrop: eD(vO(gO, CD)),
              role: "string" === typeof TO && "" !== TO ? TO : "presentation"
            }, MO, lO), SO || KO ? {} : {
              tabIndex: 0
            }), zO)
          }
        }), [lO, KD, UD, sD, AD, xD, XD, pD, CD, KO, UO, SO]),
        YD = (0, TO.useCallback)((function(OO) {
          OO.stopPropagation()
        }), []),
        WD = (0, TO.useMemo)((function() {
          return function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              DO = OO.refKey,
              MO = void 0 === DO ? "ref" : DO,
              TO = OO.onChange,
              SO = OO.onClick,
              HO = aD(OO, DD);
            return uD(uD({}, kD({
              accept: YO,
              multiple: kO,
              type: "file",
              style: {
                display: "none"
              },
              onChange: RD(vO(TO, CD)),
              onClick: RD(vO(SO, YD)),
              tabIndex: -1
            }, MO, dO)), HO)
          }
        }), [dO, MO, kO, CD, SO]);
      return uD(uD({}, hO), {}, {
        bK: GO && !SO,
        getRootProps: iD,
        getInputProps: WD,
        rootRef: lO,
        inputRef: dO,
        open: RD(ZD)
      })
    }

    function ED(OO, DO) {
      switch (DO.type) {
        case "focus":
          return uD(uD({}, OO), {}, {
            bK: !0
          });
        case "blur":
          return uD(uD({}, OO), {}, {
            bK: !1
          });
        case "openDialog":
          return uD(uD({}, gD), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return uD(uD({}, OO), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return uD(uD({}, OO), {}, {
            isDragActive: DO.isDragActive,
            isDragAccept: DO.isDragAccept,
            isDragReject: DO.isDragReject
          });
        case "setFiles":
          return uD(uD({}, OO), {}, {
            acceptedFiles: DO.acceptedFiles,
            fileRejections: DO.fileRejections
          });
        case "reset":
          return uD({}, gD);
        default:
          return OO
      }
    }

    function PD() {}
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);