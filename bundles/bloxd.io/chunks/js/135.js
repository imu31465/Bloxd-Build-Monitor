export const id = 135;
export const ids = [135];
export const modules = {
  7033: (ee, Qe) => {
    Qe.e = function(ee, Qe) {
      if (ee && Qe) {
        var je = Array.isArray(Qe) ? Qe : Qe.split(","),
          le = ee.name || "",
          Me = (ee.type || "").toLowerCase(),
          ae = Me.replace(/\/.*$/, "");
        return je.some((function(ee) {
          var Qe = ee.trim().toLowerCase();
          return "." === Qe.charAt(0) ? le.toLowerCase().endsWith(Qe) : Qe.endsWith("/*") ? ae === Qe.replace(/\/.*$/, "") : Me === Qe
        }))
      }
      return !0
    }
  },
  7017: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => AQ
    });
    var le = je(69),
      Me = je(7022),
      ae = je.n(Me);

    function Re(ee, Qe, je, le) {
      return new(je || (je = Promise))((function(Me, ae) {
        function Re(ee) {
          try {
            Ye(le.next(ee))
          } catch (Qe) {
            ae(Qe)
          }
        }

        function ne(ee) {
          try {
            Ye(le.throw(ee))
          } catch (Qe) {
            ae(Qe)
          }
        }

        function Ye(ee) {
          var Qe;
          ee.done ? Me(ee.value) : (Qe = ee.value, Qe instanceof je ? Qe : new je((function(ee) {
            ee(Qe)
          }))).then(Re, ne)
        }
        Ye((le = le.apply(ee, Qe || [])).next())
      }))
    }

    function ne(ee, Qe) {
      var je, le, Me, ae, Re = {
        label: 0,
        sent: function() {
          if (1 & Me[0]) throw Me[1];
          return Me[1]
        },
        trys: [],
        ops: []
      };
      return ae = {
        next: ne(0),
        throw: ne(1),
        return: ne(2)
      }, "function" === typeof Symbol && (ae[Symbol.iterator] = function() {
        return this
      }), ae;

      function ne(ne) {
        return function(Ye) {
          return function(ne) {
            if (je) throw new TypeError("Generator is already executing.");
            for (; ae && (ae = 0, ne[0] && (Re = 0)), Re;) try {
              if (je = 1, le && (Me = 2 & ne[0] ? le.return : ne[0] ? le.throw || ((Me = le.return) && Me.call(le), 0) : le.next) && !(Me = Me.call(le, ne[1])).done) return Me;
              switch (le = 0, Me && (ne = [2 & ne[0], Me.value]), ne[0]) {
                case 0:
                case 1:
                  Me = ne;
                  break;
                case 4:
                  return Re.label++, {
                    value: ne[1],
                    done: !1
                  };
                case 5:
                  Re.label++, le = ne[1], ne = [0];
                  continue;
                case 7:
                  ne = Re.ops.pop(), Re.trys.pop();
                  continue;
                default:
                  if (!(Me = (Me = Re.trys).length > 0 && Me[Me.length - 1]) && (6 === ne[0] || 2 === ne[0])) {
                    Re = 0;
                    continue
                  }
                  if (3 === ne[0] && (!Me || ne[1] > Me[0] && ne[1] < Me[3])) {
                    Re.label = ne[1];
                    break
                  }
                  if (6 === ne[0] && Re.label < Me[1]) {
                    Re.label = Me[1], Me = ne;
                    break
                  }
                  if (Me && Re.label < Me[2]) {
                    Re.label = Me[2], Re.ops.push(ne);
                    break
                  }
                  Me[2] && Re.ops.pop(), Re.trys.pop();
                  continue
              }
              ne = Qe.call(ee, Re)
            } catch (Ye) {
              ne = [6, Ye], le = 0
            } finally {
              je = Me = 0
            }
            if (5 & ne[0]) throw ne[1];
            return {
              value: ne[0] ? ne[1] : void 0,
              done: !0
            }
          }([ne, Ye])
        }
      }
    }
    Object.create;

    function Ye(ee, Qe) {
      var je = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!je) return ee;
      var le, Me, ae = je.call(ee),
        Re = [];
      try {
        for (;
          (void 0 === Qe || Qe-- > 0) && !(le = ae.next()).done;) Re.push(le.value)
      } catch (ne) {
        Me = {
          error: ne
        }
      } finally {
        try {
          le && !le.done && (je = ae.return) && je.call(ae)
        } finally {
          if (Me) throw Me.error
        }
      }
      return Re
    }

    function re(ee, Qe, je) {
      if (je || 2 === arguments.length)
        for (var le, Me = 0, ae = Qe.length; Me < ae; Me++) !le && Me in Qe || (le || (le = Array.prototype.slice.call(Qe, 0, Me)), le[Me] = Qe[Me]);
      return ee.concat(le || Array.prototype.slice.call(Qe))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var oe = new Map([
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
      ["Dr", "application/vnd.ms-outlook"]
    ]);

    function Ke(ee, Qe) {
      var je = function(ee) {
        var Qe = ee.name;
        if (Qe && -1 !== Qe.lastIndexOf(".") && !ee.type) {
          var je = Qe.split(".").pop().toLowerCase(),
            le = oe.get(je);
          le && Object.defineProperty(ee, "type", {
            value: le,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ee
      }(ee);
      if ("string" !== typeof je.path) {
        var le = ee.webkitRelativePath;
        Object.defineProperty(je, "path", {
          value: "string" === typeof Qe ? Qe : "string" === typeof le && le.length > 0 ? le : ee.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return je
    }
    var ie = [".DS_Store", "Thumbs.db"];

    function Ae(ee) {
      return "object" === typeof ee && null !== ee
    }

    function we(ee) {
      return me(ee.target.files).map((function(ee) {
        return Ke(ee)
      }))
    }

    function fe(ee) {
      return Re(this, void 0, void 0, (function() {
        return ne(this, (function(Qe) {
          switch (Qe.label) {
            case 0:
              return [4, Promise.all(ee.map((function(ee) {
                return ee.getFile()
              })))];
            case 1:
              return [2, Qe.sent().map((function(ee) {
                return Ke(ee)
              }))]
          }
        }))
      }))
    }

    function Ne(ee, Qe) {
      return Re(this, void 0, void 0, (function() {
        var je;
        return ne(this, (function(le) {
          switch (le.label) {
            case 0:
              return ee.items ? (je = me(ee.items).filter((function(ee) {
                return "file" === ee.kind
              })), "drop" !== Qe ? [2, je] : [4, Promise.all(je.map(pe))]) : [3, 2];
            case 1:
              return [2, Pe(ce(le.sent()))];
            case 2:
              return [2, Pe(me(ee.files).map((function(ee) {
                return Ke(ee)
              })))]
          }
        }))
      }))
    }

    function Pe(ee) {
      return ee.filter((function(ee) {
        return -1 === ie.indexOf(ee.name)
      }))
    }

    function me(ee) {
      if (null === ee) return [];
      for (var Qe = [], je = 0; je < ee.length; je++) {
        var le = ee[je];
        Qe.push(le)
      }
      return Qe
    }

    function pe(ee) {
      if ("function" !== typeof ee.webkitGetAsEntry) return ve(ee);
      var Qe = ee.webkitGetAsEntry();
      return Qe && Qe.isDirectory ? he(Qe) : ve(ee)
    }

    function ce(ee) {
      return ee.reduce((function(ee, Qe) {
        return re(re([], Ye(ee), !1), Ye(Array.isArray(Qe) ? ce(Qe) : [Qe]), !1)
      }), [])
    }

    function ve(ee) {
      var Qe = ee.getAsFile();
      if (!Qe) return Promise.reject("".concat(ee, " is not a File"));
      var je = Ke(Qe);
      return Promise.resolve(je)
    }

    function Se(ee) {
      return Re(this, void 0, void 0, (function() {
        return ne(this, (function(Qe) {
          return [2, ee.isDirectory ? he(ee) : Ge(ee)]
        }))
      }))
    }

    function he(ee) {
      var Qe = ee.createReader();
      return new Promise((function(ee, je) {
        var le = [];
        ! function Me() {
          var ae = this;
          Qe.readEntries((function(Qe) {
            return Re(ae, void 0, void 0, (function() {
              var ae, Re, Ye;
              return ne(this, (function(ne) {
                switch (ne.label) {
                  case 0:
                    if (Qe.length) return [3, 5];
                    ne.label = 1;
                  case 1:
                    return ne.trys.push([1, 3, , 4]), [4, Promise.all(le)];
                  case 2:
                    return ae = ne.sent(), ee(ae), [3, 4];
                  case 3:
                    return Re = ne.sent(), je(Re), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Ye = Promise.all(Qe.map(Se)), le.push(Ye), Me(), ne.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ee) {
            je(ee)
          }))
        }()
      }))
    }

    function Ge(ee) {
      return Re(this, void 0, void 0, (function() {
        return ne(this, (function(Qe) {
          return [2, new Promise((function(Qe, je) {
            ee.file((function(je) {
              var le = Ke(je, ee.fullPath);
              Qe(le)
            }), (function(ee) {
              je(ee)
            }))
          }))]
        }))
      }))
    }
    var Fe = je(7033);

    function ge(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return Ue(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || Te(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function te(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function Be(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? te(Object(je), !0).forEach((function(Qe) {
          ze(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : te(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }

    function ze(ee, Qe, je) {
      return Qe in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function Le(ee, Qe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Qe) {
        var je = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == je) return;
        var le, Me, ae = [],
          Re = !0,
          ne = !1;
        try {
          for (je = je.call(ee); !(Re = (le = je.next()).done) && (ae.push(le.value), !Qe || ae.length !== Qe); Re = !0);
        } catch (Ye) {
          ne = !0, Me = Ye
        } finally {
          try {
            Re || null == je.return || je.return()
          } finally {
            if (ne) throw Me
          }
        }
        return ae
      }(ee, Qe) || Te(ee, Qe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Te(ee, Qe) {
      if (ee) {
        if ("string" === typeof ee) return Ue(ee, Qe);
        var je = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === je && ee.constructor && (je = ee.constructor.name), "Map" === je || "Set" === je ? Array.from(ee) : "Arguments" === je || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(je) ? Ue(ee, Qe) : void 0
      }
    }

    function Ue(ee, Qe) {
      (null == Qe || Qe > ee.length) && (Qe = ee.length);
      for (var je = 0, le = new Array(Qe); je < Qe; je++) le[je] = ee[je];
      return le
    }
    var qe = "file-invalid-type",
      Je = "file-too-large",
      We = "file-too-small",
      Ce = "too-many-files",
      ye = function(ee) {
        ee = Array.isArray(ee) && 1 === ee.length ? ee[0] : ee;
        var Qe = Array.isArray(ee) ? "one of ".concat(ee.join(", ")) : ee;
        return {
          code: qe,
          message: "File type must be ".concat(Qe)
        }
      },
      Ie = function(ee) {
        return {
          code: Je,
          message: "File is larger than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      He = function(ee) {
        return {
          code: We,
          message: "File is smaller than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
        }
      },
      se = {
        code: Ce,
        message: "Too many files"
      };

    function be(ee, Qe) {
      var je = "application/x-moz-file" === ee.type || (0, Fe.e)(ee, Qe);
      return [je, je ? null : ye(Qe)]
    }

    function de(ee, Qe, je) {
      if (ke(ee.size))
        if (ke(Qe) && ke(je)) {
          if (ee.size > je) return [!1, Ie(je)];
          if (ee.size < Qe) return [!1, He(Qe)]
        } else {
          if (ke(Qe) && ee.size < Qe) return [!1, He(Qe)];
          if (ke(je) && ee.size > je) return [!1, Ie(je)]
        } return [!0, null]
    }

    function ke(ee) {
      return void 0 !== ee && null !== ee
    }

    function Oe(ee) {
      return "function" === typeof ee.isPropagationStopped ? ee.isPropagationStopped() : "undefined" !== typeof ee.cancelBubble && ee.cancelBubble
    }

    function Xe(ee) {
      return ee.dataTransfer ? Array.prototype.some.call(ee.dataTransfer.types, (function(ee) {
        return "Files" === ee || "application/x-moz-file" === ee
      })) : !!ee.target && !!ee.target.files
    }

    function xe(ee) {
      ee.preventDefault()
    }

    function Ee() {
      for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
      return function(ee) {
        for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
        return Qe.some((function(Qe) {
          return !Oe(ee) && Qe && Qe.apply(void 0, [ee].concat(le)), Oe(ee)
        }))
      }
    }

    function Ve(ee) {
      return "audio/*" === ee || "video/*" === ee || "image/*" === ee || "text/*" === ee || /\w+\/[-+.\w]+/g.test(ee)
    }

    function ue(ee) {
      return /^.*\.[\w]+$/.test(ee)
    }
    var Ze = ["children"],
      De = ["open"],
      eQ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      QQ = ["refKey", "onChange", "onClick"];

    function jQ(ee) {
      return function(ee) {
        if (Array.isArray(ee)) return aQ(ee)
      }(ee) || function(ee) {
        if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
      }(ee) || MQ(ee) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lQ(ee, Qe) {
      return function(ee) {
        if (Array.isArray(ee)) return ee
      }(ee) || function(ee, Qe) {
        var je = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
        if (null == je) return;
        var le, Me, ae = [],
          Re = !0,
          ne = !1;
        try {
          for (je = je.call(ee); !(Re = (le = je.next()).done) && (ae.push(le.value), !Qe || ae.length !== Qe); Re = !0);
        } catch (Ye) {
          ne = !0, Me = Ye
        } finally {
          try {
            Re || null == je.return || je.return()
          } finally {
            if (ne) throw Me
          }
        }
        return ae
      }(ee, Qe) || MQ(ee, Qe) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MQ(ee, Qe) {
      if (ee) {
        if ("string" === typeof ee) return aQ(ee, Qe);
        var je = Object.prototype.toString.call(ee).slice(8, -1);
        return "Object" === je && ee.constructor && (je = ee.constructor.name), "Map" === je || "Set" === je ? Array.from(ee) : "Arguments" === je || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(je) ? aQ(ee, Qe) : void 0
      }
    }

    function aQ(ee, Qe) {
      (null == Qe || Qe > ee.length) && (Qe = ee.length);
      for (var je = 0, le = new Array(Qe); je < Qe; je++) le[je] = ee[je];
      return le
    }

    function RQ(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function nQ(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? RQ(Object(je), !0).forEach((function(Qe) {
          YQ(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : RQ(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }

    function YQ(ee, Qe, je) {
      return Qe in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function rQ(ee, Qe) {
      if (null == ee) return {};
      var je, le, Me = function(ee, Qe) {
        if (null == ee) return {};
        var je, le, Me = {},
          ae = Object.keys(ee);
        for (le = 0; le < ae.length; le++) je = ae[le], Qe.indexOf(je) >= 0 || (Me[je] = ee[je]);
        return Me
      }(ee, Qe);
      if (Object.getOwnPropertySymbols) {
        var ae = Object.getOwnPropertySymbols(ee);
        for (le = 0; le < ae.length; le++) je = ae[le], Qe.indexOf(je) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
      }
      return Me
    }
    var oQ = (0, le.forwardRef)((function(ee, Qe) {
      var je = ee.children,
        Me = AQ(rQ(ee, Ze)),
        ae = Me.open,
        Re = rQ(Me, De);
      return (0, le.useImperativeHandle)(Qe, (function() {
        return {
          open: ae
        }
      }), [ae]), le.createElement(le.Fragment, null, je(nQ(nQ({}, Re), {}, {
        open: ae
      })))
    }));
    oQ.displayName = "Dropzone";
    var KQ = {
      disabled: !1,
      getFilesFromEvent: function(ee) {
        return Re(this, void 0, void 0, (function() {
          return ne(this, (function(Qe) {
            return Ae(ee) && Ae(ee.dataTransfer) ? [2, Ne(ee.dataTransfer, ee.type)] : function(ee) {
              return Ae(ee) && Ae(ee.target)
            }(ee) ? [2, we(ee)] : Array.isArray(ee) && ee.every((function(ee) {
              return "getFile" in ee && "function" === typeof ee.getFile
            })) ? [2, fe(ee)] : [2, []]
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
    oQ.defaultProps = KQ, oQ.propTypes = {
      children: ae().func,
      accept: ae().objectOf(ae().arrayOf(ae().string)),
      multiple: ae().bool,
      preventDropOnDocument: ae().bool,
      noClick: ae().bool,
      noKeyboard: ae().bool,
      noDrag: ae().bool,
      noDragEventsBubbling: ae().bool,
      minSize: ae().number,
      maxSize: ae().number,
      maxFiles: ae().number,
      disabled: ae().bool,
      getFilesFromEvent: ae().func,
      onFileDialogCancel: ae().func,
      onFileDialogOpen: ae().func,
      useFsAccessApi: ae().bool,
      autoFocus: ae().bool,
      onDragEnter: ae().func,
      onDragLeave: ae().func,
      onDragOver: ae().func,
      onDrop: ae().func,
      onDropAccepted: ae().func,
      onDropRejected: ae().func,
      onError: ae().func,
      validator: ae().func
    };
    var iQ = {
      pL: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function AQ() {
      var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Qe = nQ(nQ({}, KQ), ee),
        je = Qe.accept,
        Me = Qe.disabled,
        ae = Qe.getFilesFromEvent,
        Re = Qe.maxSize,
        ne = Qe.minSize,
        Ye = Qe.multiple,
        re = Qe.maxFiles,
        oe = Qe.onDragEnter,
        Ke = Qe.onDragLeave,
        ie = Qe.onDragOver,
        Ae = Qe.onDrop,
        we = Qe.onDropAccepted,
        fe = Qe.onDropRejected,
        Ne = Qe.onFileDialogCancel,
        Pe = Qe.onFileDialogOpen,
        me = Qe.useFsAccessApi,
        pe = Qe.autoFocus,
        ce = Qe.preventDropOnDocument,
        ve = Qe.noClick,
        Se = Qe.noKeyboard,
        he = Qe.noDrag,
        Ge = Qe.noDragEventsBubbling,
        Fe = Qe.onError,
        te = Qe.validator,
        Te = (0, le.useMemo)((function() {
          return function(ee) {
            if (ke(ee)) return Object.entries(ee).reduce((function(ee, Qe) {
              var je = Le(Qe, 2),
                le = je[0],
                Me = je[1];
              return [].concat(ge(ee), [le], ge(Me))
            }), []).filter((function(ee) {
              return Ve(ee) || ue(ee)
            })).join(",")
          }(je)
        }), [je]),
        Ue = (0, le.useMemo)((function() {
          return function(ee) {
            return ke(ee) ? [{
              description: "Files",
              accept: Object.entries(ee).filter((function(ee) {
                var Qe = Le(ee, 2),
                  je = Qe[0],
                  le = Qe[1],
                  Me = !0;
                return Ve(je) || (console.warn('Skipped "'.concat(je, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Me = !1), Array.isArray(le) && le.every(ue) || (console.warn('Skipped "'.concat(je, '" because an invalid file extension was provided.')), Me = !1), Me
              })).reduce((function(ee, Qe) {
                var je = Le(Qe, 2),
                  le = je[0],
                  Me = je[1];
                return Be(Be({}, ee), {}, ze({}, le, Me))
              }), {})
            }] : ee
          }(je)
        }), [je]),
        qe = (0, le.useMemo)((function() {
          return "function" === typeof Pe ? Pe : fQ
        }), [Pe]),
        Je = (0, le.useMemo)((function() {
          return "function" === typeof Ne ? Ne : fQ
        }), [Ne]),
        We = (0, le.useRef)(null),
        Ce = (0, le.useRef)(null),
        ye = lQ((0, le.useReducer)(wQ, iQ), 2),
        Ie = ye[0],
        He = ye[1],
        Ze = Ie.pL,
        De = Ie.isFileDialogActive,
        MQ = (0, le.useRef)("undefined" !== typeof window && window.isSecureContext && me && "showOpenFilePicker" in window),
        aQ = function() {
          !MQ.current && De && setTimeout((function() {
            Ce.current && (Ce.current.files.length || (He({
              type: "closeDialog"
            }), Je()))
          }), 300)
        };
      (0, le.useEffect)((function() {
        return window.addEventListener("focus", aQ, !1),
          function() {
            window.removeEventListener("focus", aQ, !1)
          }
      }), [Ce, De, Je, MQ]);
      var RQ = (0, le.useRef)([]),
        oQ = function(ee) {
          We.current && We.current.contains(ee.target) || (ee.preventDefault(), RQ.current = [])
        };
      (0, le.useEffect)((function() {
        return ce && (document.addEventListener("dragover", xe, !1), document.addEventListener("drop", oQ, !1)),
          function() {
            ce && (document.removeEventListener("dragover", xe), document.removeEventListener("drop", oQ))
          }
      }), [We, ce]), (0, le.useEffect)((function() {
        return !Me && pe && We.current && We.current.focus(),
          function() {}
      }), [We, pe, Me]);
      var AQ = (0, le.useCallback)((function(ee) {
          Fe ? Fe(ee) : console.error(ee)
        }), [Fe]),
        NQ = (0, le.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), zQ(ee), RQ.current = [].concat(jQ(RQ.current), [ee.target]), Xe(ee) && Promise.resolve(ae(ee)).then((function(Qe) {
            if (!Oe(ee) || Ge) {
              var je = Qe.length,
                le = je > 0 && function(ee) {
                  var Qe = ee.files,
                    je = ee.accept,
                    le = ee.minSize,
                    Me = ee.maxSize,
                    ae = ee.multiple,
                    Re = ee.maxFiles,
                    ne = ee.validator;
                  return !(!ae && Qe.length > 1 || ae && Re >= 1 && Qe.length > Re) && Qe.every((function(ee) {
                    var Qe = Le(be(ee, je), 1)[0],
                      ae = Le(de(ee, le, Me), 1)[0],
                      Re = ne ? ne(ee) : null;
                    return Qe && ae && !Re
                  }))
                }({
                  files: Qe,
                  accept: Te,
                  minSize: ne,
                  maxSize: Re,
                  multiple: Ye,
                  maxFiles: re,
                  validator: te
                });
              He({
                isDragAccept: le,
                isDragReject: je > 0 && !le,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), oe && oe(ee)
            }
          })).catch((function(ee) {
            return AQ(ee)
          }))
        }), [ae, oe, AQ, Ge, Te, ne, Re, Ye, re, te]),
        PQ = (0, le.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), zQ(ee);
          var Qe = Xe(ee);
          if (Qe && ee.dataTransfer) try {
            ee.dataTransfer.dropEffect = "copy"
          } catch (je) {}
          return Qe && ie && ie(ee), !1
        }), [ie, Ge]),
        mQ = (0, le.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), zQ(ee);
          var Qe = RQ.current.filter((function(ee) {
              return We.current && We.current.contains(ee)
            })),
            je = Qe.indexOf(ee.target); - 1 !== je && Qe.splice(je, 1), RQ.current = Qe, Qe.length > 0 || (He({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Xe(ee) && Ke && Ke(ee))
        }), [We, Ke, Ge]),
        pQ = (0, le.useCallback)((function(ee, Qe) {
          var je = [],
            le = [];
          ee.forEach((function(ee) {
            var Qe = lQ(be(ee, Te), 2),
              Me = Qe[0],
              ae = Qe[1],
              Ye = lQ(de(ee, ne, Re), 2),
              re = Ye[0],
              oe = Ye[1],
              Ke = te ? te(ee) : null;
            if (Me && re && !Ke) je.push(ee);
            else {
              var ie = [ae, oe];
              Ke && (ie = ie.concat(Ke)), le.push({
                file: ee,
                errors: ie.filter((function(ee) {
                  return ee
                }))
              })
            }
          })), (!Ye && je.length > 1 || Ye && re >= 1 && je.length > re) && (je.forEach((function(ee) {
            le.push({
              file: ee,
              errors: [se]
            })
          })), je.splice(0)), He({
            acceptedFiles: je,
            fileRejections: le,
            type: "setFiles"
          }), Ae && Ae(je, le, Qe), le.length > 0 && fe && fe(le, Qe), je.length > 0 && we && we(je, Qe)
        }), [He, Ye, Te, ne, Re, re, Ae, we, fe, te]),
        cQ = (0, le.useCallback)((function(ee) {
          ee.preventDefault(), ee.persist(), zQ(ee), RQ.current = [], Xe(ee) && Promise.resolve(ae(ee)).then((function(Qe) {
            Oe(ee) && !Ge || pQ(Qe, ee)
          })).catch((function(ee) {
            return AQ(ee)
          })), He({
            type: "reset"
          })
        }), [ae, pQ, AQ, Ge]),
        vQ = (0, le.useCallback)((function() {
          if (MQ.current) {
            He({
              type: "openDialog"
            }), qe();
            var ee = {
              multiple: Ye,
              types: Ue
            };
            window.showOpenFilePicker(ee).then((function(ee) {
              return ae(ee)
            })).then((function(ee) {
              pQ(ee, null), He({
                type: "closeDialog"
              })
            })).catch((function(ee) {
              var Qe;
              (Qe = ee) instanceof DOMException && ("AbortError" === Qe.name || Qe.code === Qe.ABORT_ERR) ? (Je(ee), He({
                type: "closeDialog"
              })) : ! function(ee) {
                return ee instanceof DOMException && ("SecurityError" === ee.name || ee.code === ee.SECURITY_ERR)
              }(ee) ? AQ(ee) : (MQ.current = !1, Ce.current ? (Ce.current.value = null, Ce.current.click()) : AQ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Ce.current && (He({
            type: "openDialog"
          }), qe(), Ce.current.value = null, Ce.current.click())
        }), [He, qe, Je, me, pQ, AQ, Ue, Ye]),
        SQ = (0, le.useCallback)((function(ee) {
          We.current && We.current.isEqualNode(ee.target) && (" " !== ee.key && "Enter" !== ee.key && 32 !== ee.keyCode && 13 !== ee.keyCode || (ee.preventDefault(), vQ()))
        }), [We, vQ]),
        hQ = (0, le.useCallback)((function() {
          He({
            type: "focus"
          })
        }), []),
        GQ = (0, le.useCallback)((function() {
          He({
            type: "blur"
          })
        }), []),
        FQ = (0, le.useCallback)((function() {
          ve || (! function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ee) {
              return -1 !== ee.indexOf("MSIE") || -1 !== ee.indexOf("Trident/")
            }(ee) || function(ee) {
              return -1 !== ee.indexOf("Edge/")
            }(ee)
          }() ? vQ() : setTimeout(vQ, 0))
        }), [ve, vQ]),
        gQ = function(ee) {
          return Me ? null : ee
        },
        tQ = function(ee) {
          return Se ? null : gQ(ee)
        },
        BQ = function(ee) {
          return he ? null : gQ(ee)
        },
        zQ = function(ee) {
          Ge && ee.stopPropagation()
        },
        LQ = (0, le.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Qe = ee.refKey,
              je = void 0 === Qe ? "ref" : Qe,
              le = ee.role,
              ae = ee.onKeyDown,
              Re = ee.onFocus,
              ne = ee.onBlur,
              Ye = ee.onClick,
              re = ee.onDragEnter,
              oe = ee.onDragOver,
              Ke = ee.onDragLeave,
              ie = ee.onDrop,
              Ae = rQ(ee, eQ);
            return nQ(nQ(YQ({
              onKeyDown: tQ(Ee(ae, SQ)),
              onFocus: tQ(Ee(Re, hQ)),
              onBlur: tQ(Ee(ne, GQ)),
              onClick: gQ(Ee(Ye, FQ)),
              onDragEnter: BQ(Ee(re, NQ)),
              onDragOver: BQ(Ee(oe, PQ)),
              onDragLeave: BQ(Ee(Ke, mQ)),
              onDrop: BQ(Ee(ie, cQ)),
              role: "string" === typeof le && "" !== le ? le : "presentation"
            }, je, We), Me || Se ? {} : {
              tabIndex: 0
            }), Ae)
          }
        }), [We, SQ, hQ, GQ, FQ, NQ, PQ, mQ, cQ, Se, he, Me]),
        TQ = (0, le.useCallback)((function(ee) {
          ee.stopPropagation()
        }), []),
        UQ = (0, le.useMemo)((function() {
          return function() {
            var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Qe = ee.refKey,
              je = void 0 === Qe ? "ref" : Qe,
              le = ee.onChange,
              Me = ee.onClick,
              ae = rQ(ee, QQ);
            return nQ(nQ({}, YQ({
              accept: Te,
              multiple: Ye,
              type: "file",
              style: {
                display: "none"
              },
              onChange: gQ(Ee(le, cQ)),
              onClick: gQ(Ee(Me, TQ)),
              tabIndex: -1
            }, je, Ce)), ae)
          }
        }), [Ce, je, Ye, cQ, Me]);
      return nQ(nQ({}, Ie), {}, {
        pL: Ze && !Me,
        getRootProps: LQ,
        getInputProps: UQ,
        rootRef: We,
        inputRef: Ce,
        open: gQ(vQ)
      })
    }

    function wQ(ee, Qe) {
      switch (Qe.type) {
        case "focus":
          return nQ(nQ({}, ee), {}, {
            pL: !0
          });
        case "blur":
          return nQ(nQ({}, ee), {}, {
            pL: !1
          });
        case "openDialog":
          return nQ(nQ({}, iQ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return nQ(nQ({}, ee), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return nQ(nQ({}, ee), {}, {
            isDragActive: Qe.isDragActive,
            isDragAccept: Qe.isDragAccept,
            isDragReject: Qe.isDragReject
          });
        case "setFiles":
          return nQ(nQ({}, ee), {}, {
            acceptedFiles: Qe.acceptedFiles,
            fileRejections: Qe.fileRejections
          });
        case "reset":
          return nQ({}, iQ);
        default:
          return ee
      }
    }

    function fQ() {}
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);