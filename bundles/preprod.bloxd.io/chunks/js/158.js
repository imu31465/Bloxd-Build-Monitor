export const id = 158;
export const ids = [158];
export const modules = {
  11251: (kk, ek, Ck) => {
    function Xk(kk) {
      return Xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Xk(kk)
    }
    Object.defineProperty(ek, "__esModule", {
      value: !0
    }), ek.default = void 0;
    var Sk = dk(Ck(1363)),
      Tk = function(kk, ek) {
        if (!ek && kk && kk.__esModule) return kk;
        if (null === kk || "object" !== Xk(kk) && "function" !== typeof kk) return {
          default: kk
        };
        var Ck = Yk(ek);
        if (Ck && Ck.has(kk)) return Ck.get(kk);
        var Sk = {},
          Tk = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var wk in kk)
          if ("default" !== wk && Object.prototype.hasOwnProperty.call(kk, wk)) {
            var ik = Tk ? Object.getOwnPropertyDescriptor(kk, wk) : null;
            ik && (ik.get || ik.set) ? Object.defineProperty(Sk, wk, ik) : Sk[wk] = kk[wk]
          } Sk.default = kk, Ck && Ck.set(kk, Sk);
        return Sk
      }(Ck(62)),
      wk = dk(Ck(8807)),
      ik = dk(Ck(11255)),
      Gk = Ck(11257),
      Vk = Ck(1402);

    function Yk(kk) {
      if ("function" !== typeof WeakMap) return null;
      var ek = new WeakMap,
        Ck = new WeakMap;
      return (Yk = function(kk) {
        return kk ? Ck : ek
      })(kk)
    }

    function dk(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function uk(kk, ek) {
      var Ck = "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!Ck) {
        if (Array.isArray(kk) || (Ck = function(kk, ek) {
            if (!kk) return;
            if ("string" === typeof kk) return Kk(kk, ek);
            var Ck = Object.prototype.toString.call(kk).slice(8, -1);
            "Object" === Ck && kk.constructor && (Ck = kk.constructor.name);
            if ("Map" === Ck || "Set" === Ck) return Array.from(kk);
            if ("Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck)) return Kk(kk, ek)
          }(kk)) || ek && kk && "number" === typeof kk.length) {
          Ck && (kk = Ck);
          var Xk = 0,
            Sk = function() {};
          return {
            s: Sk,
            n: function() {
              return Xk >= kk.length ? {
                done: !0
              } : {
                done: !1,
                value: kk[Xk++]
              }
            },
            e: function(kk) {
              throw kk
            },
            f: Sk
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Tk, wk = !0,
        ik = !1;
      return {
        s: function() {
          Ck = Ck.call(kk)
        },
        n: function() {
          var kk = Ck.next();
          return wk = kk.done, kk
        },
        e: function(kk) {
          ik = !0, Tk = kk
        },
        f: function() {
          try {
            wk || null == Ck.return || Ck.return()
          } finally {
            if (ik) throw Tk
          }
        }
      }
    }

    function Kk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function Qk(kk, ek) {
      for (var Ck = 0; Ck < ek.length; Ck++) {
        var Xk = ek[Ck];
        Xk.enumerable = Xk.enumerable || !1, Xk.configurable = !0, "value" in Xk && (Xk.writable = !0), Object.defineProperty(kk, Xk.key, Xk)
      }
    }

    function Jk(kk, ek) {
      return Jk = Object.setPrototypeOf || function(kk, ek) {
        return kk.__proto__ = ek, kk
      }, Jk(kk, ek)
    }

    function Pk(kk) {
      var ek = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (kk) {
          return !1
        }
      }();
      return function() {
        var Ck, Sk = ck(kk);
        if (ek) {
          var Tk = ck(this).constructor;
          Ck = Reflect.construct(Sk, arguments, Tk)
        } else Ck = Sk.apply(this, arguments);
        return function(kk, ek) {
          if (ek && ("object" === Xk(ek) || "function" === typeof ek)) return ek;
          if (void 0 !== ek) throw new TypeError("Derived constructors may only return object or undefined");
          return xk(kk)
        }(this, Ck)
      }
    }

    function xk(kk) {
      if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return kk
    }

    function ck(kk) {
      return ck = Object.setPrototypeOf ? Object.getPrototypeOf : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, ck(kk)
    }

    function Ak(kk, ek, Ck) {
      return ek in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }
    var yk = {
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
      Uk = function(kk) {
        ! function(kk, ek) {
          if ("function" !== typeof ek && null !== ek) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(kk, "prototype", {
            value: Object.create(ek && ek.prototype, {
              constructor: {
                value: kk,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ek && Jk(kk, ek)
        }(wk, kk);
        var ek, Ck, Xk, Tk = Pk(wk);

        function wk(kk, ek) {
          var Ck;
          return function(kk, ek) {
            if (!(kk instanceof ek)) throw new TypeError("Cannot call a class as a function")
          }(this, wk), Ak(xk(Ck = Tk.call(this, kk, ek)), "handleFormat", (function(kk) {
            var ek = Ck.props.format;
            return ek ? ek(kk) : kk
          })), Ak(xk(Ck), "handleUpdate", (function() {
            if (Ck.slider) {
              var kk = Ck.props.orientation,
                ek = (0, Gk.capitalize)(yk.orientation[kk].dimension),
                Xk = Ck.slider["offset".concat(ek)],
                Sk = Ck.handle["offset".concat(ek)];
              Ck.setState({
                limit: Xk - Sk,
                grab: Sk / 2
              })
            }
          })), Ak(xk(Ck), "handleStart", (function(kk) {
            var ek = Ck.props.onChangeStart;
            document.addEventListener("mousemove", Ck.handleDrag), document.addEventListener("mouseup", Ck.handleEnd), Ck.setState({
              active: !0
            }, (function() {
              ek && ek(kk)
            }))
          })), Ak(xk(Ck), "handleDrag", (function(kk) {
            kk.stopPropagation();
            var ek = Ck.props.onChange,
              Xk = kk.target,
              Sk = Xk.className,
              Tk = Xk.classList,
              wk = Xk.dataset;
            if (ek && "rangeslider__labels" !== Sk) {
              var ik = Ck.position(kk);
              Tk && Tk.contains("rangeslider__label-item") && wk.value && (ik = parseFloat(wk.value)), ek && ek(ik, kk)
            }
          })), Ak(xk(Ck), "handleEnd", (function(kk) {
            var ek = Ck.props.onChangeComplete;
            Ck.setState({
              active: !1
            }, (function() {
              ek && ek(kk)
            })), document.removeEventListener("mousemove", Ck.handleDrag), document.removeEventListener("mouseup", Ck.handleEnd)
          })), Ak(xk(Ck), "handleKeyDown", (function(kk) {
            kk.preventDefault();
            var ek, Xk = kk.keyCode,
              Sk = Ck.props,
              Tk = Sk.value,
              wk = Sk.min,
              ik = Sk.max,
              Gk = Sk.step,
              Vk = Sk.onChange;
            switch (Xk) {
              case 38:
              case 39:
                ek = Tk + Gk > ik ? ik : Tk + Gk, Vk && Vk(ek, kk);
                break;
              case 37:
              case 40:
                ek = Tk - Gk < wk ? wk : Tk - Gk, Vk && Vk(ek, kk)
            }
          })), Ak(xk(Ck), "getPositionFromValue", (function(kk) {
            var ek = Ck.state.limit,
              Xk = Ck.props,
              Sk = Xk.min,
              Tk = (kk - Sk) / (Xk.max - Sk);
            return Math.round(Tk * ek)
          })), Ak(xk(Ck), "getValueFromPosition", (function(kk) {
            var ek = Ck.state.limit,
              Xk = Ck.props,
              Sk = Xk.orientation,
              Tk = Xk.min,
              wk = Xk.max,
              ik = Xk.step,
              Vk = (0, Gk.clamp)(kk, 0, ek) / (ek || 1),
              Yk = ik * Math.round(Vk * (wk - Tk) / ik),
              dk = "horizontal" === Sk ? Yk + Tk : wk - Yk;
            return (0, Gk.clamp)(dk, Tk, wk)
          })), Ak(xk(Ck), "position", (function(kk) {
            var ek = Ck.state.grab,
              Xk = Ck.props,
              Sk = Xk.orientation,
              Tk = Xk.reverse,
              wk = Ck.slider,
              ik = yk.orientation[Sk].coordinate,
              Vk = Tk ? yk.orientation[Sk].reverseDirection : yk.orientation[Sk].direction,
              Yk = "client".concat((0, Gk.capitalize)(ik)),
              dk = kk.touches ? kk.touches[0][Yk] : kk[Yk],
              uk = wk.getBoundingClientRect()[Vk],
              Kk = Tk ? uk - dk - ek : dk - uk - ek;
            return Ck.getValueFromPosition(Kk)
          })), Ak(xk(Ck), "coordinates", (function(kk) {
            var ek = Ck.state,
              Xk = ek.limit,
              Sk = ek.grab,
              Tk = Ck.props.orientation,
              wk = Ck.getValueFromPosition(kk),
              ik = Ck.getPositionFromValue(wk),
              Gk = "horizontal" === Tk ? ik + Sk : ik;
            return {
              fill: "horizontal" === Tk ? Gk : Xk - Gk,
              handle: Gk,
              label: Gk
            }
          })), Ak(xk(Ck), "renderLabels", (function(kk) {
            return (0, Vk.jsx)("ul", {
              ref: function(kk) {
                Ck.labels = kk
              },
              className: (0, Sk.default)("rangeslider__labels"),
              children: kk
            })
          })), Ck.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Ck
        }
        return ek = wk, (Ck = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new ik.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var kk = this,
              ek = this.props,
              Ck = ek.value,
              Xk = ek.orientation,
              Tk = ek.className,
              wk = ek.tooltip,
              ik = ek.reverse,
              Gk = ek.labels,
              Yk = ek.min,
              dk = ek.max,
              Kk = ek.handleLabel,
              Qk = this.state.active,
              Jk = yk.orientation[Xk].dimension,
              Pk = ik ? yk.orientation[Xk].reverseDirection : yk.orientation[Xk].direction,
              xk = this.getPositionFromValue(Ck),
              ck = this.coordinates(xk),
              Uk = Ak({}, Jk, "".concat(ck.fill, "px")),
              Rk = Ak({}, Pk, "".concat(ck.handle, "px")),
              lk = wk && Qk,
              pk = [],
              nk = Object.keys(Gk);
            if (nk.length > 0) {
              var fk, Zk = uk(nk = nk.sort((function(kk, ek) {
                return ik ? kk - ek : ek - kk
              })));
              try {
                for (Zk.s(); !(fk = Zk.n()).done;) {
                  var ak = fk.value,
                    qk = this.getPositionFromValue(ak),
                    bk = this.coordinates(qk),
                    rk = Ak({}, Pk, "".concat(bk.label, "px"));
                  pk.push((0, Vk.jsx)("li", {
                    className: (0, Sk.default)("rangeslider__label-item"),
                    "data-value": ak,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: rk,
                    children: this.props.labels[ak]
                  }, ak))
                }
              } catch (Mk) {
                Zk.e(Mk)
              } finally {
                Zk.f()
              }
            }
            return (0, Vk.jsxs)("div", {
              ref: function(ek) {
                kk.slider = ek
              },
              className: (0, Sk.default)("rangeslider", "rangeslider-".concat(Xk), {
                "rangeslider-reverse": ik
              }, Tk),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Yk,
              "aria-valuemax": dk,
              "aria-valuenow": Ck,
              "aria-orientation": Xk,
              children: [(0, Vk.jsx)("div", {
                className: "rangeslider__fill",
                style: Uk
              }), (0, Vk.jsxs)("div", {
                ref: function(ek) {
                  kk.handle = ek
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Rk,
                tabIndex: 0,
                children: [lk && (0, Vk.jsx)("div", {
                  ref: function(ek) {
                    kk.tooltip = ek
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Vk.jsx)("span", {
                    children: this.handleFormat(Ck)
                  })
                }), (0, Vk.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Kk
                })]
              }), Gk && this.renderLabels(pk)]
            })
          }
        }]) && Qk(ek.prototype, Ck), Xk && Qk(ek, Xk), Object.defineProperty(ek, "prototype", {
          writable: !1
        }), wk
      }(Tk.Component);
    Ak(Uk, "propTypes", {
      min: wk.default.number,
      max: wk.default.number,
      step: wk.default.number,
      value: wk.default.number,
      orientation: wk.default.string,
      tooltip: wk.default.bool,
      reverse: wk.default.bool,
      labels: wk.default.object,
      handleLabel: wk.default.string,
      format: wk.default.func,
      onChangeStart: wk.default.func,
      onChange: wk.default.func,
      onChangeComplete: wk.default.func
    }), Ak(Uk, "defaultProps", {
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
    var Rk = Uk;
    ek.default = Rk
  },
  11247: (kk, ek, Ck) => {
    var Xk;
    ek.d = void 0;
    var Sk = ((Xk = Ck(11251)) && Xk.__esModule ? Xk : {
      default: Xk
    }).default;
    ek.d = Sk
  },
  11257: (kk, ek) => {
    Object.defineProperty(ek, "__esModule", {
      value: !0
    }), ek.capitalize = function(kk) {
      return kk.charAt(0).toUpperCase() + kk.substr(1)
    }, ek.clamp = function(kk, ek, Ck) {
      return Math.min(Math.max(kk, ek), Ck)
    }
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  11255: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => pk
    });
    var Xk = function() {
        if ("undefined" !== typeof Map) return Map;

        function kk(kk, ek) {
          var Ck = -1;
          return kk.some((function(kk, Xk) {
            return kk[0] === ek && (Ck = Xk, !0)
          })), Ck
        }
        return function() {
          function ek() {
            this.__entries__ = []
          }
          return Object.defineProperty(ek.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ek.prototype.get = function(ek) {
            var Ck = kk(this.__entries__, ek),
              Xk = this.__entries__[Ck];
            return Xk && Xk[1]
          }, ek.prototype.set = function(ek, Ck) {
            var Xk = kk(this.__entries__, ek);
            ~Xk ? this.__entries__[Xk][1] = Ck : this.__entries__.push([ek, Ck])
          }, ek.prototype.delete = function(ek) {
            var Ck = this.__entries__,
              Xk = kk(Ck, ek);
            ~Xk && Ck.splice(Xk, 1)
          }, ek.prototype.has = function(ek) {
            return !!~kk(this.__entries__, ek)
          }, ek.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ek.prototype.forEach = function(kk, ek) {
            void 0 === ek && (ek = null);
            for (var Ck = 0, Xk = this.__entries__; Ck < Xk.length; Ck++) {
              var Sk = Xk[Ck];
              kk.call(ek, Sk[1], Sk[0])
            }
          }, ek
        }()
      }(),
      Sk = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Tk = "undefined" !== typeof Ck.g && Ck.g.Math === Math ? Ck.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      wk = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Tk) : function(kk) {
        return setTimeout((function() {
          return kk(Date.now())
        }), 1e3 / 60)
      };
    var ik = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Gk = "undefined" !== typeof MutationObserver,
      Vk = function() {
        function kk() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(kk, ek) {
            var Ck = !1,
              Xk = !1,
              Sk = 0;

            function Tk() {
              Ck && (Ck = !1, kk()), Xk && Gk()
            }

            function ik() {
              wk(Tk)
            }

            function Gk() {
              var kk = Date.now();
              if (Ck) {
                if (kk - Sk < 2) return;
                Xk = !0
              } else Ck = !0, Xk = !1, setTimeout(ik, ek);
              Sk = kk
            }
            return Gk
          }(this.refresh.bind(this), 20)
        }
        return kk.prototype.addObserver = function(kk) {
          ~this.observers_.indexOf(kk) || this.observers_.push(kk), this.connected_ || this.connect_()
        }, kk.prototype.removeObserver = function(kk) {
          var ek = this.observers_,
            Ck = ek.indexOf(kk);
          ~Ck && ek.splice(Ck, 1), !ek.length && this.connected_ && this.disconnect_()
        }, kk.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, kk.prototype.updateObservers_ = function() {
          var kk = this.observers_.filter((function(kk) {
            return kk.gatherActive(), kk.hasActive()
          }));
          return kk.forEach((function(kk) {
            return kk.broadcastActive()
          })), kk.length > 0
        }, kk.prototype.connect_ = function() {
          Sk && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Gk ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, kk.prototype.disconnect_ = function() {
          Sk && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, kk.prototype.onTransitionEnd_ = function(kk) {
          var ek = kk.propertyName,
            Ck = void 0 === ek ? "" : ek;
          ik.some((function(kk) {
            return !!~Ck.indexOf(kk)
          })) && this.refresh()
        }, kk.getInstance = function() {
          return this.instance_ || (this.instance_ = new kk), this.instance_
        }, kk.instance_ = null, kk
      }(),
      Yk = function(kk, ek) {
        for (var Ck = 0, Xk = Object.keys(ek); Ck < Xk.length; Ck++) {
          var Sk = Xk[Ck];
          Object.defineProperty(kk, Sk, {
            value: ek[Sk],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return kk
      },
      dk = function(kk) {
        return kk && kk.ownerDocument && kk.ownerDocument.defaultView || Tk
      },
      uk = ck(0, 0, 0, 0);

    function Kk(kk) {
      return parseFloat(kk) || 0
    }

    function Qk(kk) {
      for (var ek = [], Ck = 1; Ck < arguments.length; Ck++) ek[Ck - 1] = arguments[Ck];
      return ek.reduce((function(ek, Ck) {
        return ek + Kk(kk["border-" + Ck + "-width"])
      }), 0)
    }

    function Jk(kk) {
      var ek = kk.clientWidth,
        Ck = kk.clientHeight;
      if (!ek && !Ck) return uk;
      var Xk = dk(kk).getComputedStyle(kk),
        Sk = function(kk) {
          for (var ek = {}, Ck = 0, Xk = ["top", "right", "bottom", "left"]; Ck < Xk.length; Ck++) {
            var Sk = Xk[Ck],
              Tk = kk["padding-" + Sk];
            ek[Sk] = Kk(Tk)
          }
          return ek
        }(Xk),
        Tk = Sk.left + Sk.right,
        wk = Sk.top + Sk.bottom,
        ik = Kk(Xk.width),
        Gk = Kk(Xk.height);
      if ("border-box" === Xk.boxSizing && (Math.round(ik + Tk) !== ek && (ik -= Qk(Xk, "left", "right") + Tk), Math.round(Gk + wk) !== Ck && (Gk -= Qk(Xk, "top", "bottom") + wk)), ! function(kk) {
          return kk === dk(kk).document.documentElement
        }(kk)) {
        var Vk = Math.round(ik + Tk) - ek,
          Yk = Math.round(Gk + wk) - Ck;
        1 !== Math.abs(Vk) && (ik -= Vk), 1 !== Math.abs(Yk) && (Gk -= Yk)
      }
      return ck(Sk.left, Sk.top, ik, Gk)
    }
    var Pk = "undefined" !== typeof SVGGraphicsElement ? function(kk) {
      return kk instanceof dk(kk).SVGGraphicsElement
    } : function(kk) {
      return kk instanceof dk(kk).SVGElement && "function" === typeof kk.getBBox
    };

    function xk(kk) {
      return Sk ? Pk(kk) ? function(kk) {
        var ek = kk.getBBox();
        return ck(0, 0, ek.width, ek.height)
      }(kk) : Jk(kk) : uk
    }

    function ck(kk, ek, Ck, Xk) {
      return {
        x: kk,
        y: ek,
        width: Ck,
        height: Xk
      }
    }
    var Ak = function() {
        function kk(kk) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ck(0, 0, 0, 0), this.target = kk
        }
        return kk.prototype.isActive = function() {
          var kk = xk(this.target);
          return this.contentRect_ = kk, kk.width !== this.broadcastWidth || kk.height !== this.broadcastHeight
        }, kk.prototype.broadcastRect = function() {
          var kk = this.contentRect_;
          return this.broadcastWidth = kk.width, this.broadcastHeight = kk.height, kk
        }, kk
      }(),
      yk = function(kk, ek) {
        var Ck = function(kk) {
          var ek = kk.x,
            Ck = kk.y,
            Xk = kk.width,
            Sk = kk.height,
            Tk = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            wk = Object.create(Tk.prototype);
          return Yk(wk, {
            x: ek,
            y: Ck,
            width: Xk,
            height: Sk,
            top: Ck,
            right: ek + Xk,
            bottom: Sk + Ck,
            left: ek
          }), wk
        }(ek);
        Yk(this, {
          target: kk,
          contentRect: Ck
        })
      },
      Uk = function() {
        function kk(kk, ek, Ck) {
          if (this.activeObservations_ = [], this.observations_ = new Xk, "function" !== typeof kk) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = kk, this.controller_ = ek, this.callbackCtx_ = Ck
        }
        return kk.prototype.observe = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof dk(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ek = this.observations_;
            ek.has(kk) || (ek.set(kk, new Ak(kk)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, kk.prototype.unobserve = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof dk(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ek = this.observations_;
            ek.has(kk) && (ek.delete(kk), ek.size || this.controller_.removeObserver(this))
          }
        }, kk.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, kk.prototype.gatherActive = function() {
          var kk = this;
          this.clearActive(), this.observations_.forEach((function(ek) {
            ek.isActive() && kk.activeObservations_.push(ek)
          }))
        }, kk.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var kk = this.callbackCtx_,
              ek = this.activeObservations_.map((function(kk) {
                return new yk(kk.target, kk.broadcastRect())
              }));
            this.callback_.call(kk, ek, kk), this.clearActive()
          }
        }, kk.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, kk.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, kk
      }(),
      Rk = "undefined" !== typeof WeakMap ? new WeakMap : new Xk,
      lk = function kk(ek) {
        if (!(this instanceof kk)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Ck = Vk.getInstance(),
          Xk = new Uk(ek, Ck, this);
        Rk.set(this, Xk)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(kk) {
      lk.prototype[kk] = function() {
        var ek;
        return (ek = Rk.get(this))[kk].apply(ek, arguments)
      }
    }));
    const pk = "undefined" !== typeof Tk.ResizeObserver ? Tk.ResizeObserver : lk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);