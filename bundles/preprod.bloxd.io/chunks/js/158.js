export const id = 158;
export const ids = [158];
export const modules = {
  8088: (ee, Pe) => {
    Pe.e = function(ee, Pe) {
      if (ee && Pe) {
        var Ne = Array.isArray(Pe) ? Pe : Pe.split(","),
          Me = ee.name || "",
          qe = (ee.type || "").toLowerCase(),
          ye = qe.replace(/\/.*$/, "");
        return Ne.some((function(ee) {
          var Pe = ee.trim().toLowerCase();
          return "." === Pe.charAt(0) ? Me.toLowerCase().endsWith(Pe) : Pe.endsWith("/*") ? ye === Pe.replace(/\/.*$/, "") : qe === Pe
        }))
      }
      return !0
    }
  },
  8062: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => LP
    });
    var Me = Ne(64),
      qe = Ne(8068),
      ye = Ne.n(qe);

    function Ye(ee, Pe, Ne, Me) {
      return new(Ne || (Ne = Promise))((function(qe, ye) {
        function Ye(ee) {
          try {
            le(Me.next(ee))
          } catch (Pe) {
            ye(Pe)
          }
        }

        function te(ee) {
          try {
            le(Me.throw(ee))
          } catch (Pe) {
            ye(Pe)
          }
        }

        function le(ee) {
          var Pe;
          ee.done ? qe(ee.value) : (Pe = ee.value, Pe instanceof Ne ? Pe : new Ne((function(ee) {
            ee(Pe)
          }))).then(Ye, te)
        }
        le((Me = Me.apply(ee, Pe || [])).next())
      }))
    }

    function te(ee, Pe) {
      var Ne, Me, qe, ye, Ye = {
        label: 0,
        sent: function() {
          if (1 & qe[0]) throw qe[1];
          return qe[1]
        },
        trys: [],
        ops: []
      };
      return ye = {
        next: te(0),
        throw: te(1),
        return: te(2)
      }, "function" === typeof Symbol && (ye[Symbol.iterator] = function() {
        return this
      }), ye;

      function te(te) {
        return function(le) {
          return function(te) {
            if (Ne) throw new TypeError("Generator is already executing.");
            for (; ye && (ye = 0, te[0] && (Ye = 0)), Ye;) try {
              if (Ne = 1, Me && (qe = 2 & te[0] ? Me.return : te[0] ? Me.throw || ((qe = Me.return) && qe.call(Me), 0) : Me.next) && !(qe = qe.call(Me, te[1])).done) return qe;
              switch (Me = 0, qe && (te = [2 & te[0], qe.value]), te[0]) {
                case 0:
                case 1:
                  qe = te;
                  break;
                case 4:
                  return Ye.label++, {
                    value: te[1],
                    done: !1
                  };
                case 5:
                  Ye.label++, Me = te[1], te = [0];
                  continue;
                case 7:
                  te = Ye.ops.pop(), Ye.trys.pop();
                  continue;
                default:
                  if (!(qe = (qe = Ye.trys).length > 0 && qe[qe.length - 1]) && (6 === te[0] || 2 === te[0])) {
                    Ye = 0;
                    continue
                  }
                  if (3 === te[0] && (!qe || te[1] > qe[0] && te[1] < qe[3])) {
                    Ye.label = te[1];
                    break
                  }
                  if (6 === te[0] && Ye.label < qe[1]) {
                    Ye.label = qe[1], qe = te;
                    break
                  }
                  if (qe && Ye.label < qe[2]) {
                    Ye.label = qe[2], Ye.ops.push(te);
                    break
                  }
                  qe[2] && Ye.ops.pop(), Ye.trys.pop();
                  continue
              }
              te = Pe.call(ee, Ye)
            } catch (le) {
              te = [6, le], Me = 0
            } finally {
              Ne = qe = 0
            }
            if (5 & te[0]) throw te[1];
            return {
              value: te[0] ? te[1] : void 0,
              done: !0
            }
          }([te, le])
        }
      }
    }
    Object.create;

    function le(ee, Pe) {
      var Ne = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!Ne) return ee;
      var Me, qe, ye = Ne.call(ee),
        Ye = [];
      try {
        for (;
          (void 0 === Pe || Pe-- > 0) && !(Me = ye.next()).done;) Ye.push(Me.value)
      } catch (te) {
        qe = {
          error: te
        }
      } finally {
        try {
          Me && !Me.done && (Ne = ye.return) && Ne.call(ye)
        } finally {
          if (qe) throw qe.error
        }
      }
      return Ye
    }

    function se(ee, Pe, Ne) {
      if (Ne || 2 === arguments.length)
        for (var Me, qe = 0, ye = Pe.length; qe < ye; qe++) !Me && qe in Pe || (Me || (Me = Array.prototype.slice.call(Pe, 0, qe)), Me[qe] = Pe[qe]);
      return ee.concat(Me || Array.prototype.slice.call(Pe))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Qe = new Map([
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
      ["Rt", "application/vnd.ms-outlook"]
    ]);

    function xe(ee, Pe) {
      var Ne = function(ee) {
        var Pe = ee.name;
        if (Pe && -1 !== Pe.lastIndexOf(".") && !ee.type) {
          var Ne = Pe.split(".").pop().toLowerCase(),
            Me = Qe.get(Ne);
          Me && Object.defineProperty(ee, "type", {
            value: Me,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ee
      }(ee);
      if ("string" !== typeof Ne.path) {
        var Me = ee.webkitRelativePath;
        Object.defineProperty(Ne, "path", {
          value: "string" === typeof Pe ? Pe : "string" === typeof Me && Me.length > 0 ? Me : ee.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Ne
    }
    var Re = [".DS_Store", "Thumbs.db"];

    function Le(ee) {
      return "object" === typeof ee && null !== ee
    }

    function me(ee) {
      return Xe(ee.target.files).map((function(ee) {
        return xe(ee)
      }))
    }

    function he(ee) {
      return Ye(this, void 0, void 0, (function() {
        return te(this, (function(Pe) {
          switch (Pe.label) {
            case 0:
              return [4, Promise.all(ee.map((function(ee) {
                return ee.getFile()
              })))];
            case 1:
              return [2, Pe.sent().map((function(ee) {
                return xe(ee)
              }))]
          }
        }))
      }))
    }

    function ue(ee, Pe) {
      return Ye(this, void 0, void 0, (function() {
        var Ne;
        return te(this, (function(Me) {
          switch (Me.label) {
            case 0:
              return ee.items ? (Ne = Xe(ee.items).filter((function(ee) {
                return "file" === ee.kind
              })), "drop" !== Pe ? [2, Ne] : [4, Promise.all(Ne.map(de))]) : [3, 2];
            case 1:
              return [2, He(Ve(Me.sent()))];
            case 2:
              return [2, He(Xe(ee.files).map((function(ee) {
                return xe(ee)
              })))]
          }
        }))
      }))
    }

    function He(ee) {
      return ee.filter((function(ee) {
        return -1 === Re.indexOf(ee.name)
      }))
    }

    function Xe(ee) {
      if (null === ee) return [];
      for (var Pe = [], Ne = 0; Ne < ee.length; Ne++) {
        var Me = ee[Ne];
        Pe.push(Me)
      }
      return Pe
    }

    function de(ee) {
      if ("function" !== typeof ee.webkitGetAsEntry) return Fe(ee);
      var Pe = ee.webkitGetAsEntry();
      return Pe && Pe.isDirectory ? Ze(Pe) : Fe(ee)
    }

    function Ve(ee) {
      return ee.reduce((function(ee, Pe) {
        return se(se([], le(ee), !1), le(Array.isArray(Pe) ? Ve(Pe) : [Pe]), !1)
      }), [])
    }

    function Fe(ee) {
      var Pe = ee.getAsFile();
      if (!Pe) return Promise.reject("".concat(ee, " is not a File"));
      var Ne = xe(Pe);
      return Promise.resolve(Ne)
    }

    function Se(ee) {
      return Ye(this, void 0, void 0, (function() {
        return te(this, (function(Pe) {
          return [2, ee.isDirectory ? Ze(ee) : je(ee)]
        }))
      }))
    }

    function Ze(ee) {
      var Pe = ee.createReader();
      return new Promise((function(ee, Ne) {
        var Me = [];
        ! function qe() {
          var ye = this;
          Pe.readEntries((function(Pe) {
            return Ye(ye, void 0, void 0, (function() {
              var ye, Ye, le;
              return te(this, (function(te) {
                switch (te.label) {
                  case 0:
                    if (Pe.length) return [3, 5];
                    te.label = 1;
                  case 1:
                    return te.trys.push([1, 3, , 4]), [4, Promise.all(Me)];
                  case 2:
                    return ye = te.sent(), ee(ye), [3, 4];
                  case 3:
                    return Ye = te.sent(), Ne(Ye), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    le = Promise.all(Pe.map(Se)), Me.push(le), qe(), te.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ee) {
            Ne(ee)
          }))
        }()
      }))
    }

    function je(ee) {
      return Ye(this, void 0, void 0, (function() {
        return te(this, (function(Pe) {
          return [2, new Promise((function(Pe, Ne) {
            ee.file((function(Ne) {
              var Me = xe(Ne, ee.fullPath);
              Pe(Me)
            }), (function(ee) {
              Ne(ee)
            }))
          }))]
        }))
      }))
    }
    var Ke = Ne(8088);

    function ze(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return pe(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || ve(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function We(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function ke(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? We(Object(Ne), !0).forEach((function(Pe) {
          De(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : We(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }

    function De(ee, Pe, Ne) {
      return Pe in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function Je(ee, Pe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Pe) {
        var Ne = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == Ne) return;
        var Me, qe, ye = [],
          Ye = !0,
          te = !1;
        try {
          for (Ne = Ne.call(ee); !(Ye = (Me = Ne.next()).done) && (ye.push(Me.value), !Pe || ye.length !== Pe); Ye = !0);
        } catch (le) {
          te = !0, qe = le
        } finally {
          try {
            Ye || null == Ne.return || Ne.return()
          } finally {
            if (te) throw qe
          }
        }
        return ye
      }(ee, Pe) || ve(ee, Pe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ve(ee, Pe) {
      if (ee) {
        if ("string" === typeof ee) return pe(ee, Pe);
        var Ne = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? pe(ee, Pe) : void 0
      }
    }

    function pe(ee, Pe) {
      (null == Pe || Pe > ee.length) && (Pe = ee.length);
      for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
      return Me
    }
    var Ae = "file-invalid-type",
      ne = "file-too-large",
      Ue = "file-too-small",
      we = "too-many-files",
      Ee = function(ee) {
        ee = Array.isArray(ee) && 1 === ee.length ? ee[0] : ee;
        var Pe = Array.isArray(ee) ? "one of ".concat(ee.join(", ")) : ee;
        return {
          code: Ae,
          message: "File type must be ".concat(Pe)
        }
      },
      Te = function(ee) {
        return {
          code: ne,
          message: "File is larger than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      oe = function(ee) {
        return {
          code: Ue,
          message: "File is smaller than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      ge = {
        code: we,
        message: "Too many files"
      };

    function Ge(ee, Pe) {
      var Ne = "application/x-moz-file" === ee.type || (0, Ke.e)(ee, Pe);
      return [Ne, Ne ? null : Ee(Pe)]
    }

    function re(ee, Pe, Ne) {
      if (Be(ee.size))
        if (Be(Pe) && Be(Ne)) {
          if (ee.size > Ne) return [!1, Te(Ne)];
          if (ee.size < Pe) return [!1, oe(Pe)]
        } else {
          if (Be(Pe) && ee.size < Pe) return [!1, oe(Pe)];
          if (Be(Ne) && ee.size > Ne) return [!1, Te(Ne)]
        } return [!0, null]
    }

    function Be(ee) {
      return void 0 !== ee && null !== ee
    }

    function Ce(ee) {
      return "function" === typeof ee.isPropagationStopped ? ee.isPropagationStopped() : "undefined" !== typeof ee.cancelBubble && ee.cancelBubble
    }

    function fe(ee) {
      return ee.dataTransfer ? Array.prototype.some.call(ee.dataTransfer.types, (function(ee) {
        return "Files" === ee || "application/x-moz-file" === ee
      })) : !!ee.target && !!ee.target.files
    }

    function Ie(ee) {
      ee.preventDefault()
    }

    function ie() {
      for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
      return function(ee) {
        for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
        return Pe.some((function(Pe) {
          return !Ce(ee) && Pe && Pe.apply(void 0, [ee].concat(Me)), Ce(ee)
        }))
      }
    }

    function Oe(ee) {
      return "audio/*" === ee || "video/*" === ee || "image/*" === ee || "text/*" === ee || /\w+\/[-+.\w]+/g.test(ee)
    }

    function ce(ee) {
      return /^.*\.[\w]+$/.test(ee)
    }
    var ae = ["children"],
      be = ["open"],
      eP = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      PP = ["refKey", "onChange", "onClick"];

    function NP(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return yP(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || qP(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MP(ee, Pe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Pe) {
        var Ne = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == Ne) return;
        var Me, qe, ye = [],
          Ye = !0,
          te = !1;
        try {
          for (Ne = Ne.call(ee); !(Ye = (Me = Ne.next()).done) && (ye.push(Me.value), !Pe || ye.length !== Pe); Ye = !0);
        } catch (le) {
          te = !0, qe = le
        } finally {
          try {
            Ye || null == Ne.return || Ne.return()
          } finally {
            if (te) throw qe
          }
        }
        return ye
      }(ee, Pe) || qP(ee, Pe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qP(ee, Pe) {
      if (ee) {
        if ("string" === typeof ee) return yP(ee, Pe);
        var Ne = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? yP(ee, Pe) : void 0
      }
    }

    function yP(ee, Pe) {
      (null == Pe || Pe > ee.length) && (Pe = ee.length);
      for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
      return Me
    }

    function YP(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function tP(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? YP(Object(Ne), !0).forEach((function(Pe) {
          lP(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : YP(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }

    function lP(ee, Pe, Ne) {
      return Pe in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function sP(ee, Pe) {
      if (null == ee) return {};
      var Ne, Me, qe = function(ee, Pe) {
        if (null == ee) return {};
        var Ne, Me, qe = {},
          ye = Object.keys(ee);
        for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || (qe[Ne] = ee[Ne]);
        return qe
      }(ee, Pe);
      if (Object.getOwnPropertySymbols) {
        var ye = Object.getOwnPropertySymbols(ee);
        for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
      }
      return qe
    }
    var QP = (0, Me.forwardRef)((function(ee, Pe) {
      var Ne = ee.children,
        qe = LP(sP(ee, ae)),
        ye = qe.open,
        Ye = sP(qe, be);
      return (0, Me.useImperativeHandle)(Pe, (function() {
        return {
          open: ye
        }
      }), [ye]), Me.createElement(Me.Fragment, null, Ne(tP(tP({}, Ye), {}, {
        open: ye
      })))
    }));
    QP.displayName = "Dropzone";
    var xP = {
      disabled: !1,
      getFilesFromEvent: function(ee) {
        return Ye(this, void 0, void 0, (function() {
          return te(this, (function(Pe) {
            return Le(ee) && Le(ee.dataTransfer) ? [2, ue(ee.dataTransfer, ee.type)] : function(ee) {
              return Le(ee) && Le(ee.target)
            }(ee) ? [2, me(ee)] : Array.isArray(ee) && ee.every((function(ee) {
              return "getFile" in ee && "function" === typeof ee.getFile
            })) ? [2, he(ee)] : [2, []]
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
    QP.defaultProps = xP, QP.propTypes = {
      children: ye().func,
      accept: ye().objectOf(ye().arrayOf(ye().string)),
      multiple: ye().bool,
      preventDropOnDocument: ye().bool,
      noClick: ye().bool,
      noKeyboard: ye().bool,
      noDrag: ye().bool,
      noDragEventsBubbling: ye().bool,
      minSize: ye().number,
      maxSize: ye().number,
      maxFiles: ye().number,
      disabled: ye().bool,
      getFilesFromEvent: ye().func,
      onFileDialogCancel: ye().func,
      onFileDialogOpen: ye().func,
      useFsAccessApi: ye().bool,
      autoFocus: ye().bool,
      onDragEnter: ye().func,
      onDragLeave: ye().func,
      onDragOver: ye().func,
      onDrop: ye().func,
      onDropAccepted: ye().func,
      onDropRejected: ye().func,
      onError: ye().func,
      validator: ye().func
    };
    var RP = {
      eW: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function LP() {
      var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Pe = tP(tP({}, xP), ee),
        Ne = Pe.accept,
        qe = Pe.disabled,
        ye = Pe.getFilesFromEvent,
        Ye = Pe.maxSize,
        te = Pe.minSize,
        le = Pe.multiple,
        se = Pe.maxFiles,
        Qe = Pe.onDragEnter,
        xe = Pe.onDragLeave,
        Re = Pe.onDragOver,
        Le = Pe.onDrop,
        me = Pe.onDropAccepted,
        he = Pe.onDropRejected,
        ue = Pe.onFileDialogCancel,
        He = Pe.onFileDialogOpen,
        Xe = Pe.useFsAccessApi,
        de = Pe.autoFocus,
        Ve = Pe.preventDropOnDocument,
        Fe = Pe.noClick,
        Se = Pe.noKeyboard,
        Ze = Pe.noDrag,
        je = Pe.noDragEventsBubbling,
        Ke = Pe.onError,
        We = Pe.validator,
        ve = (0, Me.useMemo)((function() {
          return function(ee) {
            if (Be(ee)) return Object.entries(ee).reduce((function(ee, Pe) {
              var Ne = Je(Pe, 2),
                Me = Ne[0],
                qe = Ne[1];
              return [].concat(ze(ee), [Me], ze(qe))
            }), []).filter((function(ee) {
              return Oe(ee) || ce(ee)
            })).join(",")
          }(Ne)
        }), [Ne]),
        pe = (0, Me.useMemo)((function() {
          return function(ee) {
            return Be(ee) ? [{
              description: "Files",
              accept: Object.entries(ee).filter((function(ee) {
                var Pe = Je(ee, 2),
                  Ne = Pe[0],
                  Me = Pe[1],
                  qe = !0;
                return Oe(Ne) || (console.warn('Skipped "'.concat(Ne, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), qe = !1), Array.isArray(Me) && Me.every(ce) || (console.warn('Skipped "'.concat(Ne, '" because an invalid file extension was provided.')), qe = !1), qe
              })).reduce((function(ee, Pe) {
                var Ne = Je(Pe, 2),
                  Me = Ne[0],
                  qe = Ne[1];
                return ke(ke({}, ee), {}, De({}, Me, qe))
              }), {})
            }] : ee
          }(Ne)
        }), [Ne]),
        Ae = (0, Me.useMemo)((function() {
          return "function" === typeof He ? He : hP
        }), [He]),
        ne = (0, Me.useMemo)((function() {
          return "function" === typeof ue ? ue : hP
        }), [ue]),
        Ue = (0, Me.useRef)(null),
        we = (0, Me.useRef)(null),
        Ee = MP((0, Me.useReducer)(mP, RP), 2),
        Te = Ee[0],
        oe = Ee[1],
        ae = Te.eW,
        be = Te.isFileDialogActive,
        qP = (0, Me.useRef)("undefined" !== typeof window && window.isSecureContext && Xe && "showOpenFilePicker" in window),
        yP = function() {
          !qP.current && be && setTimeout((function() {
            we.current && (we.current.files.length || (oe({
              type: "closeDialog"
            }), ne()))
          }), 300)
        };
      (0, Me.useEffect)((function() {
        return window.addEventListener("focus", yP, !1),
          function() {
            window.removeEventListener("focus", yP, !1)
          }
      }), [we, be, ne, qP]);
      var YP = (0, Me.useRef)([]),
        QP = function(ee) {
          Ue.current && Ue.current.contains(ee.target) || (ee.preventDefault(), YP.current = [])
        };
      (0, Me.useEffect)((function() {
        return Ve && (document.addEventListener("dragover", Ie, !1), document.addEventListener("drop", QP, !1)),
          function() {
            Ve && (document.removeEventListener("dragover", Ie), document.removeEventListener("drop", QP))
          }
      }), [Ue, Ve]), (0, Me.useEffect)((function() {
        return !qe && de && Ue.current && Ue.current.focus(),
          function() {}
      }), [Ue, de, qe]);
      var LP = (0, Me.useCallback)((function(ee) {
          Ke ? Ke(ee) : console.error(ee)
        }), [Ke]),
        uP = (0, Me.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), DP(ee), YP.current = [].concat(NP(YP.current), [ee.target]), fe(ee) && Promise.resolve(ye(ee)).then((function(Pe) {
            if (!Ce(ee) || je) {
              var Ne = Pe.length,
                Me = Ne > 0 && function(ee) {
                  var Pe = ee.files,
                    Ne = ee.accept,
                    Me = ee.minSize,
                    qe = ee.maxSize,
                    ye = ee.multiple,
                    Ye = ee.maxFiles,
                    te = ee.validator;
                  return !(!ye && Pe.length > 1 || ye && Ye >= 1 && Pe.length > Ye) && Pe.every((function(ee) {
                    var Pe = Je(Ge(ee, Ne), 1)[0],
                      ye = Je(re(ee, Me, qe), 1)[0],
                      Ye = te ? te(ee) : null;
                    return Pe && ye && !Ye
                  }))
                }({
                  files: Pe,
                  accept: ve,
                  minSize: te,
                  maxSize: Ye,
                  multiple: le,
                  maxFiles: se,
                  validator: We
                });
              oe({
                isDragAccept: Me,
                isDragReject: Ne > 0 && !Me,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Qe && Qe(ee)
            }
          })).catch((function(ee) {
            return LP(ee)
          }))
        }), [ye, Qe, LP, je, ve, te, Ye, le, se, We]),
        HP = (0, Me.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), DP(ee);
          var Pe = fe(ee);
          if (Pe && ee.dataTransfer) try {
            ee.dataTransfer.dropEffect = "copy"
          } catch (Ne) {}
          return Pe && Re && Re(ee), !1
        }), [Re, je]),
        XP = (0, Me.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), DP(ee);
          var Pe = YP.current.filter((function(ee) {
              return Ue.current && Ue.current.contains(ee)
            })),
            Ne = Pe.indexOf(ee.target); - 1 !== Ne && Pe.splice(Ne, 1), YP.current = Pe, Pe.length > 0 || (oe({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), fe(ee) && xe && xe(ee))
        }), [Ue, xe, je]),
        dP = (0, Me.useCallback)((function(ee, Pe) {
          var Ne = [],
            Me = [];
          ee.forEach((function(ee) {
            var Pe = MP(Ge(ee, ve), 2),
              qe = Pe[0],
              ye = Pe[1],
              le = MP(re(ee, te, Ye), 2),
              se = le[0],
              Qe = le[1],
              xe = We ? We(ee) : null;
            if (qe && se && !xe) Ne.push(ee);
            else {
              var Re = [ye, Qe];
              xe && (Re = Re.concat(xe)), Me.push({
                file: ee,
                errors: Re.filter((function(ee) {
                  return ee
                }))
              })
            }
          })), (!le && Ne.length > 1 || le && se >= 1 && Ne.length > se) && (Ne.forEach((function(ee) {
            Me.push({
              file: ee,
              errors: [ge]
            })
          })), Ne.splice(0)), oe({
            acceptedFiles: Ne,
            fileRejections: Me,
            type: "setFiles"
          }), Le && Le(Ne, Me, Pe), Me.length > 0 && he && he(Me, Pe), Ne.length > 0 && me && me(Ne, Pe)
        }), [oe, le, ve, te, Ye, se, Le, me, he, We]),
        VP = (0, Me.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), DP(ee), YP.current = [], fe(ee) && Promise.resolve(ye(ee)).then((function(Pe) {
            Ce(ee) && !je || dP(Pe, ee)
          })).catch((function(ee) {
            return LP(ee)
          })), oe({
            type: "reset"
          })
        }), [ye, dP, LP, je]),
        FP = (0, Me.useCallback)((function() {
          if (qP.current) {
            oe({
              type: "openDialog"
            }), Ae();
            var ee = {
              multiple: le,
              types: pe
            };
            window.showOpenFilePicker(ee).then((function(ee) {
              return ye(ee)
            })).then((function(ee) {
              dP(ee, null), oe({
                type: "closeDialog"
              })
            })).catch((function(ee) {
              var Pe;
              (Pe = ee) instanceof DOMException && ("AbortError" === Pe.name || Pe.code === Pe.ABORT_ERR) ? (ne(ee), oe({
                type: "closeDialog"
              })) : ! function(ee) {
                return ee instanceof DOMException && ("SecurityError" === ee.name || ee.code === ee.SECURITY_ERR)
              }(ee) ? LP(ee) : (qP.current = !1, we.current ? (we.current.value = null, we.current.click()) : LP(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else we.current && (oe({
            type: "openDialog"
          }), Ae(), we.current.value = null, we.current.click())
        }), [oe, Ae, ne, Xe, dP, LP, pe, le]),
        SP = (0, Me.useCallback)((function(ee) {
          Ue.current && Ue.current.isEqualNode(ee.target) && (" " !== ee.key && "Enter" !== ee.key && 32 !== ee.keyCode && 13 !== ee.keyCode || (ee.preventDefault(), FP()))
        }), [Ue, FP]),
        ZP = (0, Me.useCallback)((function() {
          oe({
            type: "focus"
          })
        }), []),
        jP = (0, Me.useCallback)((function() {
          oe({
            type: "blur"
          })
        }), []),
        KP = (0, Me.useCallback)((function() {
          Fe || (! function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ee) {
              return -1 !== ee.indexOf("MSIE") || -1 !== ee.indexOf("Trident/")
            }(ee) || function(ee) {
              return -1 !== ee.indexOf("Edge/")
            }(ee)
          }() ? FP() : setTimeout(FP, 0))
        }), [Fe, FP]),
        zP = function(ee) {
          return qe ? null : ee
        },
        WP = function(ee) {
          return Se ? null : zP(ee)
        },
        kP = function(ee) {
          return Ze ? null : zP(ee)
        },
        DP = function(ee) {
          je && ee.stopPropagation()
        },
        JP = (0, Me.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Pe = ee.refKey,
              Ne = void 0 === Pe ? "ref" : Pe,
              Me = ee.role,
              ye = ee.onKeyDown,
              Ye = ee.onFocus,
              te = ee.onBlur,
              le = ee.onClick,
              se = ee.onDragEnter,
              Qe = ee.onDragOver,
              xe = ee.onDragLeave,
              Re = ee.onDrop,
              Le = sP(ee, eP);
            return tP(tP(lP({
              onKeyDown: WP(ie(ye, SP)),
              onFocus: WP(ie(Ye, ZP)),
              onBlur: WP(ie(te, jP)),
              onClick: zP(ie(le, KP)),
              onDragEnter: kP(ie(se, uP)),
              onDragOver: kP(ie(Qe, HP)),
              onDragLeave: kP(ie(xe, XP)),
              onDrop: kP(ie(Re, VP)),
              role: "string" === typeof Me && "" !== Me ? Me : "presentation"
            }, Ne, Ue), qe || Se ? {} : {
              tabIndex: 0
            }), Le)
          }
        }), [Ue, SP, ZP, jP, KP, uP, HP, XP, VP, Se, Ze, qe]),
        vP = (0, Me.useCallback)((function(ee) {
          ee.stopPropagation()
        }), []),
        pP = (0, Me.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Pe = ee.refKey,
              Ne = void 0 === Pe ? "ref" : Pe,
              Me = ee.onChange,
              qe = ee.onClick,
              ye = sP(ee, PP);
            return tP(tP({}, lP({
              accept: ve,
              multiple: le,
              type: "file",
              style: {
                display: "none"
              },
              onChange: zP(ie(Me, VP)),
              onClick: zP(ie(qe, vP)),
              tabIndex: -1
            }, Ne, we)), ye)
          }
        }), [we, Ne, le, VP, qe]);
      return tP(tP({}, Te), {}, {
        eW: ae && !qe,
        getRootProps: JP,
        getInputProps: pP,
        rootRef: Ue,
        inputRef: we,
        open: zP(FP)
      })
    }

    function mP(ee, Pe) {
      switch (Pe.type) {
        case "focus":
          return tP(tP({}, ee), {}, {
            eW: !0
          });
        case "blur":
          return tP(tP({}, ee), {}, {
            eW: !1
          });
        case "openDialog":
          return tP(tP({}, RP), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return tP(tP({}, ee), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return tP(tP({}, ee), {}, {
            isDragActive: Pe.isDragActive,
            isDragAccept: Pe.isDragAccept,
            isDragReject: Pe.isDragReject
          });
        case "setFiles":
          return tP(tP({}, ee), {}, {
            acceptedFiles: Pe.acceptedFiles,
            fileRejections: Pe.fileRejections
          });
        case "reset":
          return tP({}, RP);
        default:
          return ee
      }
    }

    function hP() {}
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);