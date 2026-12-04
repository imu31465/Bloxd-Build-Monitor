export const id = 131;
export const ids = [131];
export const modules = {
  6718: (ss, Ms, qs) => {
    function Ps(ss) {
      return Ps = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ps(ss)
    }
    Object.defineProperty(Ms, "__esModule", {
      value: !0
    }), Ms.default = void 0;
    var as = Xs(qs(1345)),
      Ys = function(ss, Ms) {
        if (!Ms && ss && ss.__esModule) return ss;
        if (null === ss || "object" !== Ps(ss) && "function" !== typeof ss) return {
          default: ss
        };
        var qs = zs(Ms);
        if (qs && qs.has(ss)) return qs.get(ss);
        var as = {},
          Ys = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var bs in ss)
          if ("default" !== bs && Object.prototype.hasOwnProperty.call(ss, bs)) {
            var gs = Ys ? Object.getOwnPropertyDescriptor(ss, bs) : null;
            gs && (gs.get || gs.set) ? Object.defineProperty(as, bs, gs) : as[bs] = ss[bs]
          } as.default = ss, qs && qs.set(ss, as);
        return as
      }(qs(60)),
      bs = Xs(qs(6673)),
      gs = Xs(qs(6727)),
      vs = qs(6734),
      Fs = qs(1552);

    function zs(ss) {
      if ("function" !== typeof WeakMap) return null;
      var Ms = new WeakMap,
        qs = new WeakMap;
      return (zs = function(ss) {
        return ss ? qs : Ms
      })(ss)
    }

    function Xs(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function ds(ss, Ms) {
      var qs = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!qs) {
        if (Array.isArray(ss) || (qs = function(ss, Ms) {
            if (!ss) return;
            if ("string" === typeof ss) return os(ss, Ms);
            var qs = Object.prototype.toString.call(ss).slice(8, -1);
            "Object" === qs && ss.constructor && (qs = ss.constructor.name);
            if ("Map" === qs || "Set" === qs) return Array.from(ss);
            if ("Arguments" === qs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(qs)) return os(ss, Ms)
          }(ss)) || Ms && ss && "number" === typeof ss.length) {
          qs && (ss = qs);
          var Ps = 0,
            as = function() {};
          return {
            s: as,
            n: function() {
              return Ps >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[Ps++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: as
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ys, bs = !0,
        gs = !1;
      return {
        s: function() {
          qs = qs.call(ss)
        },
        n: function() {
          var ss = qs.next();
          return bs = ss.done, ss
        },
        e: function(ss) {
          gs = !0, Ys = ss
        },
        f: function() {
          try {
            bs || null == qs.return || qs.return()
          } finally {
            if (gs) throw Ys
          }
        }
      }
    }

    function os(ss, Ms) {
      (null == Ms || Ms > ss.length) && (Ms = ss.length);
      for (var qs = 0, Ps = new Array(Ms); qs < Ms; qs++) Ps[qs] = ss[qs];
      return Ps
    }

    function Bs(ss, Ms) {
      for (var qs = 0; qs < Ms.length; qs++) {
        var Ps = Ms[qs];
        Ps.enumerable = Ps.enumerable || !1, Ps.configurable = !0, "value" in Ps && (Ps.writable = !0), Object.defineProperty(ss, Ps.key, Ps)
      }
    }

    function Os(ss, Ms) {
      return Os = Object.setPrototypeOf || function(ss, Ms) {
        return ss.__proto__ = Ms, ss
      }, Os(ss, Ms)
    }

    function is(ss) {
      var Ms = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ss) {
          return !1
        }
      }();
      return function() {
        var qs, as = ts(ss);
        if (Ms) {
          var Ys = ts(this).constructor;
          qs = Reflect.construct(as, arguments, Ys)
        } else qs = as.apply(this, arguments);
        return function(ss, Ms) {
          if (Ms && ("object" === Ps(Ms) || "function" === typeof Ms)) return Ms;
          if (void 0 !== Ms) throw new TypeError("Derived constructors may only return object or undefined");
          return Ds(ss)
        }(this, qs)
      }
    }

    function Ds(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function ts(ss) {
      return ts = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ts(ss)
    }

    function Gs(ss, Ms, qs) {
      return Ms in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }
    var Zs = {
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
      Us = function(ss) {
        ! function(ss, Ms) {
          if ("function" !== typeof Ms && null !== Ms) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ss, "prototype", {
            value: Object.create(Ms && Ms.prototype, {
              constructor: {
                value: ss,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Ms && Os(ss, Ms)
        }(bs, ss);
        var Ms, qs, Ps, Ys = is(bs);

        function bs(ss, Ms) {
          var qs;
          return function(ss, Ms) {
            if (!(ss instanceof Ms)) throw new TypeError("Cannot call a class as a function")
          }(this, bs), Gs(Ds(qs = Ys.call(this, ss, Ms)), "handleFormat", (function(ss) {
            var Ms = qs.props.format;
            return Ms ? Ms(ss) : ss
          })), Gs(Ds(qs), "handleUpdate", (function() {
            if (qs.slider) {
              var ss = qs.props.orientation,
                Ms = (0, vs.capitalize)(Zs.orientation[ss].dimension),
                Ps = qs.slider["offset".concat(Ms)],
                as = qs.handle["offset".concat(Ms)];
              qs.setState({
                limit: Ps - as,
                grab: as / 2
              })
            }
          })), Gs(Ds(qs), "handleStart", (function(ss) {
            var Ms = qs.props.onChangeStart;
            document.addEventListener("mousemove", qs.handleDrag), document.addEventListener("mouseup", qs.handleEnd), qs.setState({
              active: !0
            }, (function() {
              Ms && Ms(ss)
            }))
          })), Gs(Ds(qs), "handleDrag", (function(ss) {
            ss.stopPropagation();
            var Ms = qs.props.onChange,
              Ps = ss.target,
              as = Ps.className,
              Ys = Ps.classList,
              bs = Ps.dataset;
            if (Ms && "rangeslider__labels" !== as) {
              var gs = qs.position(ss);
              Ys && Ys.contains("rangeslider__label-item") && bs.value && (gs = parseFloat(bs.value)), Ms && Ms(gs, ss)
            }
          })), Gs(Ds(qs), "handleEnd", (function(ss) {
            var Ms = qs.props.onChangeComplete;
            qs.setState({
              active: !1
            }, (function() {
              Ms && Ms(ss)
            })), document.removeEventListener("mousemove", qs.handleDrag), document.removeEventListener("mouseup", qs.handleEnd)
          })), Gs(Ds(qs), "handleKeyDown", (function(ss) {
            ss.preventDefault();
            var Ms, Ps = ss.keyCode,
              as = qs.props,
              Ys = as.value,
              bs = as.min,
              gs = as.max,
              vs = as.step,
              Fs = as.onChange;
            switch (Ps) {
              case 38:
              case 39:
                Ms = Ys + vs > gs ? gs : Ys + vs, Fs && Fs(Ms, ss);
                break;
              case 37:
              case 40:
                Ms = Ys - vs < bs ? bs : Ys - vs, Fs && Fs(Ms, ss)
            }
          })), Gs(Ds(qs), "getPositionFromValue", (function(ss) {
            var Ms = qs.state.limit,
              Ps = qs.props,
              as = Ps.min,
              Ys = (ss - as) / (Ps.max - as);
            return Math.round(Ys * Ms)
          })), Gs(Ds(qs), "getValueFromPosition", (function(ss) {
            var Ms = qs.state.limit,
              Ps = qs.props,
              as = Ps.orientation,
              Ys = Ps.min,
              bs = Ps.max,
              gs = Ps.step,
              Fs = (0, vs.clamp)(ss, 0, Ms) / (Ms || 1),
              zs = gs * Math.round(Fs * (bs - Ys) / gs),
              Xs = "horizontal" === as ? zs + Ys : bs - zs;
            return (0, vs.clamp)(Xs, Ys, bs)
          })), Gs(Ds(qs), "position", (function(ss) {
            var Ms = qs.state.grab,
              Ps = qs.props,
              as = Ps.orientation,
              Ys = Ps.reverse,
              bs = qs.slider,
              gs = Zs.orientation[as].coordinate,
              Fs = Ys ? Zs.orientation[as].reverseDirection : Zs.orientation[as].direction,
              zs = "client".concat((0, vs.capitalize)(gs)),
              Xs = ss.touches ? ss.touches[0][zs] : ss[zs],
              ds = bs.getBoundingClientRect()[Fs],
              os = Ys ? ds - Xs - Ms : Xs - ds - Ms;
            return qs.getValueFromPosition(os)
          })), Gs(Ds(qs), "coordinates", (function(ss) {
            var Ms = qs.state,
              Ps = Ms.limit,
              as = Ms.grab,
              Ys = qs.props.orientation,
              bs = qs.getValueFromPosition(ss),
              gs = qs.getPositionFromValue(bs),
              vs = "horizontal" === Ys ? gs + as : gs;
            return {
              fill: "horizontal" === Ys ? vs : Ps - vs,
              handle: vs,
              label: vs
            }
          })), Gs(Ds(qs), "renderLabels", (function(ss) {
            return (0, Fs.jsx)("ul", {
              ref: function(ss) {
                qs.labels = ss
              },
              className: (0, as.default)("rangeslider__labels"),
              children: ss
            })
          })), qs.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, qs
        }
        return Ms = bs, (qs = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new gs.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              Ms = this.props,
              qs = Ms.value,
              Ps = Ms.orientation,
              Ys = Ms.className,
              bs = Ms.tooltip,
              gs = Ms.reverse,
              vs = Ms.labels,
              zs = Ms.min,
              Xs = Ms.max,
              os = Ms.handleLabel,
              Bs = this.state.active,
              Os = Zs.orientation[Ps].dimension,
              is = gs ? Zs.orientation[Ps].reverseDirection : Zs.orientation[Ps].direction,
              Ds = this.getPositionFromValue(qs),
              ts = this.coordinates(Ds),
              Us = Gs({}, Os, "".concat(ts.fill, "px")),
              Qs = Gs({}, is, "".concat(ts.handle, "px")),
              Ws = bs && Bs,
              Es = [],
              cs = Object.keys(vs);
            if (cs.length > 0) {
              var Ss, ps = ds(cs = cs.sort((function(ss, Ms) {
                return gs ? ss - Ms : Ms - ss
              })));
              try {
                for (ps.s(); !(Ss = ps.n()).done;) {
                  var Hs = Ss.value,
                    Ks = this.getPositionFromValue(Hs),
                    ns = this.coordinates(Ks),
                    Is = Gs({}, is, "".concat(ns.label, "px"));
                  Es.push((0, Fs.jsx)("li", {
                    className: (0, as.default)("rangeslider__label-item"),
                    "data-value": Hs,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Is,
                    children: this.props.labels[Hs]
                  }, Hs))
                }
              } catch (ks) {
                ps.e(ks)
              } finally {
                ps.f()
              }
            }
            return (0, Fs.jsxs)("div", {
              ref: function(Ms) {
                ss.slider = Ms
              },
              className: (0, as.default)("rangeslider", "rangeslider-".concat(Ps), {
                "rangeslider-reverse": gs
              }, Ys),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": zs,
              "aria-valuemax": Xs,
              "aria-valuenow": qs,
              "aria-orientation": Ps,
              children: [(0, Fs.jsx)("div", {
                className: "rangeslider__fill",
                style: Us
              }), (0, Fs.jsxs)("div", {
                ref: function(Ms) {
                  ss.handle = Ms
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Qs,
                tabIndex: 0,
                children: [Ws && (0, Fs.jsx)("div", {
                  ref: function(Ms) {
                    ss.tooltip = Ms
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Fs.jsx)("span", {
                    children: this.handleFormat(qs)
                  })
                }), (0, Fs.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: os
                })]
              }), vs && this.renderLabels(Es)]
            })
          }
        }]) && Bs(Ms.prototype, qs), Ps && Bs(Ms, Ps), Object.defineProperty(Ms, "prototype", {
          writable: !1
        }), bs
      }(Ys.Component);
    Gs(Us, "propTypes", {
      min: bs.default.number,
      max: bs.default.number,
      step: bs.default.number,
      value: bs.default.number,
      orientation: bs.default.string,
      tooltip: bs.default.bool,
      reverse: bs.default.bool,
      labels: bs.default.object,
      handleLabel: bs.default.string,
      format: bs.default.func,
      onChangeStart: bs.default.func,
      onChange: bs.default.func,
      onChangeComplete: bs.default.func
    }), Gs(Us, "defaultProps", {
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
    var Qs = Us;
    Ms.default = Qs
  },
  6716: (ss, Ms, qs) => {
    var Ps;
    Ms.d = void 0;
    var as = ((Ps = qs(6718)) && Ps.__esModule ? Ps : {
      default: Ps
    }).default;
    Ms.d = as
  },
  6734: (ss, Ms) => {
    Object.defineProperty(Ms, "__esModule", {
      value: !0
    }), Ms.capitalize = function(ss) {
      return ss.charAt(0).toUpperCase() + ss.substr(1)
    }, Ms.clamp = function(ss, Ms, qs) {
      return Math.min(Math.max(ss, Ms), qs)
    }
  },
  6681: (ss, Ms, qs) => {
    var Ps = qs(6683);

    function as() {}

    function Ys() {}
    Ys.resetWarningCache = as, ss.exports = function() {
      function ss(ss, Ms, qs, as, Ys, bs) {
        if (bs !== Ps) {
          var gs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gs.name = "Invariant Violation", gs
        }
      }

      function Ms() {
        return ss
      }
      ss.isRequired = ss;
      var qs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Ms,
        element: ss,
        elementType: ss,
        instanceOf: Ms,
        node: ss,
        objectOf: Ms,
        oneOf: Ms,
        oneOfType: Ms,
        shape: Ms,
        exact: Ms,
        checkPropTypes: Ys,
        resetWarningCache: as
      };
      return qs.PropTypes = qs, qs
    }
  },
  6673: (ss, Ms, qs) => {
    ss.exports = qs(6681)()
  },
  6683: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6727: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Es
    });
    var Ps = function() {
        if ("undefined" !== typeof Map) return Map;

        function ss(ss, Ms) {
          var qs = -1;
          return ss.some((function(ss, Ps) {
            return ss[0] === Ms && (qs = Ps, !0)
          })), qs
        }
        return function() {
          function Ms() {
            this.__entries__ = []
          }
          return Object.defineProperty(Ms.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Ms.prototype.get = function(Ms) {
            var qs = ss(this.__entries__, Ms),
              Ps = this.__entries__[qs];
            return Ps && Ps[1]
          }, Ms.prototype.set = function(Ms, qs) {
            var Ps = ss(this.__entries__, Ms);
            ~Ps ? this.__entries__[Ps][1] = qs : this.__entries__.push([Ms, qs])
          }, Ms.prototype.delete = function(Ms) {
            var qs = this.__entries__,
              Ps = ss(qs, Ms);
            ~Ps && qs.splice(Ps, 1)
          }, Ms.prototype.has = function(Ms) {
            return !!~ss(this.__entries__, Ms)
          }, Ms.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Ms.prototype.forEach = function(ss, Ms) {
            void 0 === Ms && (Ms = null);
            for (var qs = 0, Ps = this.__entries__; qs < Ps.length; qs++) {
              var as = Ps[qs];
              ss.call(Ms, as[1], as[0])
            }
          }, Ms
        }()
      }(),
      as = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Ys = "undefined" !== typeof qs.g && qs.g.Math === Math ? qs.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      bs = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Ys) : function(ss) {
        return setTimeout((function() {
          return ss(Date.now())
        }), 1e3 / 60)
      };
    var gs = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      vs = "undefined" !== typeof MutationObserver,
      Fs = function() {
        function ss() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ss, Ms) {
            var qs = !1,
              Ps = !1,
              as = 0;

            function Ys() {
              qs && (qs = !1, ss()), Ps && vs()
            }

            function gs() {
              bs(Ys)
            }

            function vs() {
              var ss = Date.now();
              if (qs) {
                if (ss - as < 2) return;
                Ps = !0
              } else qs = !0, Ps = !1, setTimeout(gs, Ms);
              as = ss
            }
            return vs
          }(this.refresh.bind(this), 20)
        }
        return ss.prototype.addObserver = function(ss) {
          ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
        }, ss.prototype.removeObserver = function(ss) {
          var Ms = this.observers_,
            qs = Ms.indexOf(ss);
          ~qs && Ms.splice(qs, 1), !Ms.length && this.connected_ && this.disconnect_()
        }, ss.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ss.prototype.updateObservers_ = function() {
          var ss = this.observers_.filter((function(ss) {
            return ss.gatherActive(), ss.hasActive()
          }));
          return ss.forEach((function(ss) {
            return ss.broadcastActive()
          })), ss.length > 0
        }, ss.prototype.connect_ = function() {
          as && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), vs ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ss.prototype.disconnect_ = function() {
          as && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ss.prototype.onTransitionEnd_ = function(ss) {
          var Ms = ss.propertyName,
            qs = void 0 === Ms ? "" : Ms;
          gs.some((function(ss) {
            return !!~qs.indexOf(ss)
          })) && this.refresh()
        }, ss.getInstance = function() {
          return this.instance_ || (this.instance_ = new ss), this.instance_
        }, ss.instance_ = null, ss
      }(),
      zs = function(ss, Ms) {
        for (var qs = 0, Ps = Object.keys(Ms); qs < Ps.length; qs++) {
          var as = Ps[qs];
          Object.defineProperty(ss, as, {
            value: Ms[as],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ss
      },
      Xs = function(ss) {
        return ss && ss.ownerDocument && ss.ownerDocument.defaultView || Ys
      },
      ds = ts(0, 0, 0, 0);

    function os(ss) {
      return parseFloat(ss) || 0
    }

    function Bs(ss) {
      for (var Ms = [], qs = 1; qs < arguments.length; qs++) Ms[qs - 1] = arguments[qs];
      return Ms.reduce((function(Ms, qs) {
        return Ms + os(ss["border-" + qs + "-width"])
      }), 0)
    }

    function Os(ss) {
      var Ms = ss.clientWidth,
        qs = ss.clientHeight;
      if (!Ms && !qs) return ds;
      var Ps = Xs(ss).getComputedStyle(ss),
        as = function(ss) {
          for (var Ms = {}, qs = 0, Ps = ["top", "right", "bottom", "left"]; qs < Ps.length; qs++) {
            var as = Ps[qs],
              Ys = ss["padding-" + as];
            Ms[as] = os(Ys)
          }
          return Ms
        }(Ps),
        Ys = as.left + as.right,
        bs = as.top + as.bottom,
        gs = os(Ps.width),
        vs = os(Ps.height);
      if ("border-box" === Ps.boxSizing && (Math.round(gs + Ys) !== Ms && (gs -= Bs(Ps, "left", "right") + Ys), Math.round(vs + bs) !== qs && (vs -= Bs(Ps, "top", "bottom") + bs)), ! function(ss) {
          return ss === Xs(ss).document.documentElement
        }(ss)) {
        var Fs = Math.round(gs + Ys) - Ms,
          zs = Math.round(vs + bs) - qs;
        1 !== Math.abs(Fs) && (gs -= Fs), 1 !== Math.abs(zs) && (vs -= zs)
      }
      return ts(as.left, as.top, gs, vs)
    }
    var is = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
      return ss instanceof Xs(ss).SVGGraphicsElement
    } : function(ss) {
      return ss instanceof Xs(ss).SVGElement && "function" === typeof ss.getBBox
    };

    function Ds(ss) {
      return as ? is(ss) ? function(ss) {
        var Ms = ss.getBBox();
        return ts(0, 0, Ms.width, Ms.height)
      }(ss) : Os(ss) : ds
    }

    function ts(ss, Ms, qs, Ps) {
      return {
        x: ss,
        y: Ms,
        width: qs,
        height: Ps
      }
    }
    var Gs = function() {
        function ss(ss) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ts(0, 0, 0, 0), this.target = ss
        }
        return ss.prototype.isActive = function() {
          var ss = Ds(this.target);
          return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
        }, ss.prototype.broadcastRect = function() {
          var ss = this.contentRect_;
          return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
        }, ss
      }(),
      Zs = function(ss, Ms) {
        var qs = function(ss) {
          var Ms = ss.x,
            qs = ss.y,
            Ps = ss.width,
            as = ss.height,
            Ys = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            bs = Object.create(Ys.prototype);
          return zs(bs, {
            x: Ms,
            y: qs,
            width: Ps,
            height: as,
            top: qs,
            right: Ms + Ps,
            bottom: as + qs,
            left: Ms
          }), bs
        }(Ms);
        zs(this, {
          target: ss,
          contentRect: qs
        })
      },
      Us = function() {
        function ss(ss, Ms, qs) {
          if (this.activeObservations_ = [], this.observations_ = new Ps, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ss, this.controller_ = Ms, this.callbackCtx_ = qs
        }
        return ss.prototype.observe = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Xs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Ms = this.observations_;
            Ms.has(ss) || (Ms.set(ss, new Gs(ss)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ss.prototype.unobserve = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Xs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Ms = this.observations_;
            Ms.has(ss) && (Ms.delete(ss), Ms.size || this.controller_.removeObserver(this))
          }
        }, ss.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ss.prototype.gatherActive = function() {
          var ss = this;
          this.clearActive(), this.observations_.forEach((function(Ms) {
            Ms.isActive() && ss.activeObservations_.push(Ms)
          }))
        }, ss.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ss = this.callbackCtx_,
              Ms = this.activeObservations_.map((function(ss) {
                return new Zs(ss.target, ss.broadcastRect())
              }));
            this.callback_.call(ss, Ms, ss), this.clearActive()
          }
        }, ss.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ss.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ss
      }(),
      Qs = "undefined" !== typeof WeakMap ? new WeakMap : new Ps,
      Ws = function ss(Ms) {
        if (!(this instanceof ss)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var qs = Fs.getInstance(),
          Ps = new Us(Ms, qs, this);
        Qs.set(this, Ps)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ss) {
      Ws.prototype[ss] = function() {
        var Ms;
        return (Ms = Qs.get(this))[ss].apply(Ms, arguments)
      }
    }));
    const Es = "undefined" !== typeof Ys.ResizeObserver ? Ys.ResizeObserver : Ws
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);