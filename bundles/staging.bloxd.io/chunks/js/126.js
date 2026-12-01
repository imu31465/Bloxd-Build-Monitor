export const id = 126;
export const ids = [126];
export const modules = {
  6147: (ee, Me) => {
    Me.b = function(ee, Me) {
      if (ee && Me) {
        var Pe = Array.isArray(Me) ? Me : Me.split(","),
          Be = ee.name || "",
          fe = (ee.type || "").toLowerCase(),
          Ee = fe.replace(/\/.*$/, "");
        return Pe.some((function(ee) {
          var Me = ee.trim().toLowerCase();
          return "." === Me.charAt(0) ? Be.toLowerCase().endsWith(Me) : Me.endsWith("/*") ? Ee === Me.replace(/\/.*$/, "") : fe === Me
        }))
      }
      return !0
    }
  },
  6122: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => iM
    });
    var Be = Pe(59),
      fe = Pe(6131),
      Ee = Pe.n(fe);

    function Ne(ee, Me, Pe, Be) {
      return new(Pe || (Pe = Promise))((function(fe, Ee) {
        function Ne(ee) {
          try {
            Fe(Be.next(ee))
          } catch (Me) {
            Ee(Me)
          }
        }

        function Qe(ee) {
          try {
            Fe(Be.throw(ee))
          } catch (Me) {
            Ee(Me)
          }
        }

        function Fe(ee) {
          var Me;
          ee.done ? fe(ee.value) : (Me = ee.value, Me instanceof Pe ? Me : new Pe((function(ee) {
            ee(Me)
          }))).then(Ne, Qe)
        }
        Fe((Be = Be.apply(ee, Me || [])).next())
      }))
    }

    function Qe(ee, Me) {
      var Pe, Be, fe, Ee, Ne = {
        label: 0,
        sent: function() {
          if (1 & fe[0]) throw fe[1];
          return fe[1]
        },
        trys: [],
        ops: []
      };
      return Ee = {
        next: Qe(0),
        throw: Qe(1),
        return: Qe(2)
      }, "function" === typeof Symbol && (Ee[Symbol.iterator] = function() {
        return this
      }), Ee;

      function Qe(Qe) {
        return function(Fe) {
          return function(Qe) {
            if (Pe) throw new TypeError("Generator is already executing.");
            for (; Ee && (Ee = 0, Qe[0] && (Ne = 0)), Ne;) try {
              if (Pe = 1, Be && (fe = 2 & Qe[0] ? Be.return : Qe[0] ? Be.throw || ((fe = Be.return) && fe.call(Be), 0) : Be.next) && !(fe = fe.call(Be, Qe[1])).done) return fe;
              switch (Be = 0, fe && (Qe = [2 & Qe[0], fe.value]), Qe[0]) {
                case 0:
                case 1:
                  fe = Qe;
                  break;
                case 4:
                  return Ne.label++, {
                    value: Qe[1],
                    done: !1
                  };
                case 5:
                  Ne.label++, Be = Qe[1], Qe = [0];
                  continue;
                case 7:
                  Qe = Ne.ops.pop(), Ne.trys.pop();
                  continue;
                default:
                  if (!(fe = (fe = Ne.trys).length > 0 && fe[fe.length - 1]) && (6 === Qe[0] || 2 === Qe[0])) {
                    Ne = 0;
                    continue
                  }
                  if (3 === Qe[0] && (!fe || Qe[1] > fe[0] && Qe[1] < fe[3])) {
                    Ne.label = Qe[1];
                    break
                  }
                  if (6 === Qe[0] && Ne.label < fe[1]) {
                    Ne.label = fe[1], fe = Qe;
                    break
                  }
                  if (fe && Ne.label < fe[2]) {
                    Ne.label = fe[2], Ne.ops.push(Qe);
                    break
                  }
                  fe[2] && Ne.ops.pop(), Ne.trys.pop();
                  continue
              }
              Qe = Me.call(ee, Ne)
            } catch (Fe) {
              Qe = [6, Fe], Be = 0
            } finally {
              Pe = fe = 0
            }
            if (5 & Qe[0]) throw Qe[1];
            return {
              value: Qe[0] ? Qe[1] : void 0,
              done: !0
            }
          }([Qe, Fe])
        }
      }
    }
    Object.create;

    function Fe(ee, Me) {
      var Pe = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!Pe) return ee;
      var Be, fe, Ee = Pe.call(ee),
        Ne = [];
      try {
        for (;
          (void 0 === Me || Me-- > 0) && !(Be = Ee.next()).done;) Ne.push(Be.value)
      } catch (Qe) {
        fe = {
          error: Qe
        }
      } finally {
        try {
          Be && !Be.done && (Pe = Ee.return) && Pe.call(Ee)
        } finally {
          if (fe) throw fe.error
        }
      }
      return Ne
    }

    function ge(ee, Me, Pe) {
      if (Pe || 2 === arguments.length)
        for (var Be, fe = 0, Ee = Me.length; fe < Ee; fe++) !Be && fe in Me || (Be || (Be = Array.prototype.slice.call(Me, 0, fe)), Be[fe] = Me[fe]);
      return ee.concat(Be || Array.prototype.slice.call(Me))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Ue = new Map([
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
      ["lN", "application/vnd.ms-outlook"]
    ]);

    function Ke(ee, Me) {
      var Pe = function(ee) {
        var Me = ee.name;
        if (Me && -1 !== Me.lastIndexOf(".") && !ee.type) {
          var Pe = Me.split(".").pop().toLowerCase(),
            Be = Ue.get(Pe);
          Be && Object.defineProperty(ee, "type", {
            value: Be,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ee
      }(ee);
      if ("string" !== typeof Pe.path) {
        var Be = ee.webkitRelativePath;
        Object.defineProperty(Pe, "path", {
          value: "string" === typeof Me ? Me : "string" === typeof Be && Be.length > 0 ? Be : ee.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Pe
    }
    var ke = [".DS_Store", "Thumbs.db"];

    function ie(ee) {
      return "object" === typeof ee && null !== ee
    }

    function de(ee) {
      return ue(ee.target.files).map((function(ee) {
        return Ke(ee)
      }))
    }

    function me(ee) {
      return Ne(this, void 0, void 0, (function() {
        return Qe(this, (function(Me) {
          switch (Me.label) {
            case 0:
              return [4, Promise.all(ee.map((function(ee) {
                return ee.getFile()
              })))];
            case 1:
              return [2, Me.sent().map((function(ee) {
                return Ke(ee)
              }))]
          }
        }))
      }))
    }

    function Oe(ee, Me) {
      return Ne(this, void 0, void 0, (function() {
        var Pe;
        return Qe(this, (function(Be) {
          switch (Be.label) {
            case 0:
              return ee.items ? (Pe = ue(ee.items).filter((function(ee) {
                return "file" === ee.kind
              })), "drop" !== Me ? [2, Pe] : [4, Promise.all(Pe.map(Ze))]) : [3, 2];
            case 1:
              return [2, Re(Se(Be.sent()))];
            case 2:
              return [2, Re(ue(ee.files).map((function(ee) {
                return Ke(ee)
              })))]
          }
        }))
      }))
    }

    function Re(ee) {
      return ee.filter((function(ee) {
        return -1 === ke.indexOf(ee.name)
      }))
    }

    function ue(ee) {
      if (null === ee) return [];
      for (var Me = [], Pe = 0; Pe < ee.length; Pe++) {
        var Be = ee[Pe];
        Me.push(Be)
      }
      return Me
    }

    function Ze(ee) {
      if ("function" !== typeof ee.webkitGetAsEntry) return re(ee);
      var Me = ee.webkitGetAsEntry();
      return Me && Me.isDirectory ? De(Me) : re(ee)
    }

    function Se(ee) {
      return ee.reduce((function(ee, Me) {
        return ge(ge([], Fe(ee), !1), Fe(Array.isArray(Me) ? Se(Me) : [Me]), !1)
      }), [])
    }

    function re(ee) {
      var Me = ee.getAsFile();
      if (!Me) return Promise.reject("".concat(ee, " is not a File"));
      var Pe = Ke(Me);
      return Promise.resolve(Pe)
    }

    function Ie(ee) {
      return Ne(this, void 0, void 0, (function() {
        return Qe(this, (function(Me) {
          return [2, ee.isDirectory ? De(ee) : be(ee)]
        }))
      }))
    }

    function De(ee) {
      var Me = ee.createReader();
      return new Promise((function(ee, Pe) {
        var Be = [];
        ! function fe() {
          var Ee = this;
          Me.readEntries((function(Me) {
            return Ne(Ee, void 0, void 0, (function() {
              var Ee, Ne, Fe;
              return Qe(this, (function(Qe) {
                switch (Qe.label) {
                  case 0:
                    if (Me.length) return [3, 5];
                    Qe.label = 1;
                  case 1:
                    return Qe.trys.push([1, 3, , 4]), [4, Promise.all(Be)];
                  case 2:
                    return Ee = Qe.sent(), ee(Ee), [3, 4];
                  case 3:
                    return Ne = Qe.sent(), Pe(Ne), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Fe = Promise.all(Me.map(Ie)), Be.push(Fe), fe(), Qe.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ee) {
            Pe(ee)
          }))
        }()
      }))
    }

    function be(ee) {
      return Ne(this, void 0, void 0, (function() {
        return Qe(this, (function(Me) {
          return [2, new Promise((function(Me, Pe) {
            ee.file((function(Pe) {
              var Be = Ke(Pe, ee.fullPath);
              Me(Be)
            }), (function(ee) {
              Pe(ee)
            }))
          }))]
        }))
      }))
    }
    var ve = Pe(6147);

    function ne(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return Xe(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || Je(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ae(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function ae(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? Ae(Object(Pe), !0).forEach((function(Me) {
          oe(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : Ae(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }

    function oe(ee, Me, Pe) {
      return Me in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function we(ee, Me) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Me) {
        var Pe = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == Pe) return;
        var Be, fe, Ee = [],
          Ne = !0,
          Qe = !1;
        try {
          for (Pe = Pe.call(ee); !(Ne = (Be = Pe.next()).done) && (Ee.push(Be.value), !Me || Ee.length !== Me); Ne = !0);
        } catch (Fe) {
          Qe = !0, fe = Fe
        } finally {
          try {
            Ne || null == Pe.return || Pe.return()
          } finally {
            if (Qe) throw fe
          }
        }
        return Ee
      }(ee, Me) || Je(ee, Me) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Je(ee, Me) {
      if (ee) {
        if ("string" === typeof ee) return Xe(ee, Me);
        var Pe = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === Pe && ee.constructor && (Pe = ee.constructor.name), "Map" === Pe || "Set" === Pe ? Array.from(ee) : "Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe) ? Xe(ee, Me) : void 0
      }
    }

    function Xe(ee, Me) {
      (null == Me || Me > ee.length) && (Me = ee.length);
      for (var Pe = 0, Be = new Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
      return Be
    }
    var le = "file-invalid-type",
      Ge = "file-too-large",
      Ve = "file-too-small",
      ye = "too-many-files",
      Le = function(ee) {
        ee = Array.isArray(ee) && 1 === ee.length ? ee[0] : ee;
        var Me = Array.isArray(ee) ? "one of ".concat(ee.join(", ")) : ee;
        return {
          code: le,
          message: "File type must be ".concat(Me)
        }
      },
      Ce = function(ee) {
        return {
          code: Ge,
          message: "File is larger than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      We = function(ee) {
        return {
          code: Ve,
          message: "File is smaller than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      Ye = {
        code: ye,
        message: "Too many files"
      };

    function Te(ee, Me) {
      var Pe = "application/x-moz-file" === ee.type || (0, ve.b)(ee, Me);
      return [Pe, Pe ? null : Le(Me)]
    }

    function xe(ee, Me, Pe) {
      if (He(ee.size))
        if (He(Me) && He(Pe)) {
          if (ee.size > Pe) return [!1, Ce(Pe)];
          if (ee.size < Me) return [!1, We(Me)]
        } else {
          if (He(Me) && ee.size < Me) return [!1, We(Me)];
          if (He(Pe) && ee.size > Pe) return [!1, Ce(Pe)]
        } return [!0, null]
    }

    function He(ee) {
      return void 0 !== ee && null !== ee
    }

    function qe(ee) {
      return "function" === typeof ee.isPropagationStopped ? ee.isPropagationStopped() : "undefined" !== typeof ee.cancelBubble && ee.cancelBubble
    }

    function ze(ee) {
      return ee.dataTransfer ? Array.prototype.some.call(ee.dataTransfer.types, (function(ee) {
        return "Files" === ee || "application/x-moz-file" === ee
      })) : !!ee.target && !!ee.target.files
    }

    function pe(ee) {
      ee.preventDefault()
    }

    function ce() {
      for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
      return function(ee) {
        for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
        return Me.some((function(Me) {
          return !qe(ee) && Me && Me.apply(void 0, [ee].concat(Be)), qe(ee)
        }))
      }
    }

    function je(ee) {
      return "audio/*" === ee || "video/*" === ee || "image/*" === ee || "text/*" === ee || /\w+\/[-+.\w]+/g.test(ee)
    }

    function se(ee) {
      return /^.*\.[\w]+$/.test(ee)
    }
    var he = ["children"],
      te = ["open"],
      eM = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      MM = ["refKey", "onChange", "onClick"];

    function PM(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return EM(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || fM(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BM(ee, Me) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Me) {
        var Pe = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == Pe) return;
        var Be, fe, Ee = [],
          Ne = !0,
          Qe = !1;
        try {
          for (Pe = Pe.call(ee); !(Ne = (Be = Pe.next()).done) && (Ee.push(Be.value), !Me || Ee.length !== Me); Ne = !0);
        } catch (Fe) {
          Qe = !0, fe = Fe
        } finally {
          try {
            Ne || null == Pe.return || Pe.return()
          } finally {
            if (Qe) throw fe
          }
        }
        return Ee
      }(ee, Me) || fM(ee, Me) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fM(ee, Me) {
      if (ee) {
        if ("string" === typeof ee) return EM(ee, Me);
        var Pe = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === Pe && ee.constructor && (Pe = ee.constructor.name), "Map" === Pe || "Set" === Pe ? Array.from(ee) : "Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe) ? EM(ee, Me) : void 0
      }
    }

    function EM(ee, Me) {
      (null == Me || Me > ee.length) && (Me = ee.length);
      for (var Pe = 0, Be = new Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
      return Be
    }

    function NM(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function QM(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? NM(Object(Pe), !0).forEach((function(Me) {
          FM(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : NM(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }

    function FM(ee, Me, Pe) {
      return Me in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function gM(ee, Me) {
      if (null == ee) return {};
      var Pe, Be, fe = function(ee, Me) {
        if (null == ee) return {};
        var Pe, Be, fe = {},
          Ee = Object.keys(ee);
        for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], Me.indexOf(Pe) >= 0 || (fe[Pe] = ee[Pe]);
        return fe
      }(ee, Me);
      if (Object.getOwnPropertySymbols) {
        var Ee = Object.getOwnPropertySymbols(ee);
        for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], Me.indexOf(Pe) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
      }
      return fe
    }
    var UM = (0, Be.forwardRef)((function(ee, Me) {
      var Pe = ee.children,
        fe = iM(gM(ee, he)),
        Ee = fe.open,
        Ne = gM(fe, te);
      return (0, Be.useImperativeHandle)(Me, (function() {
        return {
          open: Ee
        }
      }), [Ee]), Be.createElement(Be.Fragment, null, Pe(QM(QM({}, Ne), {}, {
        open: Ee
      })))
    }));
    UM.displayName = "Dropzone";
    var KM = {
      disabled: !1,
      getFilesFromEvent: function(ee) {
        return Ne(this, void 0, void 0, (function() {
          return Qe(this, (function(Me) {
            return ie(ee) && ie(ee.dataTransfer) ? [2, Oe(ee.dataTransfer, ee.type)] : function(ee) {
              return ie(ee) && ie(ee.target)
            }(ee) ? [2, de(ee)] : Array.isArray(ee) && ee.every((function(ee) {
              return "getFile" in ee && "function" === typeof ee.getFile
            })) ? [2, me(ee)] : [2, []]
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
    UM.defaultProps = KM, UM.propTypes = {
      children: Ee().func,
      accept: Ee().objectOf(Ee().arrayOf(Ee().string)),
      multiple: Ee().bool,
      preventDropOnDocument: Ee().bool,
      noClick: Ee().bool,
      noKeyboard: Ee().bool,
      noDrag: Ee().bool,
      noDragEventsBubbling: Ee().bool,
      minSize: Ee().number,
      maxSize: Ee().number,
      maxFiles: Ee().number,
      disabled: Ee().bool,
      getFilesFromEvent: Ee().func,
      onFileDialogCancel: Ee().func,
      onFileDialogOpen: Ee().func,
      useFsAccessApi: Ee().bool,
      autoFocus: Ee().bool,
      onDragEnter: Ee().func,
      onDragLeave: Ee().func,
      onDragOver: Ee().func,
      onDrop: Ee().func,
      onDropAccepted: Ee().func,
      onDropRejected: Ee().func,
      onError: Ee().func,
      validator: Ee().func
    };
    var kM = {
      eC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function iM() {
      var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Me = QM(QM({}, KM), ee),
        Pe = Me.accept,
        fe = Me.disabled,
        Ee = Me.getFilesFromEvent,
        Ne = Me.maxSize,
        Qe = Me.minSize,
        Fe = Me.multiple,
        ge = Me.maxFiles,
        Ue = Me.onDragEnter,
        Ke = Me.onDragLeave,
        ke = Me.onDragOver,
        ie = Me.onDrop,
        de = Me.onDropAccepted,
        me = Me.onDropRejected,
        Oe = Me.onFileDialogCancel,
        Re = Me.onFileDialogOpen,
        ue = Me.useFsAccessApi,
        Ze = Me.autoFocus,
        Se = Me.preventDropOnDocument,
        re = Me.noClick,
        Ie = Me.noKeyboard,
        De = Me.noDrag,
        be = Me.noDragEventsBubbling,
        ve = Me.onError,
        Ae = Me.validator,
        Je = (0, Be.useMemo)((function() {
          return function(ee) {
            if (He(ee)) return Object.entries(ee).reduce((function(ee, Me) {
              var Pe = we(Me, 2),
                Be = Pe[0],
                fe = Pe[1];
              return [].concat(ne(ee), [Be], ne(fe))
            }), []).filter((function(ee) {
              return je(ee) || se(ee)
            })).join(",")
          }(Pe)
        }), [Pe]),
        Xe = (0, Be.useMemo)((function() {
          return function(ee) {
            return He(ee) ? [{
              description: "Files",
              accept: Object.entries(ee).filter((function(ee) {
                var Me = we(ee, 2),
                  Pe = Me[0],
                  Be = Me[1],
                  fe = !0;
                return je(Pe) || (console.warn('Skipped "'.concat(Pe, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), fe = !1), Array.isArray(Be) && Be.every(se) || (console.warn('Skipped "'.concat(Pe, '" because an invalid file extension was provided.')), fe = !1), fe
              })).reduce((function(ee, Me) {
                var Pe = we(Me, 2),
                  Be = Pe[0],
                  fe = Pe[1];
                return ae(ae({}, ee), {}, oe({}, Be, fe))
              }), {})
            }] : ee
          }(Pe)
        }), [Pe]),
        le = (0, Be.useMemo)((function() {
          return "function" === typeof Re ? Re : mM
        }), [Re]),
        Ge = (0, Be.useMemo)((function() {
          return "function" === typeof Oe ? Oe : mM
        }), [Oe]),
        Ve = (0, Be.useRef)(null),
        ye = (0, Be.useRef)(null),
        Le = BM((0, Be.useReducer)(dM, kM), 2),
        Ce = Le[0],
        We = Le[1],
        he = Ce.eC,
        te = Ce.isFileDialogActive,
        fM = (0, Be.useRef)("undefined" !== typeof window && window.isSecureContext && ue && "showOpenFilePicker" in window),
        EM = function() {
          !fM.current && te && setTimeout((function() {
            ye.current && (ye.current.files.length || (We({
              type: "closeDialog"
            }), Ge()))
          }), 300)
        };
      (0, Be.useEffect)((function() {
        return window.addEventListener("focus", EM, !1),
          function() {
            window.removeEventListener("focus", EM, !1)
          }
      }), [ye, te, Ge, fM]);
      var NM = (0, Be.useRef)([]),
        UM = function(ee) {
          Ve.current && Ve.current.contains(ee.target) || (ee.preventDefault(), NM.current = [])
        };
      (0, Be.useEffect)((function() {
        return Se && (document.addEventListener("dragover", pe, !1), document.addEventListener("drop", UM, !1)),
          function() {
            Se && (document.removeEventListener("dragover", pe), document.removeEventListener("drop", UM))
          }
      }), [Ve, Se]), (0, Be.useEffect)((function() {
        return !fe && Ze && Ve.current && Ve.current.focus(),
          function() {}
      }), [Ve, Ze, fe]);
      var iM = (0, Be.useCallback)((function(ee) {
          ve ? ve(ee) : console.error(ee)
        }), [ve]),
        OM = (0, Be.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), oM(ee), NM.current = [].concat(PM(NM.current), [ee.target]), ze(ee) && Promise.resolve(Ee(ee)).then((function(Me) {
            if (!qe(ee) || be) {
              var Pe = Me.length,
                Be = Pe > 0 && function(ee) {
                  var Me = ee.files,
                    Pe = ee.accept,
                    Be = ee.minSize,
                    fe = ee.maxSize,
                    Ee = ee.multiple,
                    Ne = ee.maxFiles,
                    Qe = ee.validator;
                  return !(!Ee && Me.length > 1 || Ee && Ne >= 1 && Me.length > Ne) && Me.every((function(ee) {
                    var Me = we(Te(ee, Pe), 1)[0],
                      Ee = we(xe(ee, Be, fe), 1)[0],
                      Ne = Qe ? Qe(ee) : null;
                    return Me && Ee && !Ne
                  }))
                }({
                  files: Me,
                  accept: Je,
                  minSize: Qe,
                  maxSize: Ne,
                  multiple: Fe,
                  maxFiles: ge,
                  validator: Ae
                });
              We({
                isDragAccept: Be,
                isDragReject: Pe > 0 && !Be,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Ue && Ue(ee)
            }
          })).catch((function(ee) {
            return iM(ee)
          }))
        }), [Ee, Ue, iM, be, Je, Qe, Ne, Fe, ge, Ae]),
        RM = (0, Be.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), oM(ee);
          var Me = ze(ee);
          if (Me && ee.dataTransfer) try {
            ee.dataTransfer.dropEffect = "copy"
          } catch (Pe) {}
          return Me && ke && ke(ee), !1
        }), [ke, be]),
        uM = (0, Be.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), oM(ee);
          var Me = NM.current.filter((function(ee) {
              return Ve.current && Ve.current.contains(ee)
            })),
            Pe = Me.indexOf(ee.target); - 1 !== Pe && Me.splice(Pe, 1), NM.current = Me, Me.length > 0 || (We({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), ze(ee) && Ke && Ke(ee))
        }), [Ve, Ke, be]),
        ZM = (0, Be.useCallback)((function(ee, Me) {
          var Pe = [],
            Be = [];
          ee.forEach((function(ee) {
            var Me = BM(Te(ee, Je), 2),
              fe = Me[0],
              Ee = Me[1],
              Fe = BM(xe(ee, Qe, Ne), 2),
              ge = Fe[0],
              Ue = Fe[1],
              Ke = Ae ? Ae(ee) : null;
            if (fe && ge && !Ke) Pe.push(ee);
            else {
              var ke = [Ee, Ue];
              Ke && (ke = ke.concat(Ke)), Be.push({
                file: ee,
                errors: ke.filter((function(ee) {
                  return ee
                }))
              })
            }
          })), (!Fe && Pe.length > 1 || Fe && ge >= 1 && Pe.length > ge) && (Pe.forEach((function(ee) {
            Be.push({
              file: ee,
              errors: [Ye]
            })
          })), Pe.splice(0)), We({
            acceptedFiles: Pe,
            fileRejections: Be,
            type: "setFiles"
          }), ie && ie(Pe, Be, Me), Be.length > 0 && me && me(Be, Me), Pe.length > 0 && de && de(Pe, Me)
        }), [We, Fe, Je, Qe, Ne, ge, ie, de, me, Ae]),
        SM = (0, Be.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), oM(ee), NM.current = [], ze(ee) && Promise.resolve(Ee(ee)).then((function(Me) {
            qe(ee) && !be || ZM(Me, ee)
          })).catch((function(ee) {
            return iM(ee)
          })), We({
            type: "reset"
          })
        }), [Ee, ZM, iM, be]),
        rM = (0, Be.useCallback)((function() {
          if (fM.current) {
            We({
              type: "openDialog"
            }), le();
            var ee = {
              multiple: Fe,
              types: Xe
            };
            window.showOpenFilePicker(ee).then((function(ee) {
              return Ee(ee)
            })).then((function(ee) {
              ZM(ee, null), We({
                type: "closeDialog"
              })
            })).catch((function(ee) {
              var Me;
              (Me = ee) instanceof DOMException && ("AbortError" === Me.name || Me.code === Me.ABORT_ERR) ? (Ge(ee), We({
                type: "closeDialog"
              })) : ! function(ee) {
                return ee instanceof DOMException && ("SecurityError" === ee.name || ee.code === ee.SECURITY_ERR)
              }(ee) ? iM(ee) : (fM.current = !1, ye.current ? (ye.current.value = null, ye.current.click()) : iM(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else ye.current && (We({
            type: "openDialog"
          }), le(), ye.current.value = null, ye.current.click())
        }), [We, le, Ge, ue, ZM, iM, Xe, Fe]),
        IM = (0, Be.useCallback)((function(ee) {
          Ve.current && Ve.current.isEqualNode(ee.target) && (" " !== ee.key && "Enter" !== ee.key && 32 !== ee.keyCode && 13 !== ee.keyCode || (ee.preventDefault(), rM()))
        }), [Ve, rM]),
        DM = (0, Be.useCallback)((function() {
          We({
            type: "focus"
          })
        }), []),
        bM = (0, Be.useCallback)((function() {
          We({
            type: "blur"
          })
        }), []),
        vM = (0, Be.useCallback)((function() {
          re || (! function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ee) {
              return -1 !== ee.indexOf("MSIE") || -1 !== ee.indexOf("Trident/")
            }(ee) || function(ee) {
              return -1 !== ee.indexOf("Edge/")
            }(ee)
          }() ? rM() : setTimeout(rM, 0))
        }), [re, rM]),
        nM = function(ee) {
          return fe ? null : ee
        },
        AM = function(ee) {
          return Ie ? null : nM(ee)
        },
        aM = function(ee) {
          return De ? null : nM(ee)
        },
        oM = function(ee) {
          be && ee.stopPropagation()
        },
        wM = (0, Be.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Me = ee.refKey,
              Pe = void 0 === Me ? "ref" : Me,
              Be = ee.role,
              Ee = ee.onKeyDown,
              Ne = ee.onFocus,
              Qe = ee.onBlur,
              Fe = ee.onClick,
              ge = ee.onDragEnter,
              Ue = ee.onDragOver,
              Ke = ee.onDragLeave,
              ke = ee.onDrop,
              ie = gM(ee, eM);
            return QM(QM(FM({
              onKeyDown: AM(ce(Ee, IM)),
              onFocus: AM(ce(Ne, DM)),
              onBlur: AM(ce(Qe, bM)),
              onClick: nM(ce(Fe, vM)),
              onDragEnter: aM(ce(ge, OM)),
              onDragOver: aM(ce(Ue, RM)),
              onDragLeave: aM(ce(Ke, uM)),
              onDrop: aM(ce(ke, SM)),
              role: "string" === typeof Be && "" !== Be ? Be : "presentation"
            }, Pe, Ve), fe || Ie ? {} : {
              tabIndex: 0
            }), ie)
          }
        }), [Ve, IM, DM, bM, vM, OM, RM, uM, SM, Ie, De, fe]),
        JM = (0, Be.useCallback)((function(ee) {
          ee.stopPropagation()
        }), []),
        XM = (0, Be.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Me = ee.refKey,
              Pe = void 0 === Me ? "ref" : Me,
              Be = ee.onChange,
              fe = ee.onClick,
              Ee = gM(ee, MM);
            return QM(QM({}, FM({
              accept: Je,
              multiple: Fe,
              type: "file",
              style: {
                display: "none"
              },
              onChange: nM(ce(Be, SM)),
              onClick: nM(ce(fe, JM)),
              tabIndex: -1
            }, Pe, ye)), Ee)
          }
        }), [ye, Pe, Fe, SM, fe]);
      return QM(QM({}, Ce), {}, {
        eC: he && !fe,
        getRootProps: wM,
        getInputProps: XM,
        rootRef: Ve,
        inputRef: ye,
        open: nM(rM)
      })
    }

    function dM(ee, Me) {
      switch (Me.type) {
        case "focus":
          return QM(QM({}, ee), {}, {
            eC: !0
          });
        case "blur":
          return QM(QM({}, ee), {}, {
            eC: !1
          });
        case "openDialog":
          return QM(QM({}, kM), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return QM(QM({}, ee), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return QM(QM({}, ee), {}, {
            isDragActive: Me.isDragActive,
            isDragAccept: Me.isDragAccept,
            isDragReject: Me.isDragReject
          });
        case "setFiles":
          return QM(QM({}, ee), {}, {
            acceptedFiles: Me.acceptedFiles,
            fileRejections: Me.fileRejections
          });
        case "reset":
          return QM({}, kM);
        default:
          return ee
      }
    }

    function mM() {}
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);