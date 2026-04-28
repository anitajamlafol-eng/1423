(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"propagateClick":false,"children":["this.MainViewer","this.Container_DAFE576A_D48C_023D_41E3_82402A860B7D"],"layout":"absolute","scrollBarColor":"#000000","hash": "889b61d5ab16dd568b35849ce6c9a26fedd5e6f6eb8a71e03b68b3039ebacc5f", "definitions": [{"propagateClick":false,"backgroundOpacity":0,"layout":"vertical","id":"Container_DAFE576A_D48C_023D_41E3_82402A860B7D","scrollBarColor":"#000000","left":"0%","minHeight":20,"minWidth":20,"verticalAlign":"middle","data":{"name":"Container"},"gap":10,"scrollBarMargin":2,"top":"0%","overflow":"scroll","width":"12.516%","height":"99.454%","class":"Container","children":["this.Container_DBD8C0B5_D48C_FE17_41C3_7ECC007A4000"]},{"vfov":180,"hfovMax":130,"hfov":360,"id":"panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C","frames":[{"class":"CubicPanoramaFrame","cube":{"levels":[{"height":4096,"url":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_0/{face}/0/{row}_{column}.webp","rowCount":8,"colCount":48,"tags":"ondemand","width":24576,"class":"TiledImageResourceLevel"},{"height":2048,"url":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_0/{face}/1/{row}_{column}.webp","rowCount":4,"colCount":24,"tags":"ondemand","width":12288,"class":"TiledImageResourceLevel"},{"height":1024,"url":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_0/{face}/2/{row}_{column}.webp","rowCount":2,"colCount":12,"tags":"ondemand","width":6144,"class":"TiledImageResourceLevel"},{"height":512,"url":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_0/{face}/3/{row}_{column}.webp","rowCount":1,"colCount":6,"tags":["ondemand","preload"],"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_t.webp"}],"data":{"label":"DJI_20260306130637_0003_D"},"class":"Panorama","label":trans('panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C.label'),"thumbnailUrl":"media/panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_t.webp"},{"id":"mainPlayList","items":["this.PanoramaPlayListItem_D875BF96_D4A5_0B03_41E0_B1F3CB67D5E5","this.PanoramaPlayListItem_D8759F96_D4A5_0B03_41B8_363019451B43","this.PanoramaPlayListItem_D8752F96_D4A5_0B03_41E8_F15A9A1D4005","this.PanoramaPlayListItem_D8750F96_D4A5_0B03_41D6_E628F37C56E5"],"class":"PlayList"},{"vfov":180,"hfovMax":130,"hfov":360,"id":"panorama_DFF67FB6_D484_0215_41E6_6AC746437704","frames":[{"class":"CubicPanoramaFrame","cube":{"levels":[{"height":4096,"url":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_0/{face}/0/{row}_{column}.webp","rowCount":8,"colCount":48,"tags":"ondemand","width":24576,"class":"TiledImageResourceLevel"},{"height":2048,"url":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_0/{face}/1/{row}_{column}.webp","rowCount":4,"colCount":24,"tags":"ondemand","width":12288,"class":"TiledImageResourceLevel"},{"height":1024,"url":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_0/{face}/2/{row}_{column}.webp","rowCount":2,"colCount":12,"tags":"ondemand","width":6144,"class":"TiledImageResourceLevel"},{"height":512,"url":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_0/{face}/3/{row}_{column}.webp","rowCount":1,"colCount":6,"tags":["ondemand","preload"],"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_t.webp"}],"data":{"label":"DJI_20260306130052_0002_D"},"class":"Panorama","label":trans('panorama_DFF67FB6_D484_0215_41E6_6AC746437704.label'),"thumbnailUrl":"media/panorama_DFF67FB6_D484_0215_41E6_6AC746437704_t.webp"},{"propagateClick":false,"backgroundOpacity":0,"layout":"vertical","id":"Container_DBD8C0B5_D48C_FE17_41C3_7ECC007A4000","scrollBarColor":"#000000","data":{"name":"Container"},"minHeight":20,"minWidth":20,"verticalAlign":"middle","gap":10,"scrollBarMargin":2,"overflow":"scroll","width":"100%","height":"37.473%","class":"Container","children":["this.Button_D839E359_D484_021F_41E1_5C34E0D6557F","this.Button_DAEAA5D6_D484_0615_41D7_070A49CB1000","this.Button_DAEF23DB_D484_0212_41E4_02216936D411","this.Button_DAE3727E_D484_0215_41E8_8CE121EC357B"]},{"arrowKeysAction":"translate","mouseControlMode":"drag_rotation","touchControlMode":"drag_rotation","aaEnabled":true,"class":"PanoramaPlayer","id":"MainViewerPanoramaPlayer","viewerArea":"this.MainViewer","displayPlaybackBar":true,"keepModel3DLoadedWithoutLocation":true},{"enterPointingToHorizon":true,"id":"panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_camera","initialSequence":"this.sequence_DF0978A4_D484_0E36_41C4_68B3BE9483DF","initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera"},{"toolTipPaddingLeft":6,"propagateClick":false,"toolTipPaddingBottom":4,"toolTipBorderColor":"#767676","playbackBarBackgroundOpacity":1,"playbackBarHeadWidth":6,"progressBorderRadius":2,"left":0,"subtitlesTop":0,"playbackBarProgressBorderSize":0,"progressBarBackgroundColor":["#3399FF"],"subtitlesBackgroundOpacity":0.2,"playbackBarBackgroundColorDirection":"vertical","playbackBarRight":0,"playbackBarProgressBorderRadius":0,"subtitlesTextShadowHorizontalLength":1,"subtitlesFontColor":"#FFFFFF","subtitlesTextShadowColor":"#000000","progressLeft":"33%","subtitlesBorderColor":"#FFFFFF","progressBackgroundColor":["#000000"],"data":{"name":"Main Viewer"},"playbackBarHeadShadowOpacity":0.7,"surfaceReticleSelectionColor":"#FFFFFF","toolTipBackgroundColor":"#F6F6F6","playbackBarProgressBackgroundColor":["#3399FF"],"vrPointerColor":"#FFFFFF","toolTipFontFamily":"Arial","subtitlesGap":0,"subtitlesBackgroundColor":"#000000","class":"ViewerArea","playbackBarHeadShadowBlurRadius":3,"playbackBarProgressBackgroundColorRatios":[0],"firstTransitionDuration":0,"progressBackgroundColorRatios":[0],"subtitlesBottom":50,"playbackBarHeadHeight":15,"playbackBarLeft":0,"subtitlesFontSize":"3vmin","playbackBarHeadShadowColor":"#000000","playbackBarBorderColor":"#FFFFFF","subtitlesFontFamily":"Arial","progressRight":"33%","playbackBarProgressBorderColor":"#000000","playbackBarHeadBackgroundColorRatios":[0,1],"id":"MainViewer","progressBarBackgroundColorDirection":"horizontal","progressOpacity":0.7,"progressBottom":10,"playbackBarHeadBorderSize":0,"progressBarBorderColor":"#000000","minHeight":50,"progressBarBackgroundColorRatios":[0],"minWidth":100,"progressHeight":2,"playbackBarHeadShadow":true,"toolTipTextShadowColor":"#000000","surfaceReticleColor":"#FFFFFF","toolTipPaddingTop":4,"toolTipFontSize":"1.11vmin","playbackBarHeadBackgroundColor":["#111111","#666666"],"toolTipShadowColor":"#333138","progressBorderSize":0,"progressBarBorderRadius":2,"top":0,"playbackBarBottom":5,"playbackBarHeadBorderColor":"#000000","playbackBarBorderRadius":0,"playbackBarBorderSize":0,"width":"100%","vrPointerSelectionTime":2000,"playbackBarBackgroundColor":["#FFFFFF"],"playbackBarHeadBorderRadius":0,"vrPointerSelectionColor":"#FF6600","progressBarBorderSize":0,"height":"100%","toolTipFontColor":"#606060","toolTipPaddingRight":6,"subtitlesTextShadowOpacity":1,"playbackBarHeight":10,"vrThumbstickRotationStep":20,"progressBorderColor":"#000000","subtitlesTextShadowVerticalLength":1},{"vfov":180,"hfovMax":130,"hfov":360,"id":"panorama_D8407654_D484_0215_41B0_1C03D681F09C","frames":[{"class":"CubicPanoramaFrame","cube":{"levels":[{"height":4096,"url":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_0/{face}/0/{row}_{column}.webp","rowCount":8,"colCount":48,"tags":"ondemand","width":24576,"class":"TiledImageResourceLevel"},{"height":2048,"url":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_0/{face}/1/{row}_{column}.webp","rowCount":4,"colCount":24,"tags":"ondemand","width":12288,"class":"TiledImageResourceLevel"},{"height":1024,"url":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_0/{face}/2/{row}_{column}.webp","rowCount":2,"colCount":12,"tags":"ondemand","width":6144,"class":"TiledImageResourceLevel"},{"height":512,"url":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_0/{face}/3/{row}_{column}.webp","rowCount":1,"colCount":6,"tags":["ondemand","preload"],"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_t.webp"}],"data":{"label":"DJI_20260306130814_0004_D"},"class":"Panorama","label":trans('panorama_D8407654_D484_0215_41B0_1C03D681F09C.label'),"thumbnailUrl":"media/panorama_D8407654_D484_0215_41B0_1C03D681F09C_t.webp"},{"enterPointingToHorizon":true,"id":"panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_camera","initialSequence":"this.sequence_DF0EB8A4_D484_0E36_41BD_68A7A4672895","initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera"},{"layout":"horizontal","paddingTop":0,"rollOverBackgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","iconWidth":0,"buttonGroup":"Photo","paddingBottom":0,"fontColor":"#000000","backgroundColor":["#FFFFFF"],"fontSize":14,"data":{"name":"Button house info"},"id":"Button_D839E359_D484_021F_41E1_5C34E0D6557F","fontFamily":"Cinzel Bold","pressedBackgroundOpacity":1,"minHeight":1,"verticalAlign":"middle","tabIndex":0,"fontWeight":"bold","rollOverBackgroundColor":["#000000"],"minWidth":1,"rollOverBackgroundOpacity":1,"rollOverFontColor":"#FFFFFF","rollOverShadow":false,"mode":"toggle","pressedBackgroundColorRatios":[0],"width":130,"height":40,"pressedBackgroundColor":["#000000"],"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_D875BF96_D4A5_0B03_41E0_B1F3CB67D5E5, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 0)","class":"Button","horizontalAlign":"center","label":trans('Button_D839E359_D484_021F_41E1_5C34E0D6557F.label'),"backgroundColorRatios":[0],"paddingRight":0,"iconHeight":0},{"layout":"horizontal","paddingTop":0,"rollOverBackgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","iconWidth":0,"buttonGroup":"Photo","paddingBottom":0,"fontColor":"#000000","backgroundColor":["#FFFFFF"],"fontSize":14,"data":{"name":"Button house info"},"id":"Button_DAEAA5D6_D484_0615_41D7_070A49CB1000","fontFamily":"Cinzel Bold","pressedBackgroundOpacity":1,"minHeight":1,"verticalAlign":"middle","tabIndex":0,"fontWeight":"bold","rollOverBackgroundColor":["#333333"],"minWidth":1,"rollOverBackgroundOpacity":1,"rollOverFontColor":"#666666","rollOverShadow":false,"mode":"toggle","pressedBackgroundColorRatios":[0],"width":130,"height":40,"pressedBackgroundColor":["#000000"],"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_D8759F96_D4A5_0B03_41B8_363019451B43, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 1)","class":"Button","horizontalAlign":"center","label":trans('Button_DAEAA5D6_D484_0615_41D7_070A49CB1000.label'),"backgroundColorRatios":[0],"paddingRight":0,"iconHeight":0},{"layout":"horizontal","paddingTop":0,"rollOverBackgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","iconWidth":0,"buttonGroup":"Photo","paddingBottom":0,"fontColor":"#000000","backgroundColor":["#FFFFFF"],"fontSize":14,"data":{"name":"Button house info"},"id":"Button_DAE3727E_D484_0215_41E8_8CE121EC357B","fontFamily":"Cinzel Bold","pressedBackgroundOpacity":1,"minHeight":1,"verticalAlign":"middle","tabIndex":0,"fontWeight":"bold","gap":6,"rollOverBackgroundColor":["#000000"],"minWidth":1,"rollOverBackgroundOpacity":1,"rollOverFontColor":"#FFFFFF","rollOverShadow":false,"mode":"toggle","pressedBackgroundColorRatios":[0],"width":130,"height":40,"pressedBackgroundColor":["#000000"],"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_D8750F96_D4A5_0B03_41D6_E628F37C56E5, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 3)","class":"Button","horizontalAlign":"center","label":trans('Button_DAE3727E_D484_0215_41E8_8CE121EC357B.label'),"backgroundColorRatios":[0],"paddingRight":0,"iconHeight":0},{"enterPointingToHorizon":true,"id":"panorama_DFF67FB6_D484_0215_41E6_6AC746437704_camera","initialSequence":"this.sequence_DF0958A4_D484_0E36_41B0_DDF14EDFCE46","initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera"},{"layout":"horizontal","paddingTop":0,"rollOverBackgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","iconWidth":0,"buttonGroup":"Photo","paddingBottom":0,"fontColor":"#000000","backgroundColor":["#FFFFFF"],"fontSize":14,"data":{"name":"Button house info"},"id":"Button_DAEF23DB_D484_0212_41E4_02216936D411","fontFamily":"Cinzel Bold","pressedBackgroundOpacity":1,"minHeight":1,"verticalAlign":"middle","tabIndex":0,"fontWeight":"bold","rollOverBackgroundColor":["#000000"],"minWidth":1,"rollOverBackgroundOpacity":1,"rollOverFontColor":"#FFFFFF","rollOverShadow":false,"mode":"toggle","pressedBackgroundColorRatios":[0],"width":130,"height":40,"pressedBackgroundColor":["#000000"],"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_D8752F96_D4A5_0B03_41E8_F15A9A1D4005, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 2)","class":"Button","horizontalAlign":"center","label":trans('Button_DAEF23DB_D484_0212_41E4_02216936D411.label'),"backgroundColorRatios":[0],"paddingRight":0,"iconHeight":0},{"vfov":180,"hfovMax":130,"hfov":360,"id":"panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8","frames":[{"class":"CubicPanoramaFrame","cube":{"levels":[{"height":4096,"url":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_0/{face}/0/{row}_{column}.webp","rowCount":8,"colCount":48,"tags":"ondemand","width":24576,"class":"TiledImageResourceLevel"},{"height":2048,"url":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_0/{face}/1/{row}_{column}.webp","rowCount":4,"colCount":24,"tags":"ondemand","width":12288,"class":"TiledImageResourceLevel"},{"height":1024,"url":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_0/{face}/2/{row}_{column}.webp","rowCount":2,"colCount":12,"tags":"ondemand","width":6144,"class":"TiledImageResourceLevel"},{"height":512,"url":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_0/{face}/3/{row}_{column}.webp","rowCount":1,"colCount":6,"tags":["ondemand","preload"],"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_t.webp"}],"data":{"label":"DJI_20260306125804_0001_D"},"class":"Panorama","label":trans('panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8.label'),"thumbnailUrl":"media/panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_t.webp"},{"enterPointingToHorizon":true,"id":"panorama_D8407654_D484_0215_41B0_1C03D681F09C_camera","initialSequence":"this.sequence_DF0DD8A3_D484_0E32_41BF_779CC30A5C76","initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera"},{"camera":"this.panorama_D8407654_D484_0215_41B0_1C03D681F09C_camera","media":"this.panorama_D8407654_D484_0215_41B0_1C03D681F09C","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_D875BF96_D4A5_0B03_41E0_B1F3CB67D5E5","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C_camera","media":"this.panorama_DFF0431E_D484_0215_41B0_ACA892E09F7C","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_D8759F96_D4A5_0B03_41B8_363019451B43","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 2)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_DFF67FB6_D484_0215_41E6_6AC746437704_camera","media":"this.panorama_DFF67FB6_D484_0215_41E6_6AC746437704","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_D8752F96_D4A5_0B03_41E8_F15A9A1D4005","begin":"this.setEndToItemIndex(this.mainPlayList, 2, 3)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8_camera","media":"this.panorama_DFF60C26_D484_0635_419C_0F2AB5FBF5E8","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_D8750F96_D4A5_0B03_41D6_E628F37C56E5","begin":"this.setEndToItemIndex(this.mainPlayList, 3, 0)","class":"PanoramaPlayListItem"},{"movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"id":"sequence_DF0978A4_D484_0E36_41C4_68B3BE9483DF","class":"PanoramaCameraSequence"},{"movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"id":"sequence_DF0EB8A4_D484_0E36_41BD_68A7A4672895","class":"PanoramaCameraSequence"},{"movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"id":"sequence_DF0958A4_D484_0E36_41B0_DDF14EDFCE46","class":"PanoramaCameraSequence"},{"movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}],"id":"sequence_DF0DD8A3_D484_0E32_41BF_779CC30A5C76","class":"PanoramaCameraSequence"}],"start":"this.init()","data":{"history":{},"locales":{"en":"locale/en.txt"},"defaultLocale":"en","textToSpeechConfig":{"pitch":1,"speechOnInfoWindow":false,"rate":1,"speechOnQuizQuestion":false,"speechOnTooltip":false,"stopBackgroundAudio":false,"volume":1},"displayTooltipInTouchScreens":true,"name":"Player1021"},"backgroundColor":["#FFFFFF"],"id":"rootPlayer","watermark":false,"minHeight":0,"minWidth":0,"gap":10,"scrollBarMargin":2,"defaultMenu":["fullscreen","mute","rotation"],"width":"100%","height":"100%","class":"Player","scripts":{"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"setValue":TDV.Tour.Script.setValue,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"getKey":TDV.Tour.Script.getKey,"unregisterKey":TDV.Tour.Script.unregisterKey,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"clone":TDV.Tour.Script.clone,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"quizFinish":TDV.Tour.Script.quizFinish,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"initQuiz":TDV.Tour.Script.initQuiz,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"toggleVR":TDV.Tour.Script.toggleVR,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"shareSocial":TDV.Tour.Script.shareSocial,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"isPanorama":TDV.Tour.Script.isPanorama,"openLink":TDV.Tour.Script.openLink,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"disableVR":TDV.Tour.Script.disableVR,"getPixels":TDV.Tour.Script.getPixels,"showWindow":TDV.Tour.Script.showWindow,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"mixObject":TDV.Tour.Script.mixObject,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"translate":TDV.Tour.Script.translate,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"enableVR":TDV.Tour.Script.enableVR,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"executeJS":TDV.Tour.Script.executeJS,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"existsKey":TDV.Tour.Script.existsKey,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"playAudioList":TDV.Tour.Script.playAudioList,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"cloneBindings":TDV.Tour.Script.cloneBindings,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"init":TDV.Tour.Script.init,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"startMeasurement":TDV.Tour.Script.startMeasurement,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"getOverlays":TDV.Tour.Script.getOverlays,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"downloadFile":TDV.Tour.Script.downloadFile,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"resumePlayers":TDV.Tour.Script.resumePlayers,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"createTween":TDV.Tour.Script.createTween,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"showPopupImage":TDV.Tour.Script.showPopupImage,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"quizShowScore":TDV.Tour.Script.quizShowScore,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"getMainViewer":TDV.Tour.Script.getMainViewer,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"initAnalytics":TDV.Tour.Script.initAnalytics,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"historyGoBack":TDV.Tour.Script.historyGoBack,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"quizStart":TDV.Tour.Script.quizStart,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"registerKey":TDV.Tour.Script.registerKey,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"historyGoForward":TDV.Tour.Script.historyGoForward,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"getComponentByName":TDV.Tour.Script.getComponentByName,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"textToSpeech":TDV.Tour.Script.textToSpeech,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"setLocale":TDV.Tour.Script.setLocale,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"getMediaByName":TDV.Tour.Script.getMediaByName,"setMapLocation":TDV.Tour.Script.setMapLocation,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement},"backgroundColorRatios":[0]};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.36, Tue Apr 28 2026
//