export const id = 127;
export const ids = [127];
export const modules = {
  6167: (ee, Me, Pe) => {
    function Be(ee) {
      return Be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Be(ee)
    }
    Object.defineProperty(Me, "__esModule", {
      value: !0
    }), Me.default = void 0;
    var fe = Ke(Pe(1251)),
      Ee = function(ee, Me) {
        if (!Me && ee && ee.__esModule) return ee;
        if (null === ee || "object" !== Be(ee) && "function" !== typeof ee) return {
          default: ee
        };
        var Pe = Ue(Me);
        if (Pe && Pe.has(ee)) return Pe.get(ee);
        var fe = {},
          Ee = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Ne in ee)
          if ("default" !== Ne && Object.prototype.hasOwnProperty.call(ee, Ne)) {
            var Qe = Ee ? Object.getOwnPropertyDescriptor(ee, Ne) : null;
            Qe && (Qe.get || Qe.set) ? Object.defineProperty(fe, Ne, Qe) : fe[Ne] = ee[Ne]
          } fe.default = ee, Pe && Pe.set(ee, fe);
        return fe
      }(Pe(59)),
      Ne = Ke(Pe(6131)),
      Qe = Ke(Pe(6176)),
      Fe = Pe(6182),
      ge = Pe(1456);

    function Ue(ee) {
      if ("function" !== typeof WeakMap) return null;
      var Me = new WeakMap,
        Pe = new WeakMap;
      return (Ue = function(ee) {
        return ee ? Pe : Me
      })(ee)
    }

    function Ke(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function ke(ee, Me) {
      var Pe = "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!Pe) {
        if (Array.isArray(ee) || (Pe = function(ee, Me) {
            if (!ee) return;
            if ("string" === typeof ee) return ie(ee, Me);
            var Pe = Object.prototype.toString.call(ee).slice(8, -1);
            "Object" === Pe && ee.constructor && (Pe = ee.constructor.name);
            if ("Map" === Pe || "Set" === Pe) return Array.from(ee);
            if ("Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe)) return ie(ee, Me)
          }(ee)) || Me && ee && "number" === typeof ee.length) {
          Pe && (ee = Pe);
          var Be = 0,
            fe = function() {};
          return {
            s: fe,
            n: function() {
              return Be >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[Be++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: fe
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ee, Ne = !0,
        Qe = !1;
      return {
        s: function() {
          Pe = Pe.call(ee)
        },
        n: function() {
          var ee = Pe.next();
          return Ne = ee.done, ee
        },
        e: function(ee) {
          Qe = !0, Ee = ee
        },
        f: function() {
          try {
            Ne || null == Pe.return || Pe.return()
          } finally {
            if (Qe) throw Ee
          }
        }
      }
    }

    function ie(ee, Me) {
      (null == Me || Me > ee.length) && (Me = ee.length);
      for (var Pe = 0, Be = new Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
      return Be
    }

    function de(ee, Me) {
      for (var Pe = 0; Pe < Me.length; Pe++) {
        var Be = Me[Pe];
        Be.enumerable = Be.enumerable || !1, Be.configurable = !0, "value" in Be && (Be.writable = !0), Object.defineProperty(ee, Be.key, Be)
      }
    }

    function me(ee, Me) {
      return me = Object.setPrototypeOf || function(ee, Me) {
        return ee.__proto__ = Me, ee
      }, me(ee, Me)
    }

    function Oe(ee) {
      var Me = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ee) {
          return !1
        }
      }();
      return function() {
        var Pe, fe = ue(ee);
        if (Me) {
          var Ee = ue(this).constructor;
          Pe = Reflect.construct(fe, arguments, Ee)
        } else Pe = fe.apply(this, arguments);
        return function(ee, Me) {
          if (Me && ("object" === Be(Me) || "function" === typeof Me)) return Me;
          if (void 0 !== Me) throw new TypeError("Derived constructors may only return object or undefined");
          return Re(ee)
        }(this, Pe)
      }
    }

    function Re(ee) {
      if (void 0 === ee) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ee
    }

    function ue(ee) {
      return ue = Object.setPrototypeOf ? Object.getPrototypeOf : function(ee) {
        return ee.__proto__ || Object.getPrototypeOf(ee)
      }, ue(ee)
    }

    function Ze(ee, Me, Pe) {
      return Me in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }
    var Se = {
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
      re = function(ee) {
        ! function(ee, Me) {
          if ("function" !== typeof Me && null !== Me) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ee, "prototype", {
            value: Object.create(Me && Me.prototype, {
              constructor: {
                value: ee,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Me && me(ee, Me)
        }(Ne, ee);
        var Me, Pe, Be, Ee = Oe(Ne);

        function Ne(ee, Me) {
          var Pe;
          return function(ee, Me) {
            if (!(ee instanceof Me)) throw new TypeError("Cannot call a class as a function")
          }(this, Ne), Ze(Re(Pe = Ee.call(this, ee, Me)), "handleFormat", (function(ee) {
            var Me = Pe.props.format;
            return Me ? Me(ee) : ee
          })), Ze(Re(Pe), "handleUpdate", (function() {
            if (Pe.slider) {
              var ee = Pe.props.orientation,
                Me = (0, Fe.capitalize)(Se.orientation[ee].dimension),
                Be = Pe.slider["offset".concat(Me)],
                fe = Pe.handle["offset".concat(Me)];
              Pe.setState({
                limit: Be - fe,
                grab: fe / 2
              })
            }
          })), Ze(Re(Pe), "handleStart", (function(ee) {
            var Me = Pe.props.onChangeStart;
            document.addEventListener("mousemove", Pe.handleDrag), document.addEventListener("mouseup", Pe.handleEnd), Pe.setState({
              active: !0
            }, (function() {
              Me && Me(ee)
            }))
          })), Ze(Re(Pe), "handleDrag", (function(ee) {
            ee.stopPropagation();
            var Me = Pe.props.onChange,
              Be = ee.target,
              fe = Be.className,
              Ee = Be.classList,
              Ne = Be.dataset;
            if (Me && "rangeslider__labels" !== fe) {
              var Qe = Pe.position(ee);
              Ee && Ee.contains("rangeslider__label-item") && Ne.value && (Qe = parseFloat(Ne.value)), Me && Me(Qe, ee)
            }
          })), Ze(Re(Pe), "handleEnd", (function(ee) {
            var Me = Pe.props.onChangeComplete;
            Pe.setState({
              active: !1
            }, (function() {
              Me && Me(ee)
            })), document.removeEventListener("mousemove", Pe.handleDrag), document.removeEventListener("mouseup", Pe.handleEnd)
          })), Ze(Re(Pe), "handleKeyDown", (function(ee) {
            ee.preventDefault();
            var Me, Be = ee.keyCode,
              fe = Pe.props,
              Ee = fe.value,
              Ne = fe.min,
              Qe = fe.max,
              Fe = fe.step,
              ge = fe.onChange;
            switch (Be) {
              case 38:
              case 39:
                Me = Ee + Fe > Qe ? Qe : Ee + Fe, ge && ge(Me, ee);
                break;
              case 37:
              case 40:
                Me = Ee - Fe < Ne ? Ne : Ee - Fe, ge && ge(Me, ee)
            }
          })), Ze(Re(Pe), "getPositionFromValue", (function(ee) {
            var Me = Pe.state.limit,
              Be = Pe.props,
              fe = Be.min,
              Ee = (ee - fe) / (Be.max - fe);
            return Math.round(Ee * Me)
          })), Ze(Re(Pe), "getValueFromPosition", (function(ee) {
            var Me = Pe.state.limit,
              Be = Pe.props,
              fe = Be.orientation,
              Ee = Be.min,
              Ne = Be.max,
              Qe = Be.step,
              ge = (0, Fe.clamp)(ee, 0, Me) / (Me || 1),
              Ue = Qe * Math.round(ge * (Ne - Ee) / Qe),
              Ke = "horizontal" === fe ? Ue + Ee : Ne - Ue;
            return (0, Fe.clamp)(Ke, Ee, Ne)
          })), Ze(Re(Pe), "position", (function(ee) {
            var Me = Pe.state.grab,
              Be = Pe.props,
              fe = Be.orientation,
              Ee = Be.reverse,
              Ne = Pe.slider,
              Qe = Se.orientation[fe].coordinate,
              ge = Ee ? Se.orientation[fe].reverseDirection : Se.orientation[fe].direction,
              Ue = "client".concat((0, Fe.capitalize)(Qe)),
              Ke = ee.touches ? ee.touches[0][Ue] : ee[Ue],
              ke = Ne.getBoundingClientRect()[ge],
              ie = Ee ? ke - Ke - Me : Ke - ke - Me;
            return Pe.getValueFromPosition(ie)
          })), Ze(Re(Pe), "coordinates", (function(ee) {
            var Me = Pe.state,
              Be = Me.limit,
              fe = Me.grab,
              Ee = Pe.props.orientation,
              Ne = Pe.getValueFromPosition(ee),
              Qe = Pe.getPositionFromValue(Ne),
              Fe = "horizontal" === Ee ? Qe + fe : Qe;
            return {
              fill: "horizontal" === Ee ? Fe : Be - Fe,
              handle: Fe,
              label: Fe
            }
          })), Ze(Re(Pe), "renderLabels", (function(ee) {
            return (0, ge.jsx)("ul", {
              ref: function(ee) {
                Pe.labels = ee
              },
              className: (0, fe.default)("rangeslider__labels"),
              children: ee
            })
          })), Pe.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Pe
        }
        return Me = Ne, (Pe = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Qe.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ee = this,
              Me = this.props,
              Pe = Me.value,
              Be = Me.orientation,
              Ee = Me.className,
              Ne = Me.tooltip,
              Qe = Me.reverse,
              Fe = Me.labels,
              Ue = Me.min,
              Ke = Me.max,
              ie = Me.handleLabel,
              de = this.state.active,
              me = Se.orientation[Be].dimension,
              Oe = Qe ? Se.orientation[Be].reverseDirection : Se.orientation[Be].direction,
              Re = this.getPositionFromValue(Pe),
              ue = this.coordinates(Re),
              re = Ze({}, me, "".concat(ue.fill, "px")),
              Ie = Ze({}, Oe, "".concat(ue.handle, "px")),
              De = Ne && de,
              be = [],
              ve = Object.keys(Fe);
            if (ve.length > 0) {
              var ne, Ae = ke(ve = ve.sort((function(ee, Me) {
                return Qe ? ee - Me : Me - ee
              })));
              try {
                for (Ae.s(); !(ne = Ae.n()).done;) {
                  var ae = ne.value,
                    oe = this.getPositionFromValue(ae),
                    we = this.coordinates(oe),
                    Je = Ze({}, Oe, "".concat(we.label, "px"));
                  be.push((0, ge.jsx)("li", {
                    className: (0, fe.default)("rangeslider__label-item"),
                    "data-value": ae,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Je,
                    children: this.props.labels[ae]
                  }, ae))
                }
              } catch (Xe) {
                Ae.e(Xe)
              } finally {
                Ae.f()
              }
            }
            return (0, ge.jsxs)("div", {
              ref: function(Me) {
                ee.slider = Me
              },
              className: (0, fe.default)("rangeslider", "rangeslider-".concat(Be), {
                "rangeslider-reverse": Qe
              }, Ee),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Ue,
              "aria-valuemax": Ke,
              "aria-valuenow": Pe,
              "aria-orientation": Be,
              children: [(0, ge.jsx)("div", {
                className: "rangeslider__fill",
                style: re
              }), (0, ge.jsxs)("div", {
                ref: function(Me) {
                  ee.handle = Me
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Ie,
                tabIndex: 0,
                children: [De && (0, ge.jsx)("div", {
                  ref: function(Me) {
                    ee.tooltip = Me
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, ge.jsx)("span", {
                    children: this.handleFormat(Pe)
                  })
                }), (0, ge.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: ie
                })]
              }), Fe && this.renderLabels(be)]
            })
          }
        }]) && de(Me.prototype, Pe), Be && de(Me, Be), Object.defineProperty(Me, "prototype", {
          writable: !1
        }), Ne
      }(Ee.Component);
    Ze(re, "propTypes", {
      min: Ne.default.number,
      max: Ne.default.number,
      step: Ne.default.number,
      value: Ne.default.number,
      orientation: Ne.default.string,
      tooltip: Ne.default.bool,
      reverse: Ne.default.bool,
      labels: Ne.default.object,
      handleLabel: Ne.default.string,
      format: Ne.default.func,
      onChangeStart: Ne.default.func,
      onChange: Ne.default.func,
      onChangeComplete: Ne.default.func
    }), Ze(re, "defaultProps", {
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
    var Ie = re;
    Me.default = Ie
  },
  6164: (ee, Me, Pe) => {
    var Be;
    Me.c = void 0;
    var fe = ((Be = Pe(6167)) && Be.__esModule ? Be : {
      default: Be
    }).default;
    Me.c = fe
  },
  6182: (ee, Me) => {
    Object.defineProperty(Me, "__esModule", {
      value: !0
    }), Me.capitalize = function(ee) {
      return ee.charAt(0).toUpperCase() + ee.substr(1)
    }, Me.clamp = function(ee, Me, Pe) {
      return Math.min(Math.max(ee, Me), Pe)
    }
  },
  6138: (ee, Me, Pe) => {
    var Be = Pe(6143);

    function fe() {}

    function Ee() {}
    Ee.resetWarningCache = fe, ee.exports = function() {
      function ee(ee, Me, Pe, fe, Ee, Ne) {
        if (Ne !== Be) {
          var Qe = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Qe.name = "Invariant Violation", Qe
        }
      }

      function Me() {
        return ee
      }
      ee.isRequired = ee;
      var Pe = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Me,
        element: ee,
        elementType: ee,
        instanceOf: Me,
        node: ee,
        objectOf: Me,
        oneOf: Me,
        oneOfType: Me,
        shape: Me,
        exact: Me,
        checkPropTypes: Ee,
        resetWarningCache: fe
      };
      return Pe.PropTypes = Pe, Pe
    }
  },
  6131: (ee, Me, Pe) => {
    ee.exports = Pe(6138)()
  },
  6143: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6176: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => be
    });
    var Be = function() {
        if ("undefined" !== typeof Map) return Map;

        function ee(ee, Me) {
          var Pe = -1;
          return ee.some((function(ee, Be) {
            return ee[0] === Me && (Pe = Be, !0)
          })), Pe
        }
        return function() {
          function Me() {
            this.__entries__ = []
          }
          return Object.defineProperty(Me.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Me.prototype.get = function(Me) {
            var Pe = ee(this.__entries__, Me),
              Be = this.__entries__[Pe];
            return Be && Be[1]
          }, Me.prototype.set = function(Me, Pe) {
            var Be = ee(this.__entries__, Me);
            ~Be ? this.__entries__[Be][1] = Pe : this.__entries__.push([Me, Pe])
          }, Me.prototype.delete = function(Me) {
            var Pe = this.__entries__,
              Be = ee(Pe, Me);
            ~Be && Pe.splice(Be, 1)
          }, Me.prototype.has = function(Me) {
            return !!~ee(this.__entries__, Me)
          }, Me.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Me.prototype.forEach = function(ee, Me) {
            void 0 === Me && (Me = null);
            for (var Pe = 0, Be = this.__entries__; Pe < Be.length; Pe++) {
              var fe = Be[Pe];
              ee.call(Me, fe[1], fe[0])
            }
          }, Me
        }()
      }(),
      fe = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Ee = "undefined" !== typeof Pe.g && Pe.g.Math === Math ? Pe.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Ne = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Ee) : function(ee) {
        return setTimeout((function() {
          return ee(Date.now())
        }), 1e3 / 60)
      };
    var Qe = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Fe = "undefined" !== typeof MutationObserver,
      ge = function() {
        function ee() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ee, Me) {
            var Pe = !1,
              Be = !1,
              fe = 0;

            function Ee() {
              Pe && (Pe = !1, ee()), Be && Fe()
            }

            function Qe() {
              Ne(Ee)
            }

            function Fe() {
              var ee = Date.now();
              if (Pe) {
                if (ee - fe < 2) return;
                Be = !0
              } else Pe = !0, Be = !1, setTimeout(Qe, Me);
              fe = ee
            }
            return Fe
          }(this.refresh.bind(this), 20)
        }
        return ee.prototype.addObserver = function(ee) {
          ~this.observers_.indexOf(ee) || this.observers_.push(ee), this.connected_ || this.connect_()
        }, ee.prototype.removeObserver = function(ee) {
          var Me = this.observers_,
            Pe = Me.indexOf(ee);
          ~Pe && Me.splice(Pe, 1), !Me.length && this.connected_ && this.disconnect_()
        }, ee.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ee.prototype.updateObservers_ = function() {
          var ee = this.observers_.filter((function(ee) {
            return ee.gatherActive(), ee.hasActive()
          }));
          return ee.forEach((function(ee) {
            return ee.broadcastActive()
          })), ee.length > 0
        }, ee.prototype.connect_ = function() {
          fe && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Fe ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ee.prototype.disconnect_ = function() {
          fe && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ee.prototype.onTransitionEnd_ = function(ee) {
          var Me = ee.propertyName,
            Pe = void 0 === Me ? "" : Me;
          Qe.some((function(ee) {
            return !!~Pe.indexOf(ee)
          })) && this.refresh()
        }, ee.getInstance = function() {
          return this.instance_ || (this.instance_ = new ee), this.instance_
        }, ee.instance_ = null, ee
      }(),
      Ue = function(ee, Me) {
        for (var Pe = 0, Be = Object.keys(Me); Pe < Be.length; Pe++) {
          var fe = Be[Pe];
          Object.defineProperty(ee, fe, {
            value: Me[fe],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ee
      },
      Ke = function(ee) {
        return ee && ee.ownerDocument && ee.ownerDocument.defaultView || Ee
      },
      ke = ue(0, 0, 0, 0);

    function ie(ee) {
      return parseFloat(ee) || 0
    }

    function de(ee) {
      for (var Me = [], Pe = 1; Pe < arguments.length; Pe++) Me[Pe - 1] = arguments[Pe];
      return Me.reduce((function(Me, Pe) {
        return Me + ie(ee["border-" + Pe + "-width"])
      }), 0)
    }

    function me(ee) {
      var Me = ee.clientWidth,
        Pe = ee.clientHeight;
      if (!Me && !Pe) return ke;
      var Be = Ke(ee).getComputedStyle(ee),
        fe = function(ee) {
          for (var Me = {}, Pe = 0, Be = ["top", "right", "bottom", "left"]; Pe < Be.length; Pe++) {
            var fe = Be[Pe],
              Ee = ee["padding-" + fe];
            Me[fe] = ie(Ee)
          }
          return Me
        }(Be),
        Ee = fe.left + fe.right,
        Ne = fe.top + fe.bottom,
        Qe = ie(Be.width),
        Fe = ie(Be.height);
      if ("border-box" === Be.boxSizing && (Math.round(Qe + Ee) !== Me && (Qe -= de(Be, "left", "right") + Ee), Math.round(Fe + Ne) !== Pe && (Fe -= de(Be, "top", "bottom") + Ne)), ! function(ee) {
          return ee === Ke(ee).document.documentElement
        }(ee)) {
        var ge = Math.round(Qe + Ee) - Me,
          Ue = Math.round(Fe + Ne) - Pe;
        1 !== Math.abs(ge) && (Qe -= ge), 1 !== Math.abs(Ue) && (Fe -= Ue)
      }
      return ue(fe.left, fe.top, Qe, Fe)
    }
    var Oe = "undefined" !== typeof SVGGraphicsElement ? function(ee) {
      return ee instanceof Ke(ee).SVGGraphicsElement
    } : function(ee) {
      return ee instanceof Ke(ee).SVGElement && "function" === typeof ee.getBBox
    };

    function Re(ee) {
      return fe ? Oe(ee) ? function(ee) {
        var Me = ee.getBBox();
        return ue(0, 0, Me.width, Me.height)
      }(ee) : me(ee) : ke
    }

    function ue(ee, Me, Pe, Be) {
      return {
        x: ee,
        y: Me,
        width: Pe,
        height: Be
      }
    }
    var Ze = function() {
        function ee(ee) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ue(0, 0, 0, 0), this.target = ee
        }
        return ee.prototype.isActive = function() {
          var ee = Re(this.target);
          return this.contentRect_ = ee, ee.width !== this.broadcastWidth || ee.height !== this.broadcastHeight
        }, ee.prototype.broadcastRect = function() {
          var ee = this.contentRect_;
          return this.broadcastWidth = ee.width, this.broadcastHeight = ee.height, ee
        }, ee
      }(),
      Se = function(ee, Me) {
        var Pe = function(ee) {
          var Me = ee.x,
            Pe = ee.y,
            Be = ee.width,
            fe = ee.height,
            Ee = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Ne = Object.create(Ee.prototype);
          return Ue(Ne, {
            x: Me,
            y: Pe,
            width: Be,
            height: fe,
            top: Pe,
            right: Me + Be,
            bottom: fe + Pe,
            left: Me
          }), Ne
        }(Me);
        Ue(this, {
          target: ee,
          contentRect: Pe
        })
      },
      re = function() {
        function ee(ee, Me, Pe) {
          if (this.activeObservations_ = [], this.observations_ = new Be, "function" !== typeof ee) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ee, this.controller_ = Me, this.callbackCtx_ = Pe
        }
        return ee.prototype.observe = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof Ke(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Me = this.observations_;
            Me.has(ee) || (Me.set(ee, new Ze(ee)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ee.prototype.unobserve = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof Ke(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Me = this.observations_;
            Me.has(ee) && (Me.delete(ee), Me.size || this.controller_.removeObserver(this))
          }
        }, ee.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ee.prototype.gatherActive = function() {
          var ee = this;
          this.clearActive(), this.observations_.forEach((function(Me) {
            Me.isActive() && ee.activeObservations_.push(Me)
          }))
        }, ee.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ee = this.callbackCtx_,
              Me = this.activeObservations_.map((function(ee) {
                return new Se(ee.target, ee.broadcastRect())
              }));
            this.callback_.call(ee, Me, ee), this.clearActive()
          }
        }, ee.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ee.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ee
      }(),
      Ie = "undefined" !== typeof WeakMap ? new WeakMap : new Be,
      De = function ee(Me) {
        if (!(this instanceof ee)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Pe = ge.getInstance(),
          Be = new re(Me, Pe, this);
        Ie.set(this, Be)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ee) {
      De.prototype[ee] = function() {
        var Me;
        return (Me = Ie.get(this))[ee].apply(Me, arguments)
      }
    }));
    const be = "undefined" !== typeof Ee.ResizeObserver ? Ee.ResizeObserver : De
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);