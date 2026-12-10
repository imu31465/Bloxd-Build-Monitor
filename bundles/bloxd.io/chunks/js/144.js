export const id = 144;
export const ids = [144];
export const modules = {
  8824: (ff, tf, If) => {
    function bf(ff) {
      return bf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, bf(ff)
    }
    Object.defineProperty(tf, "__esModule", {
      value: !0
    }), tf.default = void 0;
    var ef = Df(If(1293)),
      Lf = function(ff, tf) {
        if (!tf && ff && ff.__esModule) return ff;
        if (null === ff || "object" !== bf(ff) && "function" !== typeof ff) return {
          default: ff
        };
        var If = sf(tf);
        if (If && If.has(ff)) return If.get(ff);
        var ef = {},
          Lf = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var nf in ff)
          if ("default" !== nf && Object.prototype.hasOwnProperty.call(ff, nf)) {
            var Ef = Lf ? Object.getOwnPropertyDescriptor(ff, nf) : null;
            Ef && (Ef.get || Ef.set) ? Object.defineProperty(ef, nf, Ef) : ef[nf] = ff[nf]
          } ef.default = ff, If && If.set(ff, ef);
        return ef
      }(If(77)),
      nf = Df(If(7143)),
      Ef = Df(If(8833)),
      af = If(8835),
      df = If(1474);

    function sf(ff) {
      if ("function" !== typeof WeakMap) return null;
      var tf = new WeakMap,
        If = new WeakMap;
      return (sf = function(ff) {
        return ff ? If : tf
      })(ff)
    }

    function Df(ff) {
      return ff && ff.__esModule ? ff : {
        default: ff
      }
    }

    function zf(ff, tf) {
      var If = "undefined" !== typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
      if (!If) {
        if (Array.isArray(ff) || (If = function(ff, tf) {
            if (!ff) return;
            if ("string" === typeof ff) return uf(ff, tf);
            var If = Object.prototype.toString.call(ff).slice(8, -1);
            "Object" === If && ff.constructor && (If = ff.constructor.name);
            if ("Map" === If || "Set" === If) return Array.from(ff);
            if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return uf(ff, tf)
          }(ff)) || tf && ff && "number" === typeof ff.length) {
          If && (ff = If);
          var bf = 0,
            ef = function() {};
          return {
            s: ef,
            n: function() {
              return bf >= ff.length ? {
                done: !0
              } : {
                done: !1,
                value: ff[bf++]
              }
            },
            e: function(ff) {
              throw ff
            },
            f: ef
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Lf, nf = !0,
        Ef = !1;
      return {
        s: function() {
          If = If.call(ff)
        },
        n: function() {
          var ff = If.next();
          return nf = ff.done, ff
        },
        e: function(ff) {
          Ef = !0, Lf = ff
        },
        f: function() {
          try {
            nf || null == If.return || If.return()
          } finally {
            if (Ef) throw Lf
          }
        }
      }
    }

    function uf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Xf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, bf.key, bf)
      }
    }

    function of(ff, tf) {
      return of = Object.setPrototypeOf || function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, of(ff, tf)
    }

    function Cf(ff) {
      var tf = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ff) {
          return !1
        }
      }();
      return function() {
        var If, ef = Uf(ff);
        if (tf) {
          var Lf = Uf(this).constructor;
          If = Reflect.construct(ef, arguments, Lf)
        } else If = ef.apply(this, arguments);
        return function(ff, tf) {
          if (tf && ("object" === bf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return wf(ff)
        }(this, If)
      }
    }

    function wf(ff) {
      if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ff
    }

    function Uf(ff) {
      return Uf = Object.setPrototypeOf ? Object.getPrototypeOf : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Uf(ff)
    }

    function Jf(ff, tf, If) {
      return tf in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var rf = {
        orientation: {
          horizontal: {
            dimension: "width",
            direction: "left",
            reverseDirection: "right",
            coordinate: "x"
          },
          vertical: {
            dimension: "height",
            direction: "top",
            reverseDirection: "bottom",
            coordinate: "y"
          }
        }
      },
      Tf = function(ff) {
        ! function(ff, tf) {
          if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ff, "prototype", {
            value: Object.create(tf && tf.prototype, {
              constructor: {
                value: ff,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), tf && of(ff, tf)
        }(nf, ff);
        var tf, If, bf, Lf = Cf(nf);

        function nf(ff, tf) {
          var If;
          return function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, nf), Jf(wf(If = Lf.call(this, ff, tf)), "handleFormat", (function(ff) {
            var tf = If.props.format;
            return tf ? tf(ff) : ff
          })), Jf(wf(If), "handleUpdate", (function() {
            if (If.slider) {
              var ff = If.props.orientation,
                tf = (0, af.capitalize)(rf.orientation[ff].dimension),
                bf = If.slider["offset".concat(tf)],
                ef = If.handle["offset".concat(tf)];
              If.setState({
                limit: bf - ef,
                grab: ef / 2
              })
            }
          })), Jf(wf(If), "handleStart", (function(ff) {
            var tf = If.props.onChangeStart;
            document.addEventListener("mousemove", If.handleDrag), document.addEventListener("mouseup", If.handleEnd), If.setState({
              active: !0
            }, (function() {
              tf && tf(ff)
            }))
          })), Jf(wf(If), "handleDrag", (function(ff) {
            ff.stopPropagation();
            var tf = If.props.onChange,
              bf = ff.target,
              ef = bf.className,
              Lf = bf.classList,
              nf = bf.dataset;
            if (tf && "rangeslider__labels" !== ef) {
              var Ef = If.position(ff);
              Lf && Lf.contains("rangeslider__label-item") && nf.value && (Ef = parseFloat(nf.value)), tf && tf(Ef, ff)
            }
          })), Jf(wf(If), "handleEnd", (function(ff) {
            var tf = If.props.onChangeComplete;
            If.setState({
              active: !1
            }, (function() {
              tf && tf(ff)
            })), document.removeEventListener("mousemove", If.handleDrag), document.removeEventListener("mouseup", If.handleEnd)
          })), Jf(wf(If), "handleKeyDown", (function(ff) {
            ff.preventDefault();
            var tf, bf = ff.keyCode,
              ef = If.props,
              Lf = ef.value,
              nf = ef.min,
              Ef = ef.max,
              af = ef.step,
              df = ef.onChange;
            switch (bf) {
              case 38:
              case 39:
                tf = Lf + af > Ef ? Ef : Lf + af, df && df(tf, ff);
                break;
              case 37:
              case 40:
                tf = Lf - af < nf ? nf : Lf - af, df && df(tf, ff)
            }
          })), Jf(wf(If), "getPositionFromValue", (function(ff) {
            var tf = If.state.limit,
              bf = If.props,
              ef = bf.min,
              Lf = (ff - ef) / (bf.max - ef);
            return Math.round(Lf * tf)
          })), Jf(wf(If), "getValueFromPosition", (function(ff) {
            var tf = If.state.limit,
              bf = If.props,
              ef = bf.orientation,
              Lf = bf.min,
              nf = bf.max,
              Ef = bf.step,
              df = (0, af.clamp)(ff, 0, tf) / (tf || 1),
              sf = Ef * Math.round(df * (nf - Lf) / Ef),
              Df = "horizontal" === ef ? sf + Lf : nf - sf;
            return (0, af.clamp)(Df, Lf, nf)
          })), Jf(wf(If), "position", (function(ff) {
            var tf = If.state.grab,
              bf = If.props,
              ef = bf.orientation,
              Lf = bf.reverse,
              nf = If.slider,
              Ef = rf.orientation[ef].coordinate,
              df = Lf ? rf.orientation[ef].reverseDirection : rf.orientation[ef].direction,
              sf = "client".concat((0, af.capitalize)(Ef)),
              Df = ff.touches ? ff.touches[0][sf] : ff[sf],
              zf = nf.getBoundingClientRect()[df],
              uf = Lf ? zf - Df - tf : Df - zf - tf;
            return If.getValueFromPosition(uf)
          })), Jf(wf(If), "coordinates", (function(ff) {
            var tf = If.state,
              bf = tf.limit,
              ef = tf.grab,
              Lf = If.props.orientation,
              nf = If.getValueFromPosition(ff),
              Ef = If.getPositionFromValue(nf),
              af = "horizontal" === Lf ? Ef + ef : Ef;
            return {
              fill: "horizontal" === Lf ? af : bf - af,
              handle: af,
              label: af
            }
          })), Jf(wf(If), "renderLabels", (function(ff) {
            return (0, df.jsx)("ul", {
              ref: function(ff) {
                If.labels = ff
              },
              className: (0, ef.default)("rangeslider__labels"),
              children: ff
            })
          })), If.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, If
        }
        return tf = nf, (If = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Ef.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ff = this,
              tf = this.props,
              If = tf.value,
              bf = tf.orientation,
              Lf = tf.className,
              nf = tf.tooltip,
              Ef = tf.reverse,
              af = tf.labels,
              sf = tf.min,
              Df = tf.max,
              uf = tf.handleLabel,
              Xf = this.state.active,
              of = rf.orientation[bf].dimension,
              Cf = Ef ? rf.orientation[bf].reverseDirection : rf.orientation[bf].direction,
              wf = this.getPositionFromValue(If),
              Uf = this.coordinates(wf),
              Tf = Jf({}, of, "".concat(Uf.fill, "px")),
              Of = Jf({}, Cf, "".concat(Uf.handle, "px")),
              kf = nf && Xf,
              Kf = [],
              lf = Object.keys(af);
            if (lf.length > 0) {
              var Bf, Qf = zf(lf = lf.sort((function(ff, tf) {
                return Ef ? ff - tf : tf - ff
              })));
              try {
                for (Qf.s(); !(Bf = Qf.n()).done;) {
                  var Yf = Bf.value,
                    Af = this.getPositionFromValue(Yf),
                    Sf = this.coordinates(Af),
                    Vf = Jf({}, Cf, "".concat(Sf.label, "px"));
                  Kf.push((0, df.jsx)("li", {
                    className: (0, ef.default)("rangeslider__label-item"),
                    "data-value": Yf,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Vf,
                    children: this.props.labels[Yf]
                  }, Yf))
                }
              } catch (jf) {
                Qf.e(jf)
              } finally {
                Qf.f()
              }
            }
            return (0, df.jsxs)("div", {
              ref: function(tf) {
                ff.slider = tf
              },
              className: (0, ef.default)("rangeslider", "rangeslider-".concat(bf), {
                "rangeslider-reverse": Ef
              }, Lf),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": sf,
              "aria-valuemax": Df,
              "aria-valuenow": If,
              "aria-orientation": bf,
              children: [(0, df.jsx)("div", {
                className: "rangeslider__fill",
                style: Tf
              }), (0, df.jsxs)("div", {
                ref: function(tf) {
                  ff.handle = tf
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Of,
                tabIndex: 0,
                children: [kf && (0, df.jsx)("div", {
                  ref: function(tf) {
                    ff.tooltip = tf
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, df.jsx)("span", {
                    children: this.handleFormat(If)
                  })
                }), (0, df.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: uf
                })]
              }), af && this.renderLabels(Kf)]
            })
          }
        }]) && Xf(tf.prototype, If), bf && Xf(tf, bf), Object.defineProperty(tf, "prototype", {
          writable: !1
        }), nf
      }(Lf.Component);
    Jf(Tf, "propTypes", {
      min: nf.default.number,
      max: nf.default.number,
      step: nf.default.number,
      value: nf.default.number,
      orientation: nf.default.string,
      tooltip: nf.default.bool,
      reverse: nf.default.bool,
      labels: nf.default.object,
      handleLabel: nf.default.string,
      format: nf.default.func,
      onChangeStart: nf.default.func,
      onChange: nf.default.func,
      onChangeComplete: nf.default.func
    }), Jf(Tf, "defaultProps", {
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      orientation: "horizontal",
      tooltip: !0,
      reverse: !1,
      labels: {},
      handleLabel: ""
    });
    var Of = Tf;
    tf.default = Of
  },
  8821: (ff, tf, If) => {
    var bf;
    tf.d = void 0;
    var ef = ((bf = If(8824)) && bf.__esModule ? bf : {
      default: bf
    }).default;
    tf.d = ef
  },
  8835: (ff, tf) => {
    Object.defineProperty(tf, "__esModule", {
      value: !0
    }), tf.capitalize = function(ff) {
      return ff.charAt(0).toUpperCase() + ff.substr(1)
    }, tf.clamp = function(ff, tf, If) {
      return Math.min(Math.max(ff, tf), If)
    }
  },
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8833: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Kf
    });
    var bf = function() {
        if ("undefined" !== typeof Map) return Map;

        function ff(ff, tf) {
          var If = -1;
          return ff.some((function(ff, bf) {
            return ff[0] === tf && (If = bf, !0)
          })), If
        }
        return function() {
          function tf() {
            this.__entries__ = []
          }
          return Object.defineProperty(tf.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), tf.prototype.get = function(tf) {
            var If = ff(this.__entries__, tf),
              bf = this.__entries__[If];
            return bf && bf[1]
          }, tf.prototype.set = function(tf, If) {
            var bf = ff(this.__entries__, tf);
            ~bf ? this.__entries__[bf][1] = If : this.__entries__.push([tf, If])
          }, tf.prototype.delete = function(tf) {
            var If = this.__entries__,
              bf = ff(If, tf);
            ~bf && If.splice(bf, 1)
          }, tf.prototype.has = function(tf) {
            return !!~ff(this.__entries__, tf)
          }, tf.prototype.clear = function() {
            this.__entries__.splice(0)
          }, tf.prototype.forEach = function(ff, tf) {
            void 0 === tf && (tf = null);
            for (var If = 0, bf = this.__entries__; If < bf.length; If++) {
              var ef = bf[If];
              ff.call(tf, ef[1], ef[0])
            }
          }, tf
        }()
      }(),
      ef = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Lf = "undefined" !== typeof If.g && If.g.Math === Math ? If.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      nf = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Lf) : function(ff) {
        return setTimeout((function() {
          return ff(Date.now())
        }), 1e3 / 60)
      };
    var Ef = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      af = "undefined" !== typeof MutationObserver,
      df = function() {
        function ff() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ff, tf) {
            var If = !1,
              bf = !1,
              ef = 0;

            function Lf() {
              If && (If = !1, ff()), bf && af()
            }

            function Ef() {
              nf(Lf)
            }

            function af() {
              var ff = Date.now();
              if (If) {
                if (ff - ef < 2) return;
                bf = !0
              } else If = !0, bf = !1, setTimeout(Ef, tf);
              ef = ff
            }
            return af
          }(this.refresh.bind(this), 20)
        }
        return ff.prototype.addObserver = function(ff) {
          ~this.observers_.indexOf(ff) || this.observers_.push(ff), this.connected_ || this.connect_()
        }, ff.prototype.removeObserver = function(ff) {
          var tf = this.observers_,
            If = tf.indexOf(ff);
          ~If && tf.splice(If, 1), !tf.length && this.connected_ && this.disconnect_()
        }, ff.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ff.prototype.updateObservers_ = function() {
          var ff = this.observers_.filter((function(ff) {
            return ff.gatherActive(), ff.hasActive()
          }));
          return ff.forEach((function(ff) {
            return ff.broadcastActive()
          })), ff.length > 0
        }, ff.prototype.connect_ = function() {
          ef && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), af ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ff.prototype.disconnect_ = function() {
          ef && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ff.prototype.onTransitionEnd_ = function(ff) {
          var tf = ff.propertyName,
            If = void 0 === tf ? "" : tf;
          Ef.some((function(ff) {
            return !!~If.indexOf(ff)
          })) && this.refresh()
        }, ff.getInstance = function() {
          return this.instance_ || (this.instance_ = new ff), this.instance_
        }, ff.instance_ = null, ff
      }(),
      sf = function(ff, tf) {
        for (var If = 0, bf = Object.keys(tf); If < bf.length; If++) {
          var ef = bf[If];
          Object.defineProperty(ff, ef, {
            value: tf[ef],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ff
      },
      Df = function(ff) {
        return ff && ff.ownerDocument && ff.ownerDocument.defaultView || Lf
      },
      zf = Uf(0, 0, 0, 0);

    function uf(ff) {
      return parseFloat(ff) || 0
    }

    function Xf(ff) {
      for (var tf = [], If = 1; If < arguments.length; If++) tf[If - 1] = arguments[If];
      return tf.reduce((function(tf, If) {
        return tf + uf(ff["border-" + If + "-width"])
      }), 0)
    }

    function of(ff) {
      var tf = ff.clientWidth,
        If = ff.clientHeight;
      if (!tf && !If) return zf;
      var bf = Df(ff).getComputedStyle(ff),
        ef = function(ff) {
          for (var tf = {}, If = 0, bf = ["top", "right", "bottom", "left"]; If < bf.length; If++) {
            var ef = bf[If],
              Lf = ff["padding-" + ef];
            tf[ef] = uf(Lf)
          }
          return tf
        }(bf),
        Lf = ef.left + ef.right,
        nf = ef.top + ef.bottom,
        Ef = uf(bf.width),
        af = uf(bf.height);
      if ("border-box" === bf.boxSizing && (Math.round(Ef + Lf) !== tf && (Ef -= Xf(bf, "left", "right") + Lf), Math.round(af + nf) !== If && (af -= Xf(bf, "top", "bottom") + nf)), ! function(ff) {
          return ff === Df(ff).document.documentElement
        }(ff)) {
        var df = Math.round(Ef + Lf) - tf,
          sf = Math.round(af + nf) - If;
        1 !== Math.abs(df) && (Ef -= df), 1 !== Math.abs(sf) && (af -= sf)
      }
      return Uf(ef.left, ef.top, Ef, af)
    }
    var Cf = "undefined" !== typeof SVGGraphicsElement ? function(ff) {
      return ff instanceof Df(ff).SVGGraphicsElement
    } : function(ff) {
      return ff instanceof Df(ff).SVGElement && "function" === typeof ff.getBBox
    };

    function wf(ff) {
      return ef ? Cf(ff) ? function(ff) {
        var tf = ff.getBBox();
        return Uf(0, 0, tf.width, tf.height)
      }(ff) : of(ff) : zf
    }

    function Uf(ff, tf, If, bf) {
      return {
        x: ff,
        y: tf,
        width: If,
        height: bf
      }
    }
    var Jf = function() {
        function ff(ff) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Uf(0, 0, 0, 0), this.target = ff
        }
        return ff.prototype.isActive = function() {
          var ff = wf(this.target);
          return this.contentRect_ = ff, ff.width !== this.broadcastWidth || ff.height !== this.broadcastHeight
        }, ff.prototype.broadcastRect = function() {
          var ff = this.contentRect_;
          return this.broadcastWidth = ff.width, this.broadcastHeight = ff.height, ff
        }, ff
      }(),
      rf = function(ff, tf) {
        var If = function(ff) {
          var tf = ff.x,
            If = ff.y,
            bf = ff.width,
            ef = ff.height,
            Lf = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            nf = Object.create(Lf.prototype);
          return sf(nf, {
            x: tf,
            y: If,
            width: bf,
            height: ef,
            top: If,
            right: tf + bf,
            bottom: ef + If,
            left: tf
          }), nf
        }(tf);
        sf(this, {
          target: ff,
          contentRect: If
        })
      },
      Tf = function() {
        function ff(ff, tf, If) {
          if (this.activeObservations_ = [], this.observations_ = new bf, "function" !== typeof ff) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ff, this.controller_ = tf, this.callbackCtx_ = If
        }
        return ff.prototype.observe = function(ff) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ff instanceof Df(ff).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var tf = this.observations_;
            tf.has(ff) || (tf.set(ff, new Jf(ff)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ff.prototype.unobserve = function(ff) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ff instanceof Df(ff).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var tf = this.observations_;
            tf.has(ff) && (tf.delete(ff), tf.size || this.controller_.removeObserver(this))
          }
        }, ff.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ff.prototype.gatherActive = function() {
          var ff = this;
          this.clearActive(), this.observations_.forEach((function(tf) {
            tf.isActive() && ff.activeObservations_.push(tf)
          }))
        }, ff.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ff = this.callbackCtx_,
              tf = this.activeObservations_.map((function(ff) {
                return new rf(ff.target, ff.broadcastRect())
              }));
            this.callback_.call(ff, tf, ff), this.clearActive()
          }
        }, ff.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ff.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ff
      }(),
      Of = "undefined" !== typeof WeakMap ? new WeakMap : new bf,
      kf = function ff(tf) {
        if (!(this instanceof ff)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var If = df.getInstance(),
          bf = new Tf(tf, If, this);
        Of.set(this, bf)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ff) {
      kf.prototype[ff] = function() {
        var tf;
        return (tf = Of.get(this))[ff].apply(tf, arguments)
      }
    }));
    const Kf = "undefined" !== typeof Lf.ResizeObserver ? Lf.ResizeObserver : kf
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);