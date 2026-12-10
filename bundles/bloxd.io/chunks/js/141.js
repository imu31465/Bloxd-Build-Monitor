export const id = 141;
export const ids = [141];
export const modules = {
  7159: (ff, tf) => {
    tf.d = function(ff, tf) {
      if (ff && tf) {
        var If = Array.isArray(tf) ? tf : tf.split(","),
          bf = ff.name || "",
          ef = (ff.type || "").toLowerCase(),
          Lf = ef.replace(/\/.*$/, "");
        return If.some((function(ff) {
          var tf = ff.trim().toLowerCase();
          return "." === tf.charAt(0) ? bf.toLowerCase().endsWith(tf) : tf.endsWith("/*") ? Lf === tf.replace(/\/.*$/, "") : ef === tf
        }))
      }
      return !0
    }
  },
  7134: (ff, tf, If) => {
    If.d(tf, {
      b: () => ot
    });
    var bf = If(77),
      ef = If(7143),
      Lf = If.n(ef);

    function nf(ff, tf, If, bf) {
      return new(If || (If = Promise))((function(ef, Lf) {
        function nf(ff) {
          try {
            af(bf.next(ff))
          } catch (tf) {
            Lf(tf)
          }
        }

        function Ef(ff) {
          try {
            af(bf.throw(ff))
          } catch (tf) {
            Lf(tf)
          }
        }

        function af(ff) {
          var tf;
          ff.done ? ef(ff.value) : (tf = ff.value, tf instanceof If ? tf : new If((function(ff) {
            ff(tf)
          }))).then(nf, Ef)
        }
        af((bf = bf.apply(ff, tf || [])).next())
      }))
    }

    function Ef(ff, tf) {
      var If, bf, ef, Lf, nf = {
        label: 0,
        sent: function() {
          if (1 & ef[0]) throw ef[1];
          return ef[1]
        },
        trys: [],
        ops: []
      };
      return Lf = {
        next: Ef(0),
        throw: Ef(1),
        return: Ef(2)
      }, "function" === typeof Symbol && (Lf[Symbol.iterator] = function() {
        return this
      }), Lf;

      function Ef(Ef) {
        return function(af) {
          return function(Ef) {
            if (If) throw new TypeError("Generator is already executing.");
            for (; Lf && (Lf = 0, Ef[0] && (nf = 0)), nf;) try {
              if (If = 1, bf && (ef = 2 & Ef[0] ? bf.return : Ef[0] ? bf.throw || ((ef = bf.return) && ef.call(bf), 0) : bf.next) && !(ef = ef.call(bf, Ef[1])).done) return ef;
              switch (bf = 0, ef && (Ef = [2 & Ef[0], ef.value]), Ef[0]) {
                case 0:
                case 1:
                  ef = Ef;
                  break;
                case 4:
                  return nf.label++, {
                    value: Ef[1],
                    done: !1
                  };
                case 5:
                  nf.label++, bf = Ef[1], Ef = [0];
                  continue;
                case 7:
                  Ef = nf.ops.pop(), nf.trys.pop();
                  continue;
                default:
                  if (!(ef = (ef = nf.trys).length > 0 && ef[ef.length - 1]) && (6 === Ef[0] || 2 === Ef[0])) {
                    nf = 0;
                    continue
                  }
                  if (3 === Ef[0] && (!ef || Ef[1] > ef[0] && Ef[1] < ef[3])) {
                    nf.label = Ef[1];
                    break
                  }
                  if (6 === Ef[0] && nf.label < ef[1]) {
                    nf.label = ef[1], ef = Ef;
                    break
                  }
                  if (ef && nf.label < ef[2]) {
                    nf.label = ef[2], nf.ops.push(Ef);
                    break
                  }
                  ef[2] && nf.ops.pop(), nf.trys.pop();
                  continue
              }
              Ef = tf.call(ff, nf)
            } catch (af) {
              Ef = [6, af], bf = 0
            } finally {
              If = ef = 0
            }
            if (5 & Ef[0]) throw Ef[1];
            return {
              value: Ef[0] ? Ef[1] : void 0,
              done: !0
            }
          }([Ef, af])
        }
      }
    }
    Object.create;

    function af(ff, tf) {
      var If = "function" === typeof Symbol && ff[Symbol.iterator];
      if (!If) return ff;
      var bf, ef, Lf = If.call(ff),
        nf = [];
      try {
        for (;
          (void 0 === tf || tf-- > 0) && !(bf = Lf.next()).done;) nf.push(bf.value)
      } catch (Ef) {
        ef = {
          error: Ef
        }
      } finally {
        try {
          bf && !bf.done && (If = Lf.return) && If.call(Lf)
        } finally {
          if (ef) throw ef.error
        }
      }
      return nf
    }

    function df(ff, tf, If) {
      if (If || 2 === arguments.length)
        for (var bf, ef = 0, Lf = tf.length; ef < Lf; ef++) !bf && ef in tf || (bf || (bf = Array.prototype.slice.call(tf, 0, ef)), bf[ef] = tf[ef]);
      return ff.concat(bf || Array.prototype.slice.call(tf))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var sf = new Map([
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
      ["Xn", "application/vnd.ms-outlook"]
    ]);

    function Df(ff, tf) {
      var If = function(ff) {
        var tf = ff.name;
        if (tf && -1 !== tf.lastIndexOf(".") && !ff.type) {
          var If = tf.split(".").pop().toLowerCase(),
            bf = sf.get(If);
          bf && Object.defineProperty(ff, "type", {
            value: bf,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ff
      }(ff);
      if ("string" !== typeof If.path) {
        var bf = ff.webkitRelativePath;
        Object.defineProperty(If, "path", {
          value: "string" === typeof tf ? tf : "string" === typeof bf && bf.length > 0 ? bf : ff.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return If
    }
    var zf = [".DS_Store", "Thumbs.db"];

    function uf(ff) {
      return "object" === typeof ff && null !== ff
    }

    function Xf(ff) {
      return Uf(ff.target.files).map((function(ff) {
        return Df(ff)
      }))
    }

    function of(ff) {
      return nf(this, void 0, void 0, (function() {
        return Ef(this, (function(tf) {
          switch (tf.label) {
            case 0:
              return [4, Promise.all(ff.map((function(ff) {
                return ff.getFile()
              })))];
            case 1:
              return [2, tf.sent().map((function(ff) {
                return Df(ff)
              }))]
          }
        }))
      }))
    }

    function Cf(ff, tf) {
      return nf(this, void 0, void 0, (function() {
        var If;
        return Ef(this, (function(bf) {
          switch (bf.label) {
            case 0:
              return ff.items ? (If = Uf(ff.items).filter((function(ff) {
                return "file" === ff.kind
              })), "drop" !== tf ? [2, If] : [4, Promise.all(If.map(Jf))]) : [3, 2];
            case 1:
              return [2, wf(rf(bf.sent()))];
            case 2:
              return [2, wf(Uf(ff.files).map((function(ff) {
                return Df(ff)
              })))]
          }
        }))
      }))
    }

    function wf(ff) {
      return ff.filter((function(ff) {
        return -1 === zf.indexOf(ff.name)
      }))
    }

    function Uf(ff) {
      if (null === ff) return [];
      for (var tf = [], If = 0; If < ff.length; If++) {
        var bf = ff[If];
        tf.push(bf)
      }
      return tf
    }

    function Jf(ff) {
      if ("function" !== typeof ff.webkitGetAsEntry) return Tf(ff);
      var tf = ff.webkitGetAsEntry();
      return tf && tf.isDirectory ? kf(tf) : Tf(ff)
    }

    function rf(ff) {
      return ff.reduce((function(ff, tf) {
        return df(df([], af(ff), !1), af(Array.isArray(tf) ? rf(tf) : [tf]), !1)
      }), [])
    }

    function Tf(ff) {
      var tf = ff.getAsFile();
      if (!tf) return Promise.reject("".concat(ff, " is not a File"));
      var If = Df(tf);
      return Promise.resolve(If)
    }

    function Of(ff) {
      return nf(this, void 0, void 0, (function() {
        return Ef(this, (function(tf) {
          return [2, ff.isDirectory ? kf(ff) : Kf(ff)]
        }))
      }))
    }

    function kf(ff) {
      var tf = ff.createReader();
      return new Promise((function(ff, If) {
        var bf = [];
        ! function ef() {
          var Lf = this;
          tf.readEntries((function(tf) {
            return nf(Lf, void 0, void 0, (function() {
              var Lf, nf, af;
              return Ef(this, (function(Ef) {
                switch (Ef.label) {
                  case 0:
                    if (tf.length) return [3, 5];
                    Ef.label = 1;
                  case 1:
                    return Ef.trys.push([1, 3, , 4]), [4, Promise.all(bf)];
                  case 2:
                    return Lf = Ef.sent(), ff(Lf), [3, 4];
                  case 3:
                    return nf = Ef.sent(), If(nf), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    af = Promise.all(tf.map(Of)), bf.push(af), ef(), Ef.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ff) {
            If(ff)
          }))
        }()
      }))
    }

    function Kf(ff) {
      return nf(this, void 0, void 0, (function() {
        return Ef(this, (function(tf) {
          return [2, new Promise((function(tf, If) {
            ff.file((function(If) {
              var bf = Df(If, ff.fullPath);
              tf(bf)
            }), (function(ff) {
              If(ff)
            }))
          }))]
        }))
      }))
    }
    var lf = If(7159);

    function Bf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return jf(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || Vf(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Yf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Qf(Object(If), !0).forEach((function(tf) {
          Af(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Qf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Af(ff, tf, If) {
      return tf in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Sf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" !== typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null == If) return;
        var bf, ef, Lf = [],
          nf = !0,
          Ef = !1;
        try {
          for (If = If.call(ff); !(nf = (bf = If.next()).done) && (Lf.push(bf.value), !tf || Lf.length !== tf); nf = !0);
        } catch (af) {
          Ef = !0, ef = af
        } finally {
          try {
            nf || null == If.return || If.return()
          } finally {
            if (Ef) throw ef
          }
        }
        return Lf
      }(ff, tf) || Vf(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vf(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return jf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? jf(ff, tf) : void 0
      }
    }

    function jf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var Rf = "file-invalid-type",
      Pf = "file-too-large",
      yf = "file-too-small",
      mf = "too-many-files",
      hf = function(ff) {
        ff = Array.isArray(ff) && 1 === ff.length ? ff[0] : ff;
        var tf = Array.isArray(ff) ? "one of ".concat(ff.join(", ")) : ff;
        return {
          code: Rf,
          message: "File type must be ".concat(tf)
        }
      },
      vf = function(ff) {
        return {
          code: Pf,
          message: "File is larger than ".concat(ff, " ").concat(1 === ff ? "byte" : "bytes")
        }
      },
      Nf = function(ff) {
        return {
          code: yf,
          message: "File is smaller than ".concat(ff, " ").concat(1 === ff ? "byte" : "bytes")
        }
      },
      Gf = {
        code: mf,
        message: "Too many files"
      };

    function Zf(ff, tf) {
      var If = "application/x-moz-file" === ff.type || (0, lf.d)(ff, tf);
      return [If, If ? null : hf(tf)]
    }

    function xf(ff, tf, If) {
      if (Mf(ff.size))
        if (Mf(tf) && Mf(If)) {
          if (ff.size > If) return [!1, vf(If)];
          if (ff.size < tf) return [!1, Nf(tf)]
        } else {
          if (Mf(tf) && ff.size < tf) return [!1, Nf(tf)];
          if (Mf(If) && ff.size > If) return [!1, vf(If)]
        } return [!0, null]
    }

    function Mf(ff) {
      return void 0 !== ff && null !== ff
    }

    function Wf(ff) {
      return "function" === typeof ff.isPropagationStopped ? ff.isPropagationStopped() : "undefined" !== typeof ff.cancelBubble && ff.cancelBubble
    }

    function qf(ff) {
      return ff.dataTransfer ? Array.prototype.some.call(ff.dataTransfer.types, (function(ff) {
        return "Files" === ff || "application/x-moz-file" === ff
      })) : !!ff.target && !!ff.target.files
    }

    function gf(ff) {
      ff.preventDefault()
    }

    function pf() {
      for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
      return function(ff) {
        for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
        return tf.some((function(tf) {
          return !Wf(ff) && tf && tf.apply(void 0, [ff].concat(bf)), Wf(ff)
        }))
      }
    }

    function Ff(ff) {
      return "audio/*" === ff || "video/*" === ff || "image/*" === ff || "text/*" === ff || /\w+\/[-+.\w]+/g.test(ff)
    }

    function Hf(ff) {
      return /^.*\.[\w]+$/.test(ff)
    }
    var ft = ["children"],
      tt = ["open"],
      It = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      bt = ["refKey", "onChange", "onClick"];

    function et(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Et(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || nt(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Lt(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" !== typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null == If) return;
        var bf, ef, Lf = [],
          nf = !0,
          Ef = !1;
        try {
          for (If = If.call(ff); !(nf = (bf = If.next()).done) && (Lf.push(bf.value), !tf || Lf.length !== tf); nf = !0);
        } catch (af) {
          Ef = !0, ef = af
        } finally {
          try {
            nf || null == If.return || If.return()
          } finally {
            if (Ef) throw ef
          }
        }
        return Lf
      }(ff, tf) || nt(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nt(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return Et(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? Et(ff, tf) : void 0
      }
    }

    function Et(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function dt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function ct(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? dt(Object(If), !0).forEach((function(tf) {
          st(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : dt(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function st(ff, tf, If) {
      return tf in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Dt(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If, bf, ef = {},
          Lf = Object.keys(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || (ef[If] = ff[If]);
        return ef
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var zt = (0, bf.forwardRef)((function(ff, tf) {
      var If = ff.children,
        ef = ot(Dt(ff, ft)),
        Lf = ef.open,
        nf = Dt(ef, tt);
      return (0, bf.useImperativeHandle)(tf, (function() {
        return {
          open: Lf
        }
      }), [Lf]), bf.createElement(bf.Fragment, null, If(ct(ct({}, nf), {}, {
        open: Lf
      })))
    }));
    zt.displayName = "Dropzone";
    var ut = {
      disabled: !1,
      getFilesFromEvent: function(ff) {
        return nf(this, void 0, void 0, (function() {
          return Ef(this, (function(tf) {
            return uf(ff) && uf(ff.dataTransfer) ? [2, Cf(ff.dataTransfer, ff.type)] : function(ff) {
              return uf(ff) && uf(ff.target)
            }(ff) ? [2, Xf(ff)] : Array.isArray(ff) && ff.every((function(ff) {
              return "getFile" in ff && "function" === typeof ff.getFile
            })) ? [2, of(ff)] : [2, []]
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
    zt.defaultProps = ut, zt.propTypes = {
      children: Lf().func,
      accept: Lf().objectOf(Lf().arrayOf(Lf().string)),
      multiple: Lf().bool,
      preventDropOnDocument: Lf().bool,
      noClick: Lf().bool,
      noKeyboard: Lf().bool,
      noDrag: Lf().bool,
      noDragEventsBubbling: Lf().bool,
      minSize: Lf().number,
      maxSize: Lf().number,
      maxFiles: Lf().number,
      disabled: Lf().bool,
      getFilesFromEvent: Lf().func,
      onFileDialogCancel: Lf().func,
      onFileDialogOpen: Lf().func,
      useFsAccessApi: Lf().bool,
      autoFocus: Lf().bool,
      onDragEnter: Lf().func,
      onDragLeave: Lf().func,
      onDragOver: Lf().func,
      onDrop: Lf().func,
      onDropAccepted: Lf().func,
      onDropRejected: Lf().func,
      onError: Lf().func,
      validator: Lf().func
    };
    var Xt = {
      bK: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function ot() {
      var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        tf = ct(ct({}, ut), ff),
        If = tf.accept,
        ef = tf.disabled,
        Lf = tf.getFilesFromEvent,
        nf = tf.maxSize,
        Ef = tf.minSize,
        af = tf.multiple,
        df = tf.maxFiles,
        sf = tf.onDragEnter,
        Df = tf.onDragLeave,
        zf = tf.onDragOver,
        uf = tf.onDrop,
        Xf = tf.onDropAccepted,
        of = tf.onDropRejected,
        Cf = tf.onFileDialogCancel,
        wf = tf.onFileDialogOpen,
        Uf = tf.useFsAccessApi,
        Jf = tf.autoFocus,
        rf = tf.preventDropOnDocument,
        Tf = tf.noClick,
        Of = tf.noKeyboard,
        kf = tf.noDrag,
        Kf = tf.noDragEventsBubbling,
        lf = tf.onError,
        Qf = tf.validator,
        Vf = (0, bf.useMemo)((function() {
          return function(ff) {
            if (Mf(ff)) return Object.entries(ff).reduce((function(ff, tf) {
              var If = Sf(tf, 2),
                bf = If[0],
                ef = If[1];
              return [].concat(Bf(ff), [bf], Bf(ef))
            }), []).filter((function(ff) {
              return Ff(ff) || Hf(ff)
            })).join(",")
          }(If)
        }), [If]),
        jf = (0, bf.useMemo)((function() {
          return function(ff) {
            return Mf(ff) ? [{
              description: "Files",
              accept: Object.entries(ff).filter((function(ff) {
                var tf = Sf(ff, 2),
                  If = tf[0],
                  bf = tf[1],
                  ef = !0;
                return Ff(If) || (console.warn('Skipped "'.concat(If, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), ef = !1), Array.isArray(bf) && bf.every(Hf) || (console.warn('Skipped "'.concat(If, '" because an invalid file extension was provided.')), ef = !1), ef
              })).reduce((function(ff, tf) {
                var If = Sf(tf, 2),
                  bf = If[0],
                  ef = If[1];
                return Yf(Yf({}, ff), {}, Af({}, bf, ef))
              }), {})
            }] : ff
          }(If)
        }), [If]),
        Rf = (0, bf.useMemo)((function() {
          return "function" === typeof wf ? wf : wt
        }), [wf]),
        Pf = (0, bf.useMemo)((function() {
          return "function" === typeof Cf ? Cf : wt
        }), [Cf]),
        yf = (0, bf.useRef)(null),
        mf = (0, bf.useRef)(null),
        hf = Lt((0, bf.useReducer)(Ct, Xt), 2),
        vf = hf[0],
        Nf = hf[1],
        ft = vf.bK,
        tt = vf.isFileDialogActive,
        nt = (0, bf.useRef)("undefined" !== typeof window && window.isSecureContext && Uf && "showOpenFilePicker" in window),
        Et = function() {
          !nt.current && tt && setTimeout((function() {
            mf.current && (mf.current.files.length || (Nf({
              type: "closeDialog"
            }), Pf()))
          }), 300)
        };
      (0, bf.useEffect)((function() {
        return window.addEventListener("focus", Et, !1),
          function() {
            window.removeEventListener("focus", Et, !1)
          }
      }), [mf, tt, Pf, nt]);
      var dt = (0, bf.useRef)([]),
        zt = function(ff) {
          yf.current && yf.current.contains(ff.target) || (ff.preventDefault(), dt.current = [])
        };
      (0, bf.useEffect)((function() {
        return rf && (document.addEventListener("dragover", gf, !1), document.addEventListener("drop", zt, !1)),
          function() {
            rf && (document.removeEventListener("dragover", gf), document.removeEventListener("drop", zt))
          }
      }), [yf, rf]), (0, bf.useEffect)((function() {
        return !ef && Jf && yf.current && yf.current.focus(),
          function() {}
      }), [yf, Jf, ef]);
      var ot = (0, bf.useCallback)((function(ff) {
          lf ? lf(ff) : console.error(ff)
        }), [lf]),
        Ut = (0, bf.useCallback)((function(ff) {
          ff.preventDefault(), ff.persist(), Vt(ff), dt.current = [].concat(et(dt.current), [ff.target]), qf(ff) && Promise.resolve(Lf(ff)).then((function(tf) {
            if (!Wf(ff) || Kf) {
              var If = tf.length,
                bf = If > 0 && function(ff) {
                  var tf = ff.files,
                    If = ff.accept,
                    bf = ff.minSize,
                    ef = ff.maxSize,
                    Lf = ff.multiple,
                    nf = ff.maxFiles,
                    Ef = ff.validator;
                  return !(!Lf && tf.length > 1 || Lf && nf >= 1 && tf.length > nf) && tf.every((function(ff) {
                    var tf = Sf(Zf(ff, If), 1)[0],
                      Lf = Sf(xf(ff, bf, ef), 1)[0],
                      nf = Ef ? Ef(ff) : null;
                    return tf && Lf && !nf
                  }))
                }({
                  files: tf,
                  accept: Vf,
                  minSize: Ef,
                  maxSize: nf,
                  multiple: af,
                  maxFiles: df,
                  validator: Qf
                });
              Nf({
                isDragAccept: bf,
                isDragReject: If > 0 && !bf,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), sf && sf(ff)
            }
          })).catch((function(ff) {
            return ot(ff)
          }))
        }), [Lf, sf, ot, Kf, Vf, Ef, nf, af, df, Qf]),
        Jt = (0, bf.useCallback)((function(ff) {
          ff.preventDefault(), ff.persist(), Vt(ff);
          var tf = qf(ff);
          if (tf && ff.dataTransfer) try {
            ff.dataTransfer.dropEffect = "copy"
          } catch (If) {}
          return tf && zf && zf(ff), !1
        }), [zf, Kf]),
        rt = (0, bf.useCallback)((function(ff) {
          ff.preventDefault(), ff.persist(), Vt(ff);
          var tf = dt.current.filter((function(ff) {
              return yf.current && yf.current.contains(ff)
            })),
            If = tf.indexOf(ff.target); - 1 !== If && tf.splice(If, 1), dt.current = tf, tf.length > 0 || (Nf({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), qf(ff) && Df && Df(ff))
        }), [yf, Df, Kf]),
        Tt = (0, bf.useCallback)((function(ff, tf) {
          var If = [],
            bf = [];
          ff.forEach((function(ff) {
            var tf = Lt(Zf(ff, Vf), 2),
              ef = tf[0],
              Lf = tf[1],
              af = Lt(xf(ff, Ef, nf), 2),
              df = af[0],
              sf = af[1],
              Df = Qf ? Qf(ff) : null;
            if (ef && df && !Df) If.push(ff);
            else {
              var zf = [Lf, sf];
              Df && (zf = zf.concat(Df)), bf.push({
                file: ff,
                errors: zf.filter((function(ff) {
                  return ff
                }))
              })
            }
          })), (!af && If.length > 1 || af && df >= 1 && If.length > df) && (If.forEach((function(ff) {
            bf.push({
              file: ff,
              errors: [Gf]
            })
          })), If.splice(0)), Nf({
            acceptedFiles: If,
            fileRejections: bf,
            type: "setFiles"
          }), uf && uf(If, bf, tf), bf.length > 0 && of && of(bf, tf), If.length > 0 && Xf && Xf(If, tf)
        }), [Nf, af, Vf, Ef, nf, df, uf, Xf, of, Qf]),
        Ot = (0, bf.useCallback)((function(ff) {
          ff.preventDefault(), ff.persist(), Vt(ff), dt.current = [], qf(ff) && Promise.resolve(Lf(ff)).then((function(tf) {
            Wf(ff) && !Kf || Tt(tf, ff)
          })).catch((function(ff) {
            return ot(ff)
          })), Nf({
            type: "reset"
          })
        }), [Lf, Tt, ot, Kf]),
        kt = (0, bf.useCallback)((function() {
          if (nt.current) {
            Nf({
              type: "openDialog"
            }), Rf();
            var ff = {
              multiple: af,
              types: jf
            };
            window.showOpenFilePicker(ff).then((function(ff) {
              return Lf(ff)
            })).then((function(ff) {
              Tt(ff, null), Nf({
                type: "closeDialog"
              })
            })).catch((function(ff) {
              var tf;
              (tf = ff) instanceof DOMException && ("AbortError" === tf.name || tf.code === tf.ABORT_ERR) ? (Pf(ff), Nf({
                type: "closeDialog"
              })) : ! function(ff) {
                return ff instanceof DOMException && ("SecurityError" === ff.name || ff.code === ff.SECURITY_ERR)
              }(ff) ? ot(ff) : (nt.current = !1, mf.current ? (mf.current.value = null, mf.current.click()) : ot(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else mf.current && (Nf({
            type: "openDialog"
          }), Rf(), mf.current.value = null, mf.current.click())
        }), [Nf, Rf, Pf, Uf, Tt, ot, jf, af]),
        Kt = (0, bf.useCallback)((function(ff) {
          yf.current && yf.current.isEqualNode(ff.target) && (" " !== ff.key && "Enter" !== ff.key && 32 !== ff.keyCode && 13 !== ff.keyCode || (ff.preventDefault(), kt()))
        }), [yf, kt]),
        lt = (0, bf.useCallback)((function() {
          Nf({
            type: "focus"
          })
        }), []),
        Bt = (0, bf.useCallback)((function() {
          Nf({
            type: "blur"
          })
        }), []),
        Qt = (0, bf.useCallback)((function() {
          Tf || (! function() {
            var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ff) {
              return -1 !== ff.indexOf("MSIE") || -1 !== ff.indexOf("Trident/")
            }(ff) || function(ff) {
              return -1 !== ff.indexOf("Edge/")
            }(ff)
          }() ? kt() : setTimeout(kt, 0))
        }), [Tf, kt]),
        Yt = function(ff) {
          return ef ? null : ff
        },
        At = function(ff) {
          return Of ? null : Yt(ff)
        },
        St = function(ff) {
          return kf ? null : Yt(ff)
        },
        Vt = function(ff) {
          Kf && ff.stopPropagation()
        },
        jt = (0, bf.useMemo)((function() {
          return function() {
            var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              tf = ff.refKey,
              If = void 0 === tf ? "ref" : tf,
              bf = ff.role,
              Lf = ff.onKeyDown,
              nf = ff.onFocus,
              Ef = ff.onBlur,
              af = ff.onClick,
              df = ff.onDragEnter,
              sf = ff.onDragOver,
              Df = ff.onDragLeave,
              zf = ff.onDrop,
              uf = Dt(ff, It);
            return ct(ct(st({
              onKeyDown: At(pf(Lf, Kt)),
              onFocus: At(pf(nf, lt)),
              onBlur: At(pf(Ef, Bt)),
              onClick: Yt(pf(af, Qt)),
              onDragEnter: St(pf(df, Ut)),
              onDragOver: St(pf(sf, Jt)),
              onDragLeave: St(pf(Df, rt)),
              onDrop: St(pf(zf, Ot)),
              role: "string" === typeof bf && "" !== bf ? bf : "presentation"
            }, If, yf), ef || Of ? {} : {
              tabIndex: 0
            }), uf)
          }
        }), [yf, Kt, lt, Bt, Qt, Ut, Jt, rt, Ot, Of, kf, ef]),
        Rt = (0, bf.useCallback)((function(ff) {
          ff.stopPropagation()
        }), []),
        Pt = (0, bf.useMemo)((function() {
          return function() {
            var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              tf = ff.refKey,
              If = void 0 === tf ? "ref" : tf,
              bf = ff.onChange,
              ef = ff.onClick,
              Lf = Dt(ff, bt);
            return ct(ct({}, st({
              accept: Vf,
              multiple: af,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Yt(pf(bf, Ot)),
              onClick: Yt(pf(ef, Rt)),
              tabIndex: -1
            }, If, mf)), Lf)
          }
        }), [mf, If, af, Ot, ef]);
      return ct(ct({}, vf), {}, {
        bK: ft && !ef,
        getRootProps: jt,
        getInputProps: Pt,
        rootRef: yf,
        inputRef: mf,
        open: Yt(kt)
      })
    }

    function Ct(ff, tf) {
      switch (tf.type) {
        case "focus":
          return ct(ct({}, ff), {}, {
            bK: !0
          });
        case "blur":
          return ct(ct({}, ff), {}, {
            bK: !1
          });
        case "openDialog":
          return ct(ct({}, Xt), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return ct(ct({}, ff), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return ct(ct({}, ff), {}, {
            isDragActive: tf.isDragActive,
            isDragAccept: tf.isDragAccept,
            isDragReject: tf.isDragReject
          });
        case "setFiles":
          return ct(ct({}, ff), {}, {
            acceptedFiles: tf.acceptedFiles,
            fileRejections: tf.fileRejections
          });
        case "reset":
          return ct({}, Xt);
        default:
          return ff
      }
    }

    function wt() {}
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);