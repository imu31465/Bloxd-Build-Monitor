export const id = 337;
export const ids = [337];
export const modules = {
  57762: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {}
    Lt.AUTOSAMPLERSUFFIX = "Sampler", Lt.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Lt.ALPHA_DISABLE = 0, Lt.ALPHA_ADD = 1, Lt.ALPHA_COMBINE = 2, Lt.ALPHA_SUBTRACT = 3, Lt.ALPHA_MULTIPLY = 4, Lt.ALPHA_MAXIMIZED = 5, Lt.ALPHA_ONEONE = 6, Lt.ALPHA_PREMULTIPLIED = 7, Lt.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Lt.ALPHA_INTERPOLATE = 9, Lt.ALPHA_SCREENMODE = 10, Lt.ALPHA_ONEONE_ONEONE = 11, Lt.ALPHA_ALPHATOCOLOR = 12, Lt.ALPHA_REVERSEONEMINUS = 13, Lt.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Lt.ALPHA_ONEONE_ONEZERO = 15, Lt.ALPHA_EXCLUSION = 16, Lt.ALPHA_LAYER_ACCUMULATE = 17, Lt.ALPHA_MIN = 18, Lt.ALPHA_MAX = 19, Lt.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Lt.ALPHA_REPLACE_COLOR = 21, Lt.ALPHA_EQUATION_ADD = 0, Lt.ALPHA_EQUATION_SUBSTRACT = 1, Lt.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Lt.ALPHA_EQUATION_MAX = 3, Lt.ALPHA_EQUATION_MIN = 4, Lt.ALPHA_EQUATION_DARKEN = 5, Lt.DELAYLOADSTATE_NONE = 0, Lt.DELAYLOADSTATE_LOADED = 1, Lt.DELAYLOADSTATE_LOADING = 2, Lt.DELAYLOADSTATE_NOTLOADED = 4, Lt.NEVER = 512, Lt.ALWAYS = 519, Lt.LESS = 513, Lt.EQUAL = 514, Lt.LEQUAL = 515, Lt.GREATER = 516, Lt.GEQUAL = 518, Lt.NOTEQUAL = 517, Lt.KEEP = 7680, Lt.ZERO = 0, Lt.REPLACE = 7681, Lt.INCR = 7682, Lt.DECR = 7683, Lt.INVERT = 5386, Lt.INCR_WRAP = 34055, Lt.DECR_WRAP = 34056, Lt.TEXTURE_CLAMP_ADDRESSMODE = 0, Lt.TEXTURE_WRAP_ADDRESSMODE = 1, Lt.TEXTURE_MIRROR_ADDRESSMODE = 2, Lt.TEXTURE_REPETITION_NONE = 0, Lt.TEXTURE_REPETITION_NOISE_BLEND = 1, Lt.TEXTURE_REPETITION_HEX_TILING = 2, Lt.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Lt.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Lt.TEXTURE_CREATIONFLAG_STORAGE = 1, Lt.TEXTUREFORMAT_ALPHA = 0, Lt.TEXTUREFORMAT_LUMINANCE = 1, Lt.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Lt.TEXTUREFORMAT_RGB = 4, Lt.TEXTUREFORMAT_RGBA = 5, Lt.TEXTUREFORMAT_RED = 6, Lt.TEXTUREFORMAT_R = 6, Lt.TEXTUREFORMAT_R16_UNORM = 33322, Lt.TEXTUREFORMAT_RG16_UNORM = 33324, Lt.TEXTUREFORMAT_RGB16_UNORM = 32852, Lt.TEXTUREFORMAT_RGBA16_UNORM = 32859, Lt.TEXTUREFORMAT_R16_SNORM = 36760, Lt.TEXTUREFORMAT_RG16_SNORM = 36761, Lt.TEXTUREFORMAT_RGB16_SNORM = 36762, Lt.TEXTUREFORMAT_RGBA16_SNORM = 36763, Lt.TEXTUREFORMAT_RG = 7, Lt.TEXTUREFORMAT_RED_INTEGER = 8, Lt.TEXTUREFORMAT_R_INTEGER = 8, Lt.TEXTUREFORMAT_RG_INTEGER = 9, Lt.TEXTUREFORMAT_RGB_INTEGER = 10, Lt.TEXTUREFORMAT_RGBA_INTEGER = 11, Lt.TEXTUREFORMAT_BGRA = 12, Lt.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Lt.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Lt.TEXTUREFORMAT_DEPTH16 = 15, Lt.TEXTUREFORMAT_DEPTH24 = 16, Lt.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Lt.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Lt.TEXTUREFORMAT_STENCIL8 = 19, Lt.TEXTUREFORMAT_UNDEFINED = 4294967295, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Lt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Lt.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Lt.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Lt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Lt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Lt.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Lt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Lt.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Lt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Lt.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Lt.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Lt.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Lt.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Lt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Lt.TEXTURETYPE_UNSIGNED_BYTE = 0, Lt.TEXTURETYPE_UNSIGNED_INT = 0, Lt.TEXTURETYPE_FLOAT = 1, Lt.TEXTURETYPE_HALF_FLOAT = 2, Lt.TEXTURETYPE_BYTE = 3, Lt.TEXTURETYPE_SHORT = 4, Lt.TEXTURETYPE_UNSIGNED_SHORT = 5, Lt.TEXTURETYPE_INT = 6, Lt.TEXTURETYPE_UNSIGNED_INTEGER = 7, Lt.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Lt.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Lt.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Lt.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Lt.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Lt.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Lt.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Lt.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Lt.TEXTURETYPE_UNDEFINED = 16, Lt.TEXTURE_2D = 3553, Lt.TEXTURE_2D_ARRAY = 35866, Lt.TEXTURE_CUBE_MAP = 34067, Lt.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Lt.TEXTURE_3D = 32879, Lt.TEXTURE_NEAREST_SAMPLINGMODE = 1, Lt.TEXTURE_NEAREST_NEAREST = 1, Lt.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Lt.TEXTURE_LINEAR_LINEAR = 2, Lt.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Lt.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Lt.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Lt.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Lt.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Lt.TEXTURE_NEAREST_LINEAR = 7, Lt.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Lt.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Lt.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Lt.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Lt.TEXTURE_LINEAR_NEAREST = 12, Lt.TEXTURE_EXPLICIT_MODE = 0, Lt.TEXTURE_SPHERICAL_MODE = 1, Lt.TEXTURE_PLANAR_MODE = 2, Lt.TEXTURE_CUBIC_MODE = 3, Lt.TEXTURE_PROJECTION_MODE = 4, Lt.TEXTURE_SKYBOX_MODE = 5, Lt.TEXTURE_INVCUBIC_MODE = 6, Lt.TEXTURE_EQUIRECTANGULAR_MODE = 7, Lt.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Lt.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Lt.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Lt.TEXTURE_FILTERING_QUALITY_HIGH = 64, Lt.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Lt.TEXTURE_FILTERING_QUALITY_LOW = 8, Lt.SCALEMODE_FLOOR = 1, Lt.SCALEMODE_NEAREST = 2, Lt.SCALEMODE_CEILING = 3, Lt.MATERIAL_TextureDirtyFlag = 1, Lt.MATERIAL_LightDirtyFlag = 2, Lt.MATERIAL_FresnelDirtyFlag = 4, Lt.MATERIAL_AttributesDirtyFlag = 8, Lt.MATERIAL_MiscDirtyFlag = 16, Lt.MATERIAL_PrePassDirtyFlag = 32, Lt.MATERIAL_ImageProcessingDirtyFlag = 64, Lt.MATERIAL_AllDirtyFlag = 127, Lt.MATERIAL_TriangleFillMode = 0, Lt.MATERIAL_WireFrameFillMode = 1, Lt.MATERIAL_PointFillMode = 2, Lt.MATERIAL_PointListDrawMode = 3, Lt.MATERIAL_LineListDrawMode = 4, Lt.MATERIAL_LineLoopDrawMode = 5, Lt.MATERIAL_LineStripDrawMode = 6, Lt.MATERIAL_TriangleStripDrawMode = 7, Lt.MATERIAL_TriangleFanDrawMode = 8, Lt.MATERIAL_ClockWiseSideOrientation = 0, Lt.MATERIAL_CounterClockWiseSideOrientation = 1, Lt.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Lt.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Lt.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Lt.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Lt.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Lt.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Lt.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Lt.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Lt.ACTION_NothingTrigger = 0, Lt.ACTION_OnPickTrigger = 1, Lt.ACTION_OnLeftPickTrigger = 2, Lt.ACTION_OnRightPickTrigger = 3, Lt.ACTION_OnCenterPickTrigger = 4, Lt.ACTION_OnPickDownTrigger = 5, Lt.ACTION_OnDoublePickTrigger = 6, Lt.ACTION_OnPickUpTrigger = 7, Lt.ACTION_OnPickOutTrigger = 16, Lt.ACTION_OnLongPressTrigger = 8, Lt.ACTION_OnPointerOverTrigger = 9, Lt.ACTION_OnPointerOutTrigger = 10, Lt.ACTION_OnEveryFrameTrigger = 11, Lt.ACTION_OnIntersectionEnterTrigger = 12, Lt.ACTION_OnIntersectionExitTrigger = 13, Lt.ACTION_OnKeyDownTrigger = 14, Lt.ACTION_OnKeyUpTrigger = 15, Lt.PARTICLES_BILLBOARDMODE_Y = 2, Lt.PARTICLES_BILLBOARDMODE_ALL = 7, Lt.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Lt.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Lt.MESHES_CULLINGSTRATEGY_STANDARD = 0, Lt.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Lt.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Lt.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Lt.SCENELOADER_NO_LOGGING = 0, Lt.SCENELOADER_MINIMAL_LOGGING = 1, Lt.SCENELOADER_SUMMARY_LOGGING = 2, Lt.SCENELOADER_DETAILED_LOGGING = 3, Lt.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Lt.PREPASS_POSITION_TEXTURE_TYPE = 1, Lt.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Lt.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Lt.PREPASS_COLOR_TEXTURE_TYPE = 4, Lt.PREPASS_DEPTH_TEXTURE_TYPE = 5, Lt.PREPASS_NORMAL_TEXTURE_TYPE = 6, Lt.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Lt.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Lt.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Lt.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Lt.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Lt.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Lt.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Lt.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Lt.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Lt.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Lt.BUFFER_CREATIONFLAG_READ = 1, Lt.BUFFER_CREATIONFLAG_WRITE = 2, Lt.BUFFER_CREATIONFLAG_READWRITE = 3, Lt.BUFFER_CREATIONFLAG_UNIFORM = 4, Lt.BUFFER_CREATIONFLAG_VERTEX = 8, Lt.BUFFER_CREATIONFLAG_INDEX = 16, Lt.BUFFER_CREATIONFLAG_STORAGE = 32, Lt.BUFFER_CREATIONFLAG_INDIRECT = 64, Lt.RENDERPASS_MAIN = 0, Lt.INPUT_ALT_KEY = 18, Lt.INPUT_CTRL_KEY = 17, Lt.INPUT_META_KEY1 = 91, Lt.INPUT_META_KEY2 = 92, Lt.INPUT_META_KEY3 = 93, Lt.INPUT_SHIFT_KEY = 16, Lt.SNAPSHOTRENDERING_STANDARD = 0, Lt.SNAPSHOTRENDERING_FAST = 1, Lt.PERSPECTIVE_CAMERA = 0, Lt.ORTHOGRAPHIC_CAMERA = 1, Lt.FOVMODE_VERTICAL_FIXED = 0, Lt.FOVMODE_HORIZONTAL_FIXED = 1, Lt.RIG_MODE_NONE = 0, Lt.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Lt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Lt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Lt.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Lt.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Lt.RIG_MODE_VR = 20, Lt.RIG_MODE_CUSTOM = 22, Lt.MAX_SUPPORTED_UV_SETS = 6, Lt.GL_ALPHA_EQUATION_ADD = 32774, Lt.GL_ALPHA_EQUATION_MIN = 32775, Lt.GL_ALPHA_EQUATION_MAX = 32776, Lt.GL_ALPHA_EQUATION_SUBTRACT = 32778, Lt.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Lt.GL_ALPHA_FUNCTION_SRC = 768, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Lt.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Lt.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Lt.GL_ALPHA_FUNCTION_DST_COLOR = 774, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Lt.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Lt.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Lt.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Lt.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Lt.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Lt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Lt.SnippetUrl = "https://snippet.babylonjs.com", Lt.FOGMODE_NONE = 0, Lt.FOGMODE_EXP = 1, Lt.FOGMODE_EXP2 = 2, Lt.FOGMODE_LINEAR = 3, Lt.BYTE = 5120, Lt.UNSIGNED_BYTE = 5121, Lt.SHORT = 5122, Lt.UNSIGNED_SHORT = 5123, Lt.INT = 5124, Lt.UNSIGNED_INT = 5125, Lt.FLOAT = 5126, Lt.HALF_FLOAT = 5131, Lt.PositionKind = "position", Lt.NormalKind = "normal", Lt.TangentKind = "tangent", Lt.UVKind = "uv", Lt.UV2Kind = "uv2", Lt.UV3Kind = "uv3", Lt.UV4Kind = "uv4", Lt.UV5Kind = "uv5", Lt.UV6Kind = "uv6", Lt.ColorKind = "color", Lt.ColorInstanceKind = "instanceColor", Lt.MatricesIndicesKind = "matricesIndices", Lt.MatricesWeightsKind = "matricesWeights", Lt.MatricesIndicesExtraKind = "matricesIndicesExtra", Lt.MatricesWeightsExtraKind = "matricesWeightsExtra", Lt.ANIMATIONTYPE_FLOAT = 0, Lt.ANIMATIONTYPE_VECTOR3 = 1, Lt.ANIMATIONTYPE_QUATERNION = 2, Lt.ANIMATIONTYPE_MATRIX = 3, Lt.ANIMATIONTYPE_COLOR3 = 4, Lt.ANIMATIONTYPE_COLOR4 = 7, Lt.ANIMATIONTYPE_VECTOR2 = 5, Lt.ANIMATIONTYPE_SIZE = 6, Lt.ShadowMinZ = 0, Lt.ShadowMaxZ = 1e4, Lt.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Lt.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  57741: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(45084),
      Ut = ht(45055);
    let Gt = (() => {
      var tt;
      let pt, ht, Gt, et, kt = bt.d,
        mt = [];
      return tt = class extends kt {
        constructor() {
          super(...arguments), this._position = (0, Lt.l)(this, mt), this._needProjectionMatrixCompute = !0, this._viewMatrix = At.c.Identity(), this._projectionMatrix = At.c.Identity()
        }
        _setPosition(tt) {
          this._position = tt
        }
        get position() {
          return this._position
        }
        set position(tt) {
          this._setPosition(tt)
        }
        _setDirection(tt) {
          this._direction = tt
        }
        get direction() {
          return this._direction
        }
        set direction(tt) {
          this._setDirection(tt)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(tt) {
          this._shadowMinZ = tt, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(tt) {
          this._shadowMaxZ = tt, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = At.s.Zero()), At.s.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = At.s.Zero()), At.s.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(tt) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(tt) {
          return this.direction = At.s.Normalize(tt.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const tt = At.s.Cross(this.direction, Ut.b.Y),
            pt = At.s.Cross(tt, this.direction);
          return At.s.RotationFromAxis(tt, pt, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = At.s.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(tt) {
          return !tt && this.isSynchronized() ? (this._currentRenderId = this.bJ().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Jw(this.position), this._worldMatrix || (this._worldMatrix = At.c.Identity()), At.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(tt) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : tt?.minZ || 0
        }
        getDepthMaxZ(tt) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tt?.maxZ || 1e4
        }
        setShadowProjectionMatrix(tt, pt, ht) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(pt, ht, tt) : this._setDefaultShadowProjectionMatrix(tt, pt, ht), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(tt) {
          const pt = At.n.ar[0];
          let ht = this.position;
          this.computeTransformedInformation() && (ht = this.transformedPosition), At.s.NormalizeToRef(this.getShadowDirection(tt), pt), 1 === Math.abs(At.s.Dot(pt, At.s.Up())) && (pt.z = 1e-13);
          const Lt = At.n.ar[1];
          return ht.addToRef(pt, Lt), At.c.LookAtLHToRef(ht, Lt, At.s.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(tt, pt) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, tt ?? this._viewMatrix, pt ?? []), this._projectionMatrix
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(kt[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Rt.H)()], ht = [(0, Rt.H)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], (0, Lt.h)(tt, null, pt, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: tt => "position" in tt,
            get: tt => tt.position
          },
          metadata: At
        }, null, mt), (0, Lt.h)(tt, null, ht, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: tt => "direction" in tt,
            get: tt => tt.direction
          },
          metadata: At
        }, null, mt), (0, Lt.h)(tt, null, Gt, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "shadowMinZ" in tt,
            get: tt => tt.shadowMinZ
          },
          metadata: At
        }, null, mt), (0, Lt.h)(tt, null, et, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "shadowMaxZ" in tt,
            get: tt => tt.shadowMaxZ
          },
          metadata: At
        }, null, mt), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt
    })()
  },
  57758: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(45318);
    class Rt extends Lt.d {
      constructor(tt, pt, ht, Rt, At) {
        let bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Gt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          kt = arguments.length > 9 ? arguments[9] : void 0,
          mt = arguments.length > 10 ? arguments[10] : void 0,
          Tt = arguments.length > 11 ? arguments[11] : void 0,
          Ot = arguments.length > 12 ? arguments[12] : void 0;
        super(null, At, !bt, Ut, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, kt), this.format = Rt, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== et || (Gt = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== et || (Gt = 1), this._texture = this._engine.createRawTexture(tt, pt, ht, Rt, bt, Ut, Gt, null, et, kt ?? 0, mt ?? !1, Ot), this.wrapU = Lt.d.CLAMP_ADDRESSMODE, this.wrapV = Lt.d.CLAMP_ADDRESSMODE, this._waitingForData = !!Tt && !tt)
      }
      update(tt) {
        this.updateMipLevel(tt, 0)
      }
      updateMipLevel(tt, pt) {
        this._getEngine().updateRawTexture(this._texture, tt, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, pt), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const tt = new Rt(null, this.getSize().width, this.getSize().height, this.format, this.bJ(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return tt._texture = this._texture, this._texture.incrementReferences(), tt
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 1, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 2, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 0, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 4, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 5, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(tt, pt, ht, Lt) {
        return new Rt(tt, pt, ht, 5, Lt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(tt, pt, ht, At) {
        let bt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lt.d.TRILINEAR_SAMPLINGMODE;
        return new Rt(tt, pt, ht, 6, At, bt, Ut, Gt, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(tt, pt, ht, At) {
        let bt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lt.d.TRILINEAR_SAMPLINGMODE;
        return new Rt(tt, pt, ht, 6, At, bt, Ut, Gt, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  57798: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt.e
    });
    var Lt = ht(45280);
    (0, Lt.g)()
  },
  57743: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt.b
    });
    var Lt = ht(45304);
    (0, Lt.e)()
  },
  45304: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      e: () => ft
    });
    var Lt, Rt, At = ht(41329),
      bt = ht(44980),
      Ut = ht(45242),
      Gt = ht(45308),
      et = ht(45120),
      kt = ht(45312),
      mt = ht(44716);
    class Tt extends Ut.b {
      _isShaderMaterial(tt) {
        return !!tt && "ShaderMaterial" === tt.getClassName()
      }
      constructor(tt) {
        let pt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Lt = arguments.length > 5 ? arguments[5] : void 0,
          Rt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 ? arguments[7] : void 0;
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, pt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lt, this.useVertexAlpha = Rt, this.color = new At.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, pt && (this.color = pt.color.clone(), this.alpha = pt.alpha, this.useVertexColor = pt.useVertexColor, this.useVertexAlpha = pt.useVertexAlpha), this.intersectionThreshold = .1;
        const Gt = {
          attributes: [bt.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Gt.defines.push("#define VERTEXALPHA") : Gt.needAlphaBlending = !1, this.useVertexColor ? (Gt.defines.push("#define VERTEXCOLOR"), Gt.attributes.push(bt.l.ColorKind)) : (Gt.uniforms.push("color"), this._color4 = new At.e), Ut) this.material = Ut;
        else {
          this.bJ().Vr().isWebGPU && !Tt.ForceGLSL && (this._shaderLanguage = 1), Gt.shaderLanguage = this._shaderLanguage, Gt.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([ht.e(710).then((() => ht(58710))), ht.e(716).then((() => ht(58713)))]) : await Promise.all([ht.e(692).then((() => ht(58721))), ht.e(698).then((() => ht(58723)))])
          };
          const tt = new kt.o("colorShader", this.bJ(), "color", Gt, !1);
          tt.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(tt)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(tt) {
        const pt = this.material;
        if (pt === tt) return;
        const ht = pt && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(tt), ht && pt?.dispose()
      }
      _setInternalMaterial(tt) {
        this._setMaterial(tt), this.material && (this.material.fillMode = et.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(tt) {}
      _bind(tt, pt) {
        if (!this._geometry) return this;
        const ht = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(pt, ht) : this._geometry._bind(pt, ht, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: tt,
            g: pt,
            b: ht
          } = this.color;
          this._color4.set(tt, pt, ht, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(tt, pt, ht) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Lt = this.bJ().Vr();
        return this._unIndexed ? Lt.drawArraysType(et.b.LineListDrawMode, tt.verticesStart, tt.verticesCount, ht) : Lt.drawElementsType(et.b.LineListDrawMode, tt.indexStart, tt.indexCount, ht), this
      }
      dispose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || pt) && this.material?.dispose(!1, !1, !0), super.dispose(tt)
      }
      clone(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (pt && void 0 === pt._addToSceneRootNodes) {
          const ht = pt;
          return ht.source = this, new Tt(tt, this.bJ(), ht.parent, ht.source, ht.doNotCloneChildren)
        }
        return new Tt(tt, this.bJ(), pt, this, ht)
      }
      createInstance(tt) {
        const pt = new Ot(tt, this);
        if (this.R6) {
          pt.R6 = {};
          for (const tt in this.R6) pt.R6[tt] = this.R6[tt]
        }
        return pt
      }
      serialize(tt) {
        super.serialize(tt), tt.color = this.color.bUt(), tt.alpha = this.alpha
      }
      static Parse(tt, pt) {
        const ht = new Tt(tt.name, pt);
        return ht.color = At.c.FromArray(tt.color), ht.alpha = tt.alpha, ht
      }
    }
    Tt.ForceGLSL = !1;
    class Ot extends Gt.c {
      constructor(tt, pt) {
        super(tt, pt), this.intersectionThreshold = pt.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let rt = !1;

    function ft() {
      rt || (rt = !0, Ut.b._LinesMeshParser = (tt, pt) => Tt.Parse(tt, pt))
    }(Lt = Tt.prototype).enableEdgesRendering ?? (Lt.enableEdgesRendering = (0, mt.j)("LinesMesh", "enableEdgesRendering")), (Rt = Ot.prototype).enableEdgesRendering ?? (Rt.enableEdgesRendering = (0, mt.j)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);