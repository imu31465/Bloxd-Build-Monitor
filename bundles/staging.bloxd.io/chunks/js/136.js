export const id = 136;
export const ids = [136];
export const modules = {
  7061: (ee, Qe, je) => {
    function le(ee) {
      return le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, le(ee)
    }
    Object.defineProperty(Qe, "__esModule", {
      value: !0
    }), Qe.default = void 0;
    var Me = Ke(je(1315)),
      ae = function(ee, Qe) {
        if (!Qe && ee && ee.__esModule) return ee;
        if (null === ee || "object" !== le(ee) && "function" !== typeof ee) return {
          default: ee
        };
        var je = oe(Qe);
        if (je && je.has(ee)) return je.get(ee);
        var Me = {},
          ae = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Re in ee)
          if ("default" !== Re && Object.prototype.hasOwnProperty.call(ee, Re)) {
            var ne = ae ? Object.getOwnPropertyDescriptor(ee, Re) : null;
            ne && (ne.get || ne.set) ? Object.defineProperty(Me, Re, ne) : Me[Re] = ee[Re]
          } Me.default = ee, je && je.set(ee, Me);
        return Me
      }(je(69)),
      Re = Ke(je(7022)),
      ne = Ke(je(7070)),
      Ye = je(7072),
      re = je(1515);

    function oe(ee) {
      if ("function" !== typeof WeakMap) return null;
      var Qe = new WeakMap,
        je = new WeakMap;
      return (oe = function(ee) {
        return ee ? je : Qe
      })(ee)
    }

    function Ke(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function ie(ee, Qe) {
      var je = "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!je) {
        if (Array.isArray(ee) || (je = function(ee, Qe) {
            if (!ee) return;
            if ("string" === typeof ee) return Ae(ee, Qe);
            var je = Object.prototype.toString.call(ee).slice(8, -1);
            "Object" === je && ee.constructor && (je = ee.constructor.name);
            if ("Map" === je || "Set" === je) return Array.from(ee);
            if ("Arguments" === je || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(je)) return Ae(ee, Qe)
          }(ee)) || Qe && ee && "number" === typeof ee.length) {
          je && (ee = je);
          var le = 0,
            Me = function() {};
          return {
            s: Me,
            n: function() {
              return le >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[le++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: Me
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ae, Re = !0,
        ne = !1;
      return {
        s: function() {
          je = je.call(ee)
        },
        n: function() {
          var ee = je.next();
          return Re = ee.done, ee
        },
        e: function(ee) {
          ne = !0, ae = ee
        },
        f: function() {
          try {
            Re || null == je.return || je.return()
          } finally {
            if (ne) throw ae
          }
        }
      }
    }

    function Ae(ee, Qe) {
      (null == Qe || Qe > ee.length) && (Qe = ee.length);
      for (var je = 0, le = new Array(Qe); je < Qe; je++) le[je] = ee[je];
      return le
    }

    function we(ee, Qe) {
      for (var je = 0; je < Qe.length; je++) {
        var le = Qe[je];
        le.enumerable = le.enumerable || !1, le.configurable = !0, "value" in le && (le.writable = !0), Object.defineProperty(ee, le.key, le)
      }
    }

    function fe(ee, Qe) {
      return fe = Object.setPrototypeOf || function(ee, Qe) {
        return ee.__proto__ = Qe, ee
      }, fe(ee, Qe)
    }

    function Ne(ee) {
      var Qe = function() {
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
        var je, Me = me(ee);
        if (Qe) {
          var ae = me(this).constructor;
          je = Reflect.construct(Me, arguments, ae)
        } else je = Me.apply(this, arguments);
        return function(ee, Qe) {
          if (Qe && ("object" === le(Qe) || "function" === typeof Qe)) return Qe;
          if (void 0 !== Qe) throw new TypeError("Derived constructors may only return object or undefined");
          return Pe(ee)
        }(this, je)
      }
    }

    function Pe(ee) {
      if (void 0 === ee) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ee
    }

    function me(ee) {
      return me = Object.setPrototypeOf ? Object.getPrototypeOf : function(ee) {
        return ee.__proto__ || Object.getPrototypeOf(ee)
      }, me(ee)
    }

    function pe(ee, Qe, je) {
      return Qe in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }
    var ce = {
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
      ve = function(ee) {
        ! function(ee, Qe) {
          if ("function" !== typeof Qe && null !== Qe) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ee, "prototype", {
            value: Object.create(Qe && Qe.prototype, {
              constructor: {
                value: ee,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Qe && fe(ee, Qe)
        }(Re, ee);
        var Qe, je, le, ae = Ne(Re);

        function Re(ee, Qe) {
          var je;
          return function(ee, Qe) {
            if (!(ee instanceof Qe)) throw new TypeError("Cannot call a class as a function")
          }(this, Re), pe(Pe(je = ae.call(this, ee, Qe)), "handleFormat", (function(ee) {
            var Qe = je.props.format;
            return Qe ? Qe(ee) : ee
          })), pe(Pe(je), "handleUpdate", (function() {
            if (je.slider) {
              var ee = je.props.orientation,
                Qe = (0, Ye.capitalize)(ce.orientation[ee].dimension),
                le = je.slider["offset".concat(Qe)],
                Me = je.handle["offset".concat(Qe)];
              je.setState({
                limit: le - Me,
                grab: Me / 2
              })
            }
          })), pe(Pe(je), "handleStart", (function(ee) {
            var Qe = je.props.onChangeStart;
            document.addEventListener("mousemove", je.handleDrag), document.addEventListener("mouseup", je.handleEnd), je.setState({
              active: !0
            }, (function() {
              Qe && Qe(ee)
            }))
          })), pe(Pe(je), "handleDrag", (function(ee) {
            ee.stopPropagation();
            var Qe = je.props.onChange,
              le = ee.target,
              Me = le.className,
              ae = le.classList,
              Re = le.dataset;
            if (Qe && "rangeslider__labels" !== Me) {
              var ne = je.position(ee);
              ae && ae.contains("rangeslider__label-item") && Re.value && (ne = parseFloat(Re.value)), Qe && Qe(ne, ee)
            }
          })), pe(Pe(je), "handleEnd", (function(ee) {
            var Qe = je.props.onChangeComplete;
            je.setState({
              active: !1
            }, (function() {
              Qe && Qe(ee)
            })), document.removeEventListener("mousemove", je.handleDrag), document.removeEventListener("mouseup", je.handleEnd)
          })), pe(Pe(je), "handleKeyDown", (function(ee) {
            ee.preventDefault();
            var Qe, le = ee.keyCode,
              Me = je.props,
              ae = Me.value,
              Re = Me.min,
              ne = Me.max,
              Ye = Me.step,
              re = Me.onChange;
            switch (le) {
              case 38:
              case 39:
                Qe = ae + Ye > ne ? ne : ae + Ye, re && re(Qe, ee);
                break;
              case 37:
              case 40:
                Qe = ae - Ye < Re ? Re : ae - Ye, re && re(Qe, ee)
            }
          })), pe(Pe(je), "getPositionFromValue", (function(ee) {
            var Qe = je.state.limit,
              le = je.props,
              Me = le.min,
              ae = (ee - Me) / (le.max - Me);
            return Math.round(ae * Qe)
          })), pe(Pe(je), "getValueFromPosition", (function(ee) {
            var Qe = je.state.limit,
              le = je.props,
              Me = le.orientation,
              ae = le.min,
              Re = le.max,
              ne = le.step,
              re = (0, Ye.clamp)(ee, 0, Qe) / (Qe || 1),
              oe = ne * Math.round(re * (Re - ae) / ne),
              Ke = "horizontal" === Me ? oe + ae : Re - oe;
            return (0, Ye.clamp)(Ke, ae, Re)
          })), pe(Pe(je), "position", (function(ee) {
            var Qe = je.state.grab,
              le = je.props,
              Me = le.orientation,
              ae = le.reverse,
              Re = je.slider,
              ne = ce.orientation[Me].coordinate,
              re = ae ? ce.orientation[Me].reverseDirection : ce.orientation[Me].direction,
              oe = "client".concat((0, Ye.capitalize)(ne)),
              Ke = ee.touches ? ee.touches[0][oe] : ee[oe],
              ie = Re.getBoundingClientRect()[re],
              Ae = ae ? ie - Ke - Qe : Ke - ie - Qe;
            return je.getValueFromPosition(Ae)
          })), pe(Pe(je), "coordinates", (function(ee) {
            var Qe = je.state,
              le = Qe.limit,
              Me = Qe.grab,
              ae = je.props.orientation,
              Re = je.getValueFromPosition(ee),
              ne = je.getPositionFromValue(Re),
              Ye = "horizontal" === ae ? ne + Me : ne;
            return {
              fill: "horizontal" === ae ? Ye : le - Ye,
              handle: Ye,
              label: Ye
            }
          })), pe(Pe(je), "renderLabels", (function(ee) {
            return (0, re.jsx)("ul", {
              ref: function(ee) {
                je.labels = ee
              },
              className: (0, Me.default)("rangeslider__labels"),
              children: ee
            })
          })), je.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, je
        }
        return Qe = Re, (je = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new ne.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ee = this,
              Qe = this.props,
              je = Qe.value,
              le = Qe.orientation,
              ae = Qe.className,
              Re = Qe.tooltip,
              ne = Qe.reverse,
              Ye = Qe.labels,
              oe = Qe.min,
              Ke = Qe.max,
              Ae = Qe.handleLabel,
              we = this.state.active,
              fe = ce.orientation[le].dimension,
              Ne = ne ? ce.orientation[le].reverseDirection : ce.orientation[le].direction,
              Pe = this.getPositionFromValue(je),
              me = this.coordinates(Pe),
              ve = pe({}, fe, "".concat(me.fill, "px")),
              Se = pe({}, Ne, "".concat(me.handle, "px")),
              he = Re && we,
              Ge = [],
              Fe = Object.keys(Ye);
            if (Fe.length > 0) {
              var ge, te = ie(Fe = Fe.sort((function(ee, Qe) {
                return ne ? ee - Qe : Qe - ee
              })));
              try {
                for (te.s(); !(ge = te.n()).done;) {
                  var Be = ge.value,
                    ze = this.getPositionFromValue(Be),
                    Le = this.coordinates(ze),
                    Te = pe({}, Ne, "".concat(Le.label, "px"));
                  Ge.push((0, re.jsx)("li", {
                    className: (0, Me.default)("rangeslider__label-item"),
                    "data-value": Be,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Te,
                    children: this.props.labels[Be]
                  }, Be))
                }
              } catch (Ue) {
                te.e(Ue)
              } finally {
                te.f()
              }
            }
            return (0, re.jsxs)("div", {
              ref: function(Qe) {
                ee.slider = Qe
              },
              className: (0, Me.default)("rangeslider", "rangeslider-".concat(le), {
                "rangeslider-reverse": ne
              }, ae),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": oe,
              "aria-valuemax": Ke,
              "aria-valuenow": je,
              "aria-orientation": le,
              children: [(0, re.jsx)("div", {
                className: "rangeslider__fill",
                style: ve
              }), (0, re.jsxs)("div", {
                ref: function(Qe) {
                  ee.handle = Qe
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Se,
                tabIndex: 0,
                children: [he && (0, re.jsx)("div", {
                  ref: function(Qe) {
                    ee.tooltip = Qe
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, re.jsx)("span", {
                    children: this.handleFormat(je)
                  })
                }), (0, re.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Ae
                })]
              }), Ye && this.renderLabels(Ge)]
            })
          }
        }]) && we(Qe.prototype, je), le && we(Qe, le), Object.defineProperty(Qe, "prototype", {
          writable: !1
        }), Re
      }(ae.Component);
    pe(ve, "propTypes", {
      min: Re.default.number,
      max: Re.default.number,
      step: Re.default.number,
      value: Re.default.number,
      orientation: Re.default.string,
      tooltip: Re.default.bool,
      reverse: Re.default.bool,
      labels: Re.default.object,
      handleLabel: Re.default.string,
      format: Re.default.func,
      onChangeStart: Re.default.func,
      onChange: Re.default.func,
      onChangeComplete: Re.default.func
    }), pe(ve, "defaultProps", {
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
    var Se = ve;
    Qe.default = Se
  },
  7054: (ee, Qe, je) => {
    var le;
    Qe.d = void 0;
    var Me = ((le = je(7061)) && le.__esModule ? le : {
      default: le
    }).default;
    Qe.d = Me
  },
  7072: (ee, Qe) => {
    Object.defineProperty(Qe, "__esModule", {
      value: !0
    }), Qe.capitalize = function(ee) {
      return ee.charAt(0).toUpperCase() + ee.substr(1)
    }, Qe.clamp = function(ee, Qe, je) {
      return Math.min(Math.max(ee, Qe), je)
    }
  },
  7027: (ee, Qe, je) => {
    var le = je(7030);

    function Me() {}

    function ae() {}
    ae.resetWarningCache = Me, ee.exports = function() {
      function ee(ee, Qe, je, Me, ae, Re) {
        if (Re !== le) {
          var ne = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ne.name = "Invariant Violation", ne
        }
      }

      function Qe() {
        return ee
      }
      ee.isRequired = ee;
      var je = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Qe,
        element: ee,
        elementType: ee,
        instanceOf: Qe,
        node: ee,
        objectOf: Qe,
        oneOf: Qe,
        oneOfType: Qe,
        shape: Qe,
        exact: Qe,
        checkPropTypes: ae,
        resetWarningCache: Me
      };
      return je.PropTypes = je, je
    }
  },
  7022: (ee, Qe, je) => {
    ee.exports = je(7027)()
  },
  7030: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7070: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Ge
    });
    var le = function() {
        if ("undefined" !== typeof Map) return Map;

        function ee(ee, Qe) {
          var je = -1;
          return ee.some((function(ee, le) {
            return ee[0] === Qe && (je = le, !0)
          })), je
        }
        return function() {
          function Qe() {
            this.__entries__ = []
          }
          return Object.defineProperty(Qe.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Qe.prototype.get = function(Qe) {
            var je = ee(this.__entries__, Qe),
              le = this.__entries__[je];
            return le && le[1]
          }, Qe.prototype.set = function(Qe, je) {
            var le = ee(this.__entries__, Qe);
            ~le ? this.__entries__[le][1] = je : this.__entries__.push([Qe, je])
          }, Qe.prototype.delete = function(Qe) {
            var je = this.__entries__,
              le = ee(je, Qe);
            ~le && je.splice(le, 1)
          }, Qe.prototype.has = function(Qe) {
            return !!~ee(this.__entries__, Qe)
          }, Qe.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Qe.prototype.forEach = function(ee, Qe) {
            void 0 === Qe && (Qe = null);
            for (var je = 0, le = this.__entries__; je < le.length; je++) {
              var Me = le[je];
              ee.call(Qe, Me[1], Me[0])
            }
          }, Qe
        }()
      }(),
      Me = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      ae = "undefined" !== typeof je.g && je.g.Math === Math ? je.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Re = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(ae) : function(ee) {
        return setTimeout((function() {
          return ee(Date.now())
        }), 1e3 / 60)
      };
    var ne = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Ye = "undefined" !== typeof MutationObserver,
      re = function() {
        function ee() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ee, Qe) {
            var je = !1,
              le = !1,
              Me = 0;

            function ae() {
              je && (je = !1, ee()), le && Ye()
            }

            function ne() {
              Re(ae)
            }

            function Ye() {
              var ee = Date.now();
              if (je) {
                if (ee - Me < 2) return;
                le = !0
              } else je = !0, le = !1, setTimeout(ne, Qe);
              Me = ee
            }
            return Ye
          }(this.refresh.bind(this), 20)
        }
        return ee.prototype.addObserver = function(ee) {
          ~this.observers_.indexOf(ee) || this.observers_.push(ee), this.connected_ || this.connect_()
        }, ee.prototype.removeObserver = function(ee) {
          var Qe = this.observers_,
            je = Qe.indexOf(ee);
          ~je && Qe.splice(je, 1), !Qe.length && this.connected_ && this.disconnect_()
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
          Me && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Ye ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ee.prototype.disconnect_ = function() {
          Me && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ee.prototype.onTransitionEnd_ = function(ee) {
          var Qe = ee.propertyName,
            je = void 0 === Qe ? "" : Qe;
          ne.some((function(ee) {
            return !!~je.indexOf(ee)
          })) && this.refresh()
        }, ee.getInstance = function() {
          return this.instance_ || (this.instance_ = new ee), this.instance_
        }, ee.instance_ = null, ee
      }(),
      oe = function(ee, Qe) {
        for (var je = 0, le = Object.keys(Qe); je < le.length; je++) {
          var Me = le[je];
          Object.defineProperty(ee, Me, {
            value: Qe[Me],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ee
      },
      Ke = function(ee) {
        return ee && ee.ownerDocument && ee.ownerDocument.defaultView || ae
      },
      ie = me(0, 0, 0, 0);

    function Ae(ee) {
      return parseFloat(ee) || 0
    }

    function we(ee) {
      for (var Qe = [], je = 1; je < arguments.length; je++) Qe[je - 1] = arguments[je];
      return Qe.reduce((function(Qe, je) {
        return Qe + Ae(ee["border-" + je + "-width"])
      }), 0)
    }

    function fe(ee) {
      var Qe = ee.clientWidth,
        je = ee.clientHeight;
      if (!Qe && !je) return ie;
      var le = Ke(ee).getComputedStyle(ee),
        Me = function(ee) {
          for (var Qe = {}, je = 0, le = ["top", "right", "bottom", "left"]; je < le.length; je++) {
            var Me = le[je],
              ae = ee["padding-" + Me];
            Qe[Me] = Ae(ae)
          }
          return Qe
        }(le),
        ae = Me.left + Me.right,
        Re = Me.top + Me.bottom,
        ne = Ae(le.width),
        Ye = Ae(le.height);
      if ("border-box" === le.boxSizing && (Math.round(ne + ae) !== Qe && (ne -= we(le, "left", "right") + ae), Math.round(Ye + Re) !== je && (Ye -= we(le, "top", "bottom") + Re)), ! function(ee) {
          return ee === Ke(ee).document.documentElement
        }(ee)) {
        var re = Math.round(ne + ae) - Qe,
          oe = Math.round(Ye + Re) - je;
        1 !== Math.abs(re) && (ne -= re), 1 !== Math.abs(oe) && (Ye -= oe)
      }
      return me(Me.left, Me.top, ne, Ye)
    }
    var Ne = "undefined" !== typeof SVGGraphicsElement ? function(ee) {
      return ee instanceof Ke(ee).SVGGraphicsElement
    } : function(ee) {
      return ee instanceof Ke(ee).SVGElement && "function" === typeof ee.getBBox
    };

    function Pe(ee) {
      return Me ? Ne(ee) ? function(ee) {
        var Qe = ee.getBBox();
        return me(0, 0, Qe.width, Qe.height)
      }(ee) : fe(ee) : ie
    }

    function me(ee, Qe, je, le) {
      return {
        x: ee,
        y: Qe,
        width: je,
        height: le
      }
    }
    var pe = function() {
        function ee(ee) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = me(0, 0, 0, 0), this.target = ee
        }
        return ee.prototype.isActive = function() {
          var ee = Pe(this.target);
          return this.contentRect_ = ee, ee.width !== this.broadcastWidth || ee.height !== this.broadcastHeight
        }, ee.prototype.broadcastRect = function() {
          var ee = this.contentRect_;
          return this.broadcastWidth = ee.width, this.broadcastHeight = ee.height, ee
        }, ee
      }(),
      ce = function(ee, Qe) {
        var je = function(ee) {
          var Qe = ee.x,
            je = ee.y,
            le = ee.width,
            Me = ee.height,
            ae = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Re = Object.create(ae.prototype);
          return oe(Re, {
            x: Qe,
            y: je,
            width: le,
            height: Me,
            top: je,
            right: Qe + le,
            bottom: Me + je,
            left: Qe
          }), Re
        }(Qe);
        oe(this, {
          target: ee,
          contentRect: je
        })
      },
      ve = function() {
        function ee(ee, Qe, je) {
          if (this.activeObservations_ = [], this.observations_ = new le, "function" !== typeof ee) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ee, this.controller_ = Qe, this.callbackCtx_ = je
        }
        return ee.prototype.observe = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof Ke(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Qe = this.observations_;
            Qe.has(ee) || (Qe.set(ee, new pe(ee)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ee.prototype.unobserve = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof Ke(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Qe = this.observations_;
            Qe.has(ee) && (Qe.delete(ee), Qe.size || this.controller_.removeObserver(this))
          }
        }, ee.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ee.prototype.gatherActive = function() {
          var ee = this;
          this.clearActive(), this.observations_.forEach((function(Qe) {
            Qe.isActive() && ee.activeObservations_.push(Qe)
          }))
        }, ee.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ee = this.callbackCtx_,
              Qe = this.activeObservations_.map((function(ee) {
                return new ce(ee.target, ee.broadcastRect())
              }));
            this.callback_.call(ee, Qe, ee), this.clearActive()
          }
        }, ee.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ee.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ee
      }(),
      Se = "undefined" !== typeof WeakMap ? new WeakMap : new le,
      he = function ee(Qe) {
        if (!(this instanceof ee)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var je = re.getInstance(),
          le = new ve(Qe, je, this);
        Se.set(this, le)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ee) {
      he.prototype[ee] = function() {
        var Qe;
        return (Qe = Se.get(this))[ee].apply(Qe, arguments)
      }
    }));
    const Ge = "undefined" !== typeof ae.ResizeObserver ? ae.ResizeObserver : he
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);