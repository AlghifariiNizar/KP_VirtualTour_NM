(function(){
    var script = {
 "mouseWheelEnabled": true,
 "start": "this.init(); this.visibleComponentsIfPlayerFlagEnabled([this.Button_485BFF41_598E_3DB2_41A9_33F36E014467], 'gyroscopeAvailable'); this.syncPlaylists([this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist,this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist,this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist,this.mainPlayList]); if(!this.get('fullscreenAvailable')) { [this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A].forEach(function(component) { component.set('visible', false); }) }",
 "scrollBarWidth": 10,
 "id": "rootPlayer",
 "mobileMipmappingEnabled": false,
 "vrPolyfillScale": 0.5,
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "backgroundPreloadEnabled": true,
 "children": [
  "this.MainViewer",
  "this.Container_0C5F33A8_3BA0_A6FF_41C3_2A6652E2CE94",
  "this.Label_0C5F13A8_3BA0_A6FF_41BD_E3D21CFCE151",
  "this.Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
  "this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4",
  "this.Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
  "this.Container_062AB830_1140_E215_41AF_6C9D65345420",
  "this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
  "this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
  "this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
  "this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
  "this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "desktopMipmappingEnabled": false,
 "minHeight": 20,
 "scripts": {
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "getKey": function(key){  return window[key]; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "unregisterKey": function(key){  delete window[key]; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "existsKey": function(key){  return key in window; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "registerKey": function(key, value){  window[key] = value; }
 },
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "buttonToggleFullscreen": "this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 20,
 "defaultVRPointer": "laser",
 "horizontalAlign": "left",
 "downloadEnabled": false,
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingTop": 0,
 "buttonToggleMute": "this.Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
 "shadow": false,
 "paddingBottom": 0,
 "borderRadius": 0,
 "class": "Player",
 "data": {
  "name": "Player468"
 },
 "overflow": "visible",
 "definitions": [{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -76.39,
   "backwardYaw": 94.84,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -75.9,
   "backwardYaw": 94.84,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -1.89,
   "backwardYaw": 80.77,
   "distance": 1,
   "panorama": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -0.12,
   "backwardYaw": 80.77,
   "distance": 1,
   "panorama": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23C076C_A205_1804_41D2_538D3D707E06",
 "thumbnailUrl": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_t.jpg",
 "label": "Gerbang Kampus 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_83C29568_A20B_780D_41C8_A3D17D4B1ED6",
  "this.overlay_83D96A4C_A20B_E804_41D7_F644C5B5D157",
  "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06_tcap0",
  "this.overlay_FA38878B_E7A9_CC24_41E7_B6512C7720F2",
  "this.overlay_FA4B80DE_E796_45DC_41C0_4194F1757CE3"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -94.97,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E975B19D_FEC9_A307_41EC_9E35C3A8C9E6"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -171.43,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB157060_FEC9_A13C_41B6_AFF9EC19AD3A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -151.74,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA1EBFA6_FEC9_BF05_41E4_622EA6F8D1AA"
},
{
 "class": "PlayList",
 "items": [
  {
   "class": "PanoramaPlayListItem",
   "end": "if(this.existsKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')){ if(this.getKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')) { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false); } else { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false, -1, this.effect_E94A319D_FEC9_A307_41E8_341E8DC0E95D, 'hideEffect', false); } }; this.unregisterKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')",
   "camera": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_camera",
   "begin": "this.registerKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD', this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD.get('visible')); this.setEndToItemIndex(this.mainPlayList, 0, 1); this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false); this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false)",
   "media": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true)"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "media": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "media": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "media": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "media": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "media": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "media": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "media": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "media": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "media": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "media": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "media": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "media": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "media": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "media": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "media": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "media": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "media": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "media": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "media": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "media": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
   "media": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 23)",
   "media": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415637_A205_1803_41E3_3257383F7728_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 23, 24)",
   "media": "this.panorama_B2415637_A205_1803_41E3_3257383F7728",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 24, 25)",
   "media": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 25, 26)",
   "media": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "end": "this.trigger('tourEnded')",
   "camera": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 26, 0)",
   "media": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E",
   "player": "this.MainViewerPanoramaPlayer"
  }
 ],
 "id": "mainPlayList"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -71.29,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9BFA147_FEC9_A303_41AF_244ACA27B0D6"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -151.74,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBEA5FAE_FEC9_BF05_41E5_E62C48E2796B"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_camera"
},
{
 "class": "Photo",
 "duration": 5000,
 "id": "photo_F2F5F658_EE31_1B4B_41C0_B7EF4C530D14",
 "thumbnailUrl": "media/photo_F2F5F658_EE31_1B4B_41C0_B7EF4C530D14_t.jpg",
 "width": 1560,
 "label": "foto 4",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_F2F5F658_EE31_1B4B_41C0_B7EF4C530D14.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1560
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2415637_A205_1803_41E3_3257383F7728_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_camera"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -93.2,
   "backwardYaw": -72.43,
   "distance": 1,
   "panorama": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -91.71,
   "backwardYaw": -72.43,
   "distance": 1,
   "panorama": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B244E9DE_A207_2804_41CB_B4E326521BEB",
 "thumbnailUrl": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_t.jpg",
 "label": "RPS Multimedia",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_87672E3F_A20B_2804_418A_1F2DE43A43EB",
  "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_tcap0",
  "this.overlay_C5E8E561_E79E_4CE7_41E0_68C8CEEAC254",
  "this.overlay_C5CBE68B_E79E_4C24_41B3_051DA8A5E7BC",
  "this.overlay_D32CFE46_F933_3C24_41D9_4BAC25D98379"
 ]
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -40.36,
   "backwardYaw": 161.63,
   "distance": 1,
   "panorama": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -37.13,
   "backwardYaw": 161.63,
   "distance": 1,
   "panorama": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 108.71,
   "backwardYaw": 179.75,
   "distance": 1,
   "panorama": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 110.71,
   "backwardYaw": 179.75,
   "distance": 1,
   "panorama": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C",
 "thumbnailUrl": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_t.jpg",
 "label": "Lapangan Belakang",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BDF3D024_A27B_1804_41D3_1AF991436E54",
  "this.overlay_BD1667D9_A27B_180F_41D1_803B54372B73",
  "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_tcap0",
  "this.overlay_C1B9AA4D_E7A9_C43C_41CC_F3316C4DAB73",
  "this.overlay_C2E2014C_E7AA_C43C_41CB_7A6F8E415521"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 179.22,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9EA7E45_FEC9_A107_41D7_FB95B6FEA794"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -42.79,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E80050F2_FEC9_A11D_41E9_DCC8523B64FF"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -94.08,
   "backwardYaw": -21.81,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -92.3,
   "backwardYaw": -21.81,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23F8790_A207_381C_418A_3897B760D4B0",
 "thumbnailUrl": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_t.jpg",
 "label": "Labkom",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8518657C_A205_7804_41E2_D62A12D87ECE",
  "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0_tcap0",
  "this.overlay_C5818F2B_E79A_5C64_41CB_9B3071654C7C"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -114.52,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E94C0EA8_FEC9_A10C_41D0_8EF1D4573038"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 139.64,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB403CF9_FEC9_A10C_41E6_59D24B3F9492"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 107.57,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB952010_FEC9_A11C_41CB_4A411F0513EB"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 1.76,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9F42E57_FEC9_A103_41D2_E83698923E5C"
},
{
 "class": "PhotoAlbum",
 "label": "Photo Album logo smk 1280x720 3",
 "id": "album_FFA408F7_E079_3AC1_41E3_AFC59AAE56DF",
 "thumbnailUrl": "media/album_FFA408F7_E079_3AC1_41E3_AFC59AAE56DF_t.png",
 "playList": "this.album_FFA408F7_E079_3AC1_41E3_AFC59AAE56DF_AlbumPlayList"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 48.73,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EAB15F0C_FEC9_BF05_41C7_5C47A6CA3205"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -86.68,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBC60FD1_FEC9_BF1F_41EE_27953DCE9A83"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -10.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB988007_FEC9_A104_41E3_FFF2C7DBCDEE"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 94.58,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8F86D48_FEC9_A30D_41DC_8F152A364A2C"
},
{
 "gyroscopeEnabled": true,
 "class": "PanoramaPlayer",
 "buttonToggleHotspots": "this.Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
 "viewerArea": "this.MainViewer",
 "touchControlMode": "drag_rotation",
 "id": "MainViewerPanoramaPlayer",
 "gyroscopeVerticalDraggingEnabled": true,
 "displayPlaybackBar": true,
 "buttonToggleGyroscope": "this.Button_485BFF41_598E_3DB2_41A9_33F36E014467",
 "mouseControlMode": "drag_acceleration"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 85.92,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8D23084_FEC9_A104_41E8_9EB0B4D4B4EC"
},
{
 "class": "FadeInEffect",
 "duration": 1000,
 "id": "effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509",
 "easing": "cubic_in_out"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 84.65,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E84470CD_FEC9_A107_41E4_7D16A4FFE38C"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2408419_A205_380C_41DE_2316E8BCC36C_camera"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 15.75,
   "backwardYaw": 137.21,
   "distance": 1,
   "panorama": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 16.76,
   "backwardYaw": 137.21,
   "distance": 1,
   "panorama": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -169.77,
   "backwardYaw": -88.61,
   "distance": 1,
   "panorama": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2462116_A207_3804_41DC_0D486FEED24E",
 "thumbnailUrl": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_t.jpg",
 "label": "Koridor Atas 3",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BE1FDB56_A21D_2804_41D0_2ACA16075ADA",
  "this.overlay_BED6064F_A21D_7803_41C8_5C66862E5F09",
  "this.overlay_BF257672_A27B_181C_41D9_F3369ACCE1AA",
  "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E_tcap0",
  "this.overlay_C57CA241_E7EA_C424_41D5_C449CE531926",
  "this.overlay_C58BB9B1_E7EA_4467_41E6_FC8A6D0BD5C5",
  "this.overlay_C38CF098_E7EB_C424_41D6_4DCA14ADF956",
  "this.overlay_FF324CA6_EE31_126C_41EC_029F6461969D",
  "this.overlay_FFA3FDCC_EE31_F223_41D1_BDBE77064B90"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -66.32,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8A69D8C_FEC9_A305_41E3_483460E87B12"
},
{
 "class": "FadeOutEffect",
 "duration": 3000,
 "id": "effect_F4251088_EE51_77CB_41D9_00A7D0FF8616",
 "easing": "linear"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -164.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9624E97_FEC9_A104_41EF_B74B63E53B99"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 166.94,
   "backwardYaw": -12.89,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 168.86,
   "backwardYaw": -12.89,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -95.04,
   "backwardYaw": 85.03,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23CE99D_A207_6804_41CE_B029CBD3C053",
 "thumbnailUrl": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_t.jpg",
 "label": "Lapangan Upacara",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_tcap0",
  "this.overlay_C23AD9B6_E7AE_446D_41E4_EA023D1DFE96",
  "this.overlay_C59E7CC5_E7AA_3C2F_41C4_3F35F78DDB8B",
  "this.overlay_CFE0097B_EED1_094D_41E0_33676C8E5642",
  "this.overlay_CC8BD61F_EEEF_1AC5_41E1_8CCAD1F741E7",
  "this.overlay_CC939879_EEF1_174D_41E5_E67355DE4E32",
  "this.overlay_CC0B703F_EEF1_16C5_41E4_AC4D71F72B2F",
  "this.overlay_EFF03033_F8F5_247D_41D1_E0F83772AB50",
  "this.overlay_E0B6F48B_F8F5_2C2D_41DB_AD8335CF8E86"
 ]
},
{
 "class": "Photo",
 "duration": 5000,
 "id": "photo_F2F35797_EE31_19C5_41DC_AB21682D01DA",
 "thumbnailUrl": "media/photo_F2F35797_EE31_19C5_41DC_AB21682D01DA_t.jpg",
 "width": 1600,
 "label": "foto 1",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_F2F35797_EE31_19C5_41DC_AB21682D01DA.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 720
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 107.57,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB64C019_FEC9_A10C_41D5_91ECC1CF12F3"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -99.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA34AF94_FEC9_BF05_41BC_49201526C777"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -156.16,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E95C8EB1_FEC9_A11C_41D6_718DFE6113C0"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 86.8,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB081D1C_FEC9_A304_41BF_2DC82D849A56"
},
{
 "class": "Photo",
 "duration": 5000,
 "id": "photo_F2DFE52C_EE31_1ECB_41C3_E944D663C8BE",
 "thumbnailUrl": "media/photo_F2DFE52C_EE31_1ECB_41C3_E944D663C8BE_t.jpg",
 "width": 1600,
 "label": "foto 3",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_F2DFE52C_EE31_1ECB_41C3_E944D663C8BE.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1200
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 96.77,
   "backwardYaw": 53.97,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 98.41,
   "backwardYaw": 53.97,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2415637_A205_1803_41E3_3257383F7728",
 "thumbnailUrl": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_t.jpg",
 "label": "Koridor 2 Kampus 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_84F96453_A207_381C_41E1_8BB12CA67B12",
  "this.panorama_B2415637_A205_1803_41E3_3257383F7728_tcap0",
  "this.overlay_F8B58A3A_E7EE_4464_41BA_229DE754E384",
  "this.overlay_FA372CB6_EE71_0FC4_41D2_5640039168F3",
  "this.overlay_FA92FBC2_EE71_09BF_41EA_8A8E3AA93E2E",
  "this.overlay_FB5380A2_EE77_37FE_41C8_68220920954B",
  "this.overlay_F8A03717_EE77_1AC5_41CC_5BE46DC9BBA4"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 10.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9806E85_FEC9_A104_41EF_DC6700681ECD"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 176.94,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9D63E69_FEC9_A10C_41C7_331FBF65631D"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -126.03,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E81BCE3D_FEC9_A107_41C0_F7EC584934B5"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -175.5,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBA83FE3_FEC9_BF03_41E3_470F386DCE0F"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 103.61,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA639F4C_FEC9_BF04_41E8_FFF4E0887B70"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -1.5,
   "backwardYaw": 172.92,
   "distance": 1,
   "panorama": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 0.59,
   "backwardYaw": 172.92,
   "distance": 1,
   "panorama": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -85.42,
   "backwardYaw": -160.66,
   "distance": 1,
   "panorama": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -83.51,
   "backwardYaw": -160.66,
   "distance": 1,
   "panorama": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 85.03,
   "backwardYaw": -95.04,
   "distance": 1,
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 83.46,
   "backwardYaw": -95.04,
   "distance": 1,
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 169.75,
   "backwardYaw": 8.57,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 173.21,
   "backwardYaw": 8.57,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE",
 "thumbnailUrl": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_t.jpg",
 "label": "Koridor 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_B585428E_A20D_1804_41A2_AEFE25BAA94F",
  "this.overlay_BAA12A0A_A20D_680C_41E2_CF3FBF89BC78",
  "this.overlay_BD483D08_A20B_E80C_41E1_95E54F87F0CC",
  "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_tcap0",
  "this.overlay_F960A755_E7EE_4C2C_41E3_B4282C3045DD",
  "this.overlay_C792D79E_E7EE_4C5D_41DD_1AE67B480EA2",
  "this.overlay_C6B62711_E7EA_4C24_41E9_3815E8CA3945",
  "this.overlay_EE4CE8AC_F8F7_2464_41E2_009CCD2B6ACC",
  "this.overlay_EE9F32F7_F8F6_E5E5_41DF_CDC791D0FCEC"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -99.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA023F9D_FEC9_BF07_41D2_28A197DA5483"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2462116_A207_3804_41DC_0D486FEED24E_camera"
},
{
 "class": "PlayList",
 "items": [
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 0, 1)",
   "media": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 1, 2)",
   "media": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 2, 3)",
   "media": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415637_A205_1803_41E3_3257383F7728_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 3, 4)",
   "media": "this.panorama_B2415637_A205_1803_41E3_3257383F7728",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 4, 5)",
   "media": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 5, 6)",
   "media": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist, 6, 0)",
   "media": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E",
   "player": "this.MainViewerPanoramaPlayer"
  }
 ],
 "id": "DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -13.06,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBFC4FC0_FEC9_BF7D_41E9_0B2BFF7F2669"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 84.96,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB3EE046_FEC9_A105_41D7_944BDCBC916C"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -146.68,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8628DD7_FEC9_A304_41E8_B6D88D5A8AC9"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B306B14E_A205_1804_41E1_5A99D337EB63_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -66.32,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8B12DA1_FEC9_A33C_41CA_0CAE960127F2"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -83.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8E44069_FEC9_A10C_41D2_6C6BEC9A67A9"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E89940A8_FEC9_A10C_41EC_282FAF25AA74"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 84.65,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E87420C4_FEC9_A105_41EB_2235D71C8626"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 158.19,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E86BF0B2_FEC9_A11C_41ED_5CE48D8E5C5B"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B248CF12_A205_281C_41D3_DA122CA9F306_camera"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 5.08,
   "backwardYaw": 23.84,
   "distance": 1,
   "panorama": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 6.66,
   "backwardYaw": 23.84,
   "distance": 1,
   "panorama": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -180,
   "backwardYaw": -131.27,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -179.39,
   "backwardYaw": -131.27,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 80.77,
   "backwardYaw": -1.89,
   "distance": 1,
   "panorama": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 82.65,
   "backwardYaw": -1.89,
   "distance": 1,
   "panorama": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B306B14E_A205_1804_41E1_5A99D337EB63",
 "thumbnailUrl": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_t.jpg",
 "label": "Depan Kampus 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_838072B8_A20D_380D_41DE_3400120438BF",
  "this.overlay_80DAD73E_A20D_1805_41D5_E0EA5F7888C7",
  "this.overlay_80D07CF9_A20F_280C_41E1_9D02090FB4AE",
  "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63_tcap0",
  "this.overlay_FD3A034F_E7AA_443C_41DB_15CAB0C40196",
  "this.overlay_FAE7E783_E7AB_CC24_41CB_BC8C024999FF",
  "this.overlay_FA2AC8D2_E7A9_C424_41BD_DFDEE5792D72"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 178.5,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E839EE2B_FEC9_A103_41D5_971674A0D0C1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 178.5,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E82FEE1B_FEC9_A103_41CF_B4C8D6DB5CD2"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 99.58,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9FD210D_FEC9_A307_41D2_E11F5E0BCD94"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -73.32,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA864F27_FEC9_BF04_41E9_AA72CB6053F7"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 86.8,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB186D25_FEC9_A304_41DE_D02D1ABAA903"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_camera"
},
{
 "class": "Video",
 "label": "Profil Sekolah",
 "scaleMode": "fit_inside",
 "thumbnailUrl": "media/video_F4B1DBAC_EE3F_09CB_41CA_059C4735DD5A_t.jpg",
 "width": 1280,
 "loop": false,
 "id": "video_F4B1DBAC_EE3F_09CB_41CA_059C4735DD5A",
 "height": 720,
 "video": {
  "width": 1280,
  "class": "VideoResource",
  "height": 720,
  "mp4Url": "media/video_F4B1DBAC_EE3F_09CB_41CA_059C4735DD5A.mp4"
 }
},
{
 "class": "FadeInEffect",
 "duration": 300,
 "id": "effect_C2609D2C_E7FE_3C7C_41DE_907CADFD7F15",
 "easing": "linear"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -7.2,
   "backwardYaw": 113.68,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -6.01,
   "backwardYaw": 113.68,
   "distance": 1,
   "panorama": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B24D4479_A207_180C_41D0_6032F439863E",
 "thumbnailUrl": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_t.jpg",
 "label": "RPS Otomotif",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_t.jpg",
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_856B04B4_A205_1804_41D1_D9282F874FA1",
  "this.panorama_B24D4479_A207_180C_41D0_6032F439863E_tcap0",
  "this.overlay_C2A66E8B_E79A_FC24_41BE_7A5C4282BCDF"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -7.08,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB714023_FEC9_A13C_41DC_8F3BF1C9BAC2"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -13.06,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBE01FB7_FEC9_BF03_41DE_B6D27EC72204"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 91.39,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E81080FA_FEC9_A10D_41ED_5E55BE721C99"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -4.34,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E84F2DF8_FEC9_A30D_41D6_9E2908077F9F"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -156.16,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EAB8AEFA_FEC9_A10D_41DA_BE0E4116984F"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 178.11,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA8B5F15_FEC9_BF07_41E0_B4594D8D7B8B"
},
{
 "class": "FadeOutEffect",
 "duration": 300,
 "id": "effect_C260FD2C_E7FE_3C7C_41EA_0CDC69C99569",
 "easing": "linear"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -174.92,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8EA0D2E_FEC9_A305_41AB_4F01E38EAABA"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B24AD804_A204_E804_41BA_A341C831882D_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 72.35,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBB22FF5_FEC9_BF04_41DF_EA964ECC1D72"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -175.5,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBD25FDA_FEC9_BF0D_41EA_935280B0A9B1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 48.73,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EABDEF03_FEC9_BF03_41DD_535B5B73D4DB"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -86.68,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBCBCFC9_FEC9_BF0F_41E8_7696B09C7E21"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 137.21,
   "backwardYaw": 15.75,
   "distance": 1,
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 138.36,
   "backwardYaw": 15.75,
   "distance": 1,
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8",
 "thumbnailUrl": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_t.jpg",
 "label": "Koridor Perpustakaan",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BE780AE7_A21B_2804_41CB_888F7DFCE2AB",
  "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_tcap0",
  "this.overlay_C5BF5866_E79B_C4ED_41E3_F2E6BE3AFD41",
  "this.overlay_C5BC0537_E79A_CC6C_41E3_32AE3C1146A4",
  "this.overlay_C58224F2_E79A_4DE4_41D4_C0A8208D8DAA",
  "this.overlay_C5885176_E79E_C4EC_41D9_FA3F546A523D",
  "this.overlay_F5399358_EE31_194A_41C7_4029F72CE04D"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 72.35,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EBA46FEC_FEC9_BF04_41DB_9028E1723D2A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -18.37,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA777F5E_FEC9_BF04_41DC_FCC807424DF1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 158.19,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E87A10BB_FEC9_A103_41E1_96FE4A1E2113"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 176.94,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9A65E72_FEC9_A11C_41ED_79421E8C02F0"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 14.29,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB2FCD0B_FEC9_A30C_41E9_DE767576AA47"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 144.4,
   "backwardYaw": -3.06,
   "distance": 1,
   "panorama": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 145.63,
   "backwardYaw": -3.06,
   "distance": 1,
   "panorama": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -88.61,
   "backwardYaw": -169.77,
   "distance": 1,
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -87.24,
   "backwardYaw": -169.77,
   "distance": 1,
   "panorama": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23FA49A_A207_180C_41C8_67F0ADE92773",
 "thumbnailUrl": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_t.jpg",
 "label": "Koridor Atas 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BF76D938_A21D_680C_41D3_C33A52E91760",
  "this.overlay_B8C9880D_A21F_2804_41CA_E8F8733C58CB",
  "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_tcap0",
  "this.overlay_C30886A6_E7EE_CC6C_41E8_9A8519144DA7",
  "this.overlay_C02E7BD0_E7EE_4424_41BC_FDC9B46BC083"
 ]
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -168.91,
   "backwardYaw": 4.5,
   "distance": 1,
   "panorama": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -167.97,
   "backwardYaw": 4.5,
   "distance": 1,
   "panorama": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 33.32,
   "backwardYaw": -107.65,
   "distance": 1,
   "panorama": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 33.85,
   "backwardYaw": -107.65,
   "distance": 1,
   "panorama": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 8.57,
   "backwardYaw": 169.75,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 9,
   "backwardYaw": 169.75,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2408419_A205_380C_41DE_2316E8BCC36C",
 "thumbnailUrl": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_t.jpg",
 "label": "Gerbang",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_B59E6C3A_A23F_280C_41E1_13B335FF1955",
  "this.overlay_B49E9DAA_A23C_E80C_41C5_D009F8C60C32",
  "this.overlay_BF40954D_A204_F807_41D3_3CCD6117F2B7",
  "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C_tcap0",
  "this.overlay_F9493667_E796_4CEB_41E7_E5F77621E3B8",
  "this.overlay_F8126633_E796_CC64_41E4_003C9C208AD4",
  "this.overlay_F9F32AF6_E796_45ED_41CF_CD0230218725"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -35.6,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E82670DF_FEC9_A103_41B7_F63CFEB1F8C1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E88EA09F_FEC9_A104_41EC_A9839B64E6F6"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B24D4479_A207_180C_41D0_6032F439863E_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 172.8,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8BDD095_FEC9_A104_41E3_4D858C9B36BB"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 19.34,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB2C003D_FEC9_A104_41C6_FF43BCF54EB4"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -95.35,
   "backwardYaw": 88.1,
   "distance": 1,
   "panorama": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -94.04,
   "backwardYaw": 88.1,
   "distance": 1,
   "panorama": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 175.66,
   "backwardYaw": 2.32,
   "distance": 1,
   "panorama": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F",
 "thumbnailUrl": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_t.jpg",
 "label": "Koridor 4",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BB69DFC4_A204_E804_41E3_C7C0BF8BEDA5",
  "this.overlay_FFBC3B97_E009_1F4F_41E6_3CB4040F831C",
  "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_tcap0",
  "this.overlay_F8A87CD1_E7FA_DC24_41C2_E78F85EC0985",
  "this.overlay_C763AAD1_E7FE_4427_41E3_C379DE8B3772",
  "this.overlay_F9FF86DA_E7FF_CC25_41C6_D9A58C022A55",
  "this.overlay_FE2B78F4_EE31_F3EC_41A8_2A5A09797AF7"
 ]
},
{
 "class": "PlayList",
 "items": [
  {
   "class": "PanoramaPlayListItem",
   "end": "if(this.existsKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')){ if(this.getKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')) { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false); } else { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false, -1, this.effect_E95141B0_FEC9_A31D_4156_37A121A95C08, 'hideEffect', false); } }; this.unregisterKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')",
   "camera": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_camera",
   "begin": "this.registerKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD', this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD.get('visible')); this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 0, 1); this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false); this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false)",
   "media": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true)"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 1, 2)",
   "media": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 2, 3)",
   "media": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 3, 4)",
   "media": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 4, 5)",
   "media": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 5, 6)",
   "media": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 6, 7)",
   "media": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 7, 8)",
   "media": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 8, 9)",
   "media": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 9, 10)",
   "media": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 10, 11)",
   "media": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 11, 12)",
   "media": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 12, 13)",
   "media": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 13, 14)",
   "media": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 14, 15)",
   "media": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 15, 16)",
   "media": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 16, 17)",
   "media": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 17, 18)",
   "media": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 18, 19)",
   "media": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 19, 20)",
   "media": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 20, 21)",
   "media": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 21, 22)",
   "media": "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 22, 23)",
   "media": "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415637_A205_1803_41E3_3257383F7728_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 23, 24)",
   "media": "this.panorama_B2415637_A205_1803_41E3_3257383F7728",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 24, 25)",
   "media": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 25, 26)",
   "media": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E_camera",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 26, 0)",
   "media": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E",
   "player": "this.MainViewerPanoramaPlayer"
  }
 ],
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist"
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.loopAlbum(this.playList_EBE62CAB_FEC9_A103_41CA_E47BCE5577A1, 0)",
   "class": "PhotoAlbumPlayListItem",
   "media": "this.album_FFA408F7_E079_3AC1_41E3_AFC59AAE56DF",
   "player": "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9CPhotoAlbumPlayer"
  }
 ],
 "id": "playList_EBE62CAB_FEC9_A103_41CA_E47BCE5577A1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 91.44,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8808DB0_FEC9_A31C_41CC_E0C029ADC170"
},
{
 "class": "FadeOutEffect",
 "duration": 1000,
 "id": "effect_E94A319D_FEC9_A307_41E8_341E8DC0E95D",
 "easing": "cubic_in_out"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 167.11,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E96B6179_FEC9_A30F_41E3_00E8837BCB38"
},
{
 "class": "FadeOutEffect",
 "duration": 1000,
 "id": "effect_E95141B0_FEC9_A31D_4156_37A121A95C08",
 "easing": "cubic_in_out"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -161.33,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E999016B_FEC9_A303_41C6_8A33651FB216"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 162.15,
   "backwardYaw": -0.78,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 163.54,
   "backwardYaw": -0.78,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 28.26,
   "backwardYaw": -178.24,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 28.25,
   "backwardYaw": -178.24,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178",
 "thumbnailUrl": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_t.jpg",
 "label": "Lobby",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BE70AA05_A205_6807_41CF_CD545B7F59E1",
  "this.overlay_8F6181EC_A205_F804_41E0_F3C780DF2734",
  "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_tcap0",
  "this.overlay_C256526B_E7A9_C4E4_41D7_83CFD8FF8513",
  "this.overlay_C23B6D27_E7AE_3C6B_41D4_3753A1AD8825",
  "this.overlay_C2FCE644_E7AE_CC2D_41C5_7373CACA2727",
  "this.overlay_C21E260F_E7AF_CC3C_41E7_48FE43D12BCB",
  "this.overlay_F750E6BA_EE57_1BCF_41C2_77ECCBC3C461",
  "this.overlay_F72E77FE_EE51_F947_4180_FE73B2FD1B30"
 ]
},
{
 "class": "MediaAudio",
 "audio": {
  "class": "AudioResource",
  "mp3Url": "media/audio_F9252A8B_E7F9_C43B_41E2_25758556796E.mp3",
  "oggUrl": "media/audio_F9252A8B_E7F9_C43B_41E2_25758556796E.ogg"
 },
 "autoplay": true,
 "id": "audio_F9252A8B_E7F9_C43B_41E2_25758556796E",
 "data": {
  "label": "new-notification-09-352705"
 }
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_camera"
},
{
 "class": "VideoPlayer",
 "viewerArea": "this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9E",
 "id": "ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9EVideoPlayer",
 "displayPlaybackBar": true,
 "buttonStop": "this.IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 167.11,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E97A2189_FEC9_A30F_41EE_33FF8C2E12F5"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 2.32,
   "backwardYaw": 175.66,
   "distance": 1,
   "panorama": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 0.23,
   "backwardYaw": 175.66,
   "distance": 1,
   "panorama": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 172.92,
   "backwardYaw": -1.5,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 172.08,
   "backwardYaw": -1.5,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B248CF12_A205_281C_41D3_DA122CA9F306",
 "thumbnailUrl": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_t.jpg",
 "label": "Koridor 3",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306_tcap0",
  "this.overlay_C708ECB3_E7EA_5C6B_41A9_8C3DB358396A",
  "this.overlay_F835EAF3_E7EA_C5E4_41DC_94134FC0FCE8",
  "this.overlay_F9C8BE2B_E7F6_7C64_41C8_49D91C25E5A3",
  "this.overlay_F9F82401_E7FA_4C24_41E8_73D152CB01D4",
  "this.overlay_F7A0DD56_EE51_0946_41D1_2E679082C97F",
  "this.overlay_F6C3BA20_EE51_0AFA_41D7_7B0926ED47F6"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 85.92,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8C1E07B_FEC9_A10C_41C2_C27D52C6911A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 94.58,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8CA4D56_FEC9_A305_41E4_304B8014F3A5"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -179.91,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8D7CD7D_FEC9_A307_41E3_4036698E2083"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -80.42,
   "backwardYaw": 106.68,
   "distance": 1,
   "panorama": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -80.06,
   "backwardYaw": 106.68,
   "distance": 1,
   "panorama": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -0.78,
   "backwardYaw": 162.15,
   "distance": 1,
   "panorama": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 0.09,
   "backwardYaw": 162.15,
   "distance": 1,
   "panorama": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 94.84,
   "backwardYaw": -76.39,
   "distance": 1,
   "panorama": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 95.21,
   "backwardYaw": -76.39,
   "distance": 1,
   "panorama": "this.panorama_B23C076C_A205_1804_41D2_538D3D707E06"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC",
 "thumbnailUrl": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_t.jpg",
 "label": "Depan Sekolah",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_B6583EC1_A21D_687C_41B3_41F06A05AA71",
  "this.overlay_836FDD7C_A205_E804_41A6_3EC2A7585207",
  "this.overlay_906748ED_A21D_6804_41C7_33343DD77563",
  "this.overlay_F1AEFACB_E4B6_4424_4194_3B3F2C05609E",
  "this.overlay_F2E680E6_E4BB_C5ED_41E3_32FF7732D059",
  "this.overlay_F1E64C00_E4BA_5C25_41E9_A3B7E2953E39",
  "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0"
 ]
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 53.97,
   "backwardYaw": 96.77,
   "distance": 1,
   "panorama": "this.panorama_B2415637_A205_1803_41E3_3257383F7728"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 56.06,
   "backwardYaw": 96.77,
   "distance": 1,
   "panorama": "this.panorama_B2415637_A205_1803_41E3_3257383F7728"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -21.81,
   "backwardYaw": -94.08,
   "distance": 1,
   "panorama": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -20.95,
   "backwardYaw": -94.08,
   "distance": 1,
   "panorama": "this.panorama_B23F8790_A207_381C_418A_3897B760D4B0"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 113.68,
   "backwardYaw": -7.2,
   "distance": 1,
   "panorama": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 115.39,
   "backwardYaw": -7.2,
   "distance": 1,
   "panorama": "this.panorama_B24D4479_A207_180C_41D0_6032F439863E"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -131.27,
   "backwardYaw": -180,
   "distance": 1,
   "panorama": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -129.95,
   "backwardYaw": -180,
   "distance": 1,
   "panorama": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B24ACD21_A205_683C_41E0_814E0FA9686B",
 "thumbnailUrl": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_t.jpg",
 "label": "Koridor 1 Kampus 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_86B3F3D6_A205_3805_41CE_3D79175BFE4E",
  "this.overlay_873902D4_A205_1804_41B1_F19845EAD1C4",
  "this.overlay_87E93EA1_A205_283C_41D4_D80DFA43A4BA",
  "this.overlay_919CA55E_A205_7804_41D3_D8AC14805511",
  "this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_tcap0",
  "this.overlay_F8164CEC_E796_5DFD_41B6_6A4EE730088D",
  "this.overlay_C6418E75_E796_3CEC_41AC_522464474459",
  "this.overlay_C4A41619_E797_CC24_41E5_938C2E7F42B0",
  "this.overlay_F9BB6ABF_E796_C45B_4191_96D04C3D29F7"
 ]
},
{
 "class": "PlayList",
 "items": [
  {
   "class": "PanoramaPlayListItem",
   "end": "if(this.existsKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')){ if(this.getKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')) { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false); } else { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false, -1, this.effect_E945D1A7_FEC9_A303_41E7_D89B18C13B01, 'hideEffect', false); } }; this.unregisterKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD')",
   "camera": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_camera",
   "begin": "this.registerKey('visibility_HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD', this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD.get('visible')); this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 0, 1); this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false); this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, -1, this.effect_F8E8B9B4_EE57_09DB_41DF_1421623D2509, 'showEffect', false)",
   "media": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC",
   "player": "this.MainViewerPanoramaPlayer",
   "start": "this.keepComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true)"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 1, 2)",
   "media": "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 2, 3)",
   "media": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 3, 4)",
   "media": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 4, 5)",
   "media": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 5, 6)",
   "media": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 6, 7)",
   "media": "this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 7, 8)",
   "media": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 8, 9)",
   "media": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 9, 10)",
   "media": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 10, 11)",
   "media": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 11, 12)",
   "media": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 12, 13)",
   "media": "this.panorama_B24AD804_A204_E804_41BA_A341C831882D",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 13, 14)",
   "media": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 14, 15)",
   "media": "this.panorama_B2462116_A207_3804_41DC_0D486FEED24E",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 15, 16)",
   "media": "this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8",
   "player": "this.MainViewerPanoramaPlayer"
  },
  {
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_camera",
   "begin": "this.setEndToItemIndex(this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist, 16, 0)",
   "media": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053",
   "player": "this.MainViewerPanoramaPlayer"
  }
 ],
 "id": "DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist"
},
{
 "class": "Photo",
 "duration": 5000,
 "id": "photo_F3F942E2_EE31_1B7E_41E5_7E4F9151B451",
 "thumbnailUrl": "media/photo_F3F942E2_EE31_1B7E_41E5_7E4F9151B451_t.jpg",
 "width": 4032,
 "label": "foto 2",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_F3F942E2_EE31_1B7E_41E5_7E4F9151B451.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 3024
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -164.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E990BE8E_FEC9_A104_41E5_C307942BD10A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -71.29,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9AD5138_FEC9_A30D_41EA_4FF6BC7D0A42"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -179.91,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8C59D6A_FEC9_A30D_41C7_17892000FBEE"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -91.9,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB62CCDF_FEC9_A104_41DA_745F2E370E53"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -0.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA574F79_FEC9_BF0C_41E7_E9B05DB83A6D"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -10.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB8F2FFE_FEC9_BF04_41E1_43C77171CA81"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -18.37,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA426F67_FEC9_BF04_41E0_4D7AC91D10B1"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -85.16,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA387F8B_FEC9_BF03_41CC_42517A017585"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 161.63,
   "backwardYaw": -40.36,
   "distance": 1,
   "panorama": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 161.86,
   "backwardYaw": -40.36,
   "distance": 1,
   "panorama": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 65.48,
   "backwardYaw": -165.71,
   "distance": 1,
   "panorama": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 66.03,
   "backwardYaw": -165.71,
   "distance": 1,
   "panorama": "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23F91E9_A207_F80F_41A6_480D6F52A706",
 "thumbnailUrl": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_t.jpg",
 "label": "Lapangan Belakang 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8225220E_A205_1804_41DE_9D68AB58BDF9",
  "this.overlay_82D29182_A205_18FC_41E0_3F3D7C72F4A1",
  "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_tcap0",
  "this.overlay_C25F7778_E796_4CE5_41CF_1773F7D45FF3",
  "this.overlay_C2921B4F_E796_C43C_41E6_85638395B69B",
  "this.overlay_C58ACC34_E796_DC6D_41E5_E6BB05A20A2B",
  "this.overlay_CF8B540D_EED1_1EC5_41C7_CAC0F9CE0359"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -146.68,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E87D6DE5_FEC9_A304_41D8_5D8C6DF3DF5C"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -160.66,
   "backwardYaw": -85.42,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -159.56,
   "backwardYaw": -85.42,
   "distance": 1,
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 18.67,
   "backwardYaw": 0.09,
   "distance": 1,
   "panorama": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 21.1,
   "backwardYaw": 0.09,
   "distance": 1,
   "panorama": "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2425D36_A207_6804_41D0_FBE91881AE20",
 "thumbnailUrl": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_t.jpg",
 "label": "Koridor Belakang",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BFE0DEAC_A27D_2805_41DB_71E51D6474D0",
  "this.overlay_BC4E621F_A27D_1804_41DD_587BD2558F14",
  "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20_tcap0",
  "this.overlay_C551CB9D_E79A_C45C_41D9_A72E1404D97A",
  "this.overlay_D155F009_F92F_642D_41D1_F4C72F4F2BD4"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B2425D36_A207_6804_41D0_FBE91881AE20_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 11.09,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9CD5116_FEC9_A305_41E5_1949520A088C"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 139.64,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB5C8D02_FEC9_A0FD_41E8_B7677F6CE0F5"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -72.43,
   "backwardYaw": -93.2,
   "distance": 1,
   "panorama": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -70.88,
   "backwardYaw": -93.2,
   "distance": 1,
   "panorama": "this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 23.84,
   "backwardYaw": 5.08,
   "distance": 1,
   "panorama": "this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F",
 "thumbnailUrl": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_t.jpg",
 "label": "Lapangan Kampus 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8109868C_A20D_3805_41D1_C119BFAF19DD",
  "this.overlay_8696B881_A20D_28FC_41DC_6B0A29F7FFAE",
  "this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_tcap0",
  "this.overlay_C26AE0FD_E7AA_45DC_41E8_22478E6D4DA5",
  "this.overlay_C386F0B5_E7AA_446F_4192_D4664EA20C51"
 ]
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 88.1,
   "backwardYaw": -95.35,
   "distance": 1,
   "panorama": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 89.47,
   "backwardYaw": -95.35,
   "distance": 1,
   "panorama": "this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -3.06,
   "backwardYaw": 144.4,
   "distance": 1,
   "panorama": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -0.58,
   "backwardYaw": 144.4,
   "distance": 1,
   "panorama": "this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B24AD804_A204_E804_41BA_A341C831882D",
 "thumbnailUrl": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_t.jpg",
 "label": "Koridor Atas 1",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_B86DEA7A_A21B_680C_41D8_74EC2348F3E4",
  "this.overlay_BEA62286_A27B_1805_41B8_823E08B81DA8",
  "this.panorama_B24AD804_A204_E804_41BA_A341C831882D_tcap0",
  "this.overlay_C49ADA83_E7EA_4424_41B1_6389FE9D3F17",
  "this.overlay_C4AF7431_E7E9_CC64_41E0_F98691FA630B",
  "this.overlay_FEE91720_EE3F_1E64_41D4_52D474E7229C",
  "this.overlay_FF27E27B_EE31_16E4_41EC_5D4B2B36E491",
  "this.overlay_F72D90C8_EE2F_374B_41EA_2DAAD5D4EEE2",
  "this.overlay_F7FA2990_EE2F_09DB_41EB_EA7C24DC328A",
  "this.overlay_F46A5105_EE31_36C5_41E7_6EB27D476C8D",
  "this.overlay_F545FCDE_EE33_0F46_41E8_264E6A94C094",
  "this.overlay_F76CCBC0_EE33_09BB_41C3_EA3E42DBB8E6",
  "this.overlay_F4513572_EE33_395F_41C2_3A16994587EE"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -91.9,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB791CE8_FEC9_A10C_41EF_35A4426C27A8"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_camera"
},
{
 "class": "FadeInEffect",
 "duration": 3000,
 "id": "effect_F4250088_EE51_77CB_41D9_47D23EE42356",
 "easing": "linear"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -83.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8F69072_FEC9_A11C_41E3_B56978B66B8A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_camera"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -178.24,
   "backwardYaw": 28.26,
   "distance": 1,
   "panorama": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -176.72,
   "backwardYaw": 28.26,
   "distance": 1,
   "panorama": "this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -12.89,
   "backwardYaw": 166.94,
   "distance": 1,
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -11.49,
   "backwardYaw": 166.94,
   "distance": 1,
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -88.56,
   "backwardYaw": 93.32,
   "distance": 1,
   "panorama": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -87.27,
   "backwardYaw": 93.32,
   "distance": 1,
   "panorama": "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_898A1349_A207_180F_41AA_D8DE1B48C20A",
 "thumbnailUrl": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_t.jpg",
 "label": "Koridor Lapangan",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8E6DE4BC_A205_3805_41E0_F712426AAD11",
  "this.overlay_8CCBD247_A20F_1803_41DF_07790845613D",
  "this.overlay_90B45926_A207_2804_41C3_9FCA743C7424",
  "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_tcap0",
  "this.overlay_C268AF3E_E7AA_3C5D_41C4_DD896DC694AC",
  "this.overlay_C2BE94EF_E7AB_CDFC_41DB_2206EECEDF3A",
  "this.overlay_C060CB3A_E7AA_4465_41BB_FEAFE6043EC4",
  "this.overlay_C3FF9BD5_E7AA_442F_41EA_5631BE14F2AA",
  "this.overlay_FB3E6913_EE77_16DD_41C8_83D0497F2FAA"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23CC998_A205_680C_41E2_17008DAD1429_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23C076C_A205_1804_41D2_538D3D707E06_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 10.23,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9B02E7B_FEC9_A10C_41EB_F101364AA8F4"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -0.25,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA592F70_FEC9_BF1C_41DF_B1D58E3955DC"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -35.6,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E854A0D6_FEC9_A105_41BC_4446B8D36274"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23F8790_A207_381C_418A_3897B760D4B0_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 14.29,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB398D14_FEC9_A304_41D7_3427A4C4888A"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 19.34,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB52F035_FEC9_A104_41EF_D0FB301DCD75"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_camera"
},
{
 "class": "PlayList",
 "items": [
  {
   "class": "VideoPlayListItem",
   "start": "this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9EVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.playList_EBE4ECAC_FEC9_A105_41EC_04C72FDD5BD5, 0, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.playList_EBE4ECAC_FEC9_A105_41EC_04C72FDD5BD5, 0)",
   "begin": "this.fixTogglePlayPauseButton(this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9EVideoPlayer)",
   "media": "this.video_F4B1DBAC_EE3F_09CB_41CA_059C4735DD5A",
   "player": "this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9EVideoPlayer"
  }
 ],
 "id": "playList_EBE4ECAC_FEC9_A105_41EC_04C72FDD5BD5"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 93.32,
   "backwardYaw": -88.56,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 95.8,
   "backwardYaw": -88.56,
   "distance": 1,
   "panorama": "this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -107.65,
   "backwardYaw": 33.32,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -103.27,
   "backwardYaw": 33.32,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23CC998_A205_680C_41E2_17008DAD1429",
 "thumbnailUrl": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_t.jpg",
 "label": "Koridor 1",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8E9FFF53_A20B_281C_41D2_91D7A579159F",
  "this.overlay_8F0753D5_A20B_1807_41E2_7E04039388E6",
  "this.panorama_B23CC998_A205_680C_41E2_17008DAD1429_tcap0",
  "this.overlay_F95BC10E_E7EB_C43C_41E6_ECAEA8EFFA28",
  "this.overlay_C6076213_E7EA_4424_4193_F6F3F672933A",
  "this.overlay_FDA30A40_EE6F_0ABB_41E9_0F77A01C08F2",
  "this.overlay_FA8BD14E_EE71_1947_41CB_801D82B45455",
  "this.overlay_EE6A7D26_F8F5_3C67_41D4_366C954C9FA5",
  "this.overlay_EE24161D_F8F6_EC25_41E0_B601F7B573D5"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -114.52,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E972EEA0_FEC9_A13C_41E6_32B8FFB0B6F2"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 103.61,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA7EAF55_FEC9_BF04_41E9_97C782A45289"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -171.43,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB188057_FEC9_A104_41E4_CDE9F71CCFBF"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 178.11,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA8C9F1E_FEC9_BF05_41E2_3C72D67DDDE1"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 179.75,
   "backwardYaw": 108.71,
   "distance": 1,
   "panorama": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 179.09,
   "backwardYaw": 108.71,
   "distance": 1,
   "panorama": "this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 0.09,
   "backwardYaw": 18.67,
   "distance": 1,
   "panorama": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -1.47,
   "backwardYaw": 18.67,
   "distance": 1,
   "panorama": "this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2",
 "thumbnailUrl": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_t.jpg",
 "label": "Koridor Belakang 2",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_BD6011E1_A27D_183F_41C0_488C9BE51D47",
  "this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_tcap0",
  "this.overlay_C219B1F9_E7E9_C7E4_41EC_8C63FA0705A5",
  "this.overlay_C498965F_E796_4CDC_41BB_15F25684DC14",
  "this.overlay_C57CDDDD_E797_DFDC_41C6_DA09AF1EACBE"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -17.85,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA931F3A_FEC9_BF0C_41CF_60C8D79B1885"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -7.08,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB40A02C_FEC9_A104_41D9_81BB885ADAD3"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -17.85,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA6B1F43_FEC9_BF7C_41EA_F1BD6C8C400B"
},
{
 "class": "Photo",
 "duration": 5000,
 "id": "photo_F314D1E4_EE31_197B_41E6_F8A4619FD11F",
 "thumbnailUrl": "media/photo_F314D1E4_EE31_197B_41E6_F8A4619FD11F_t.jpg",
 "width": 1560,
 "label": "foto 5",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_F314D1E4_EE31_197B_41E6_F8A4619FD11F.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1560
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 1.76,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9C4BE60_FEC9_A13C_41DF_5698E87E529E"
},
{
 "class": "FadeOutEffect",
 "duration": 1000,
 "id": "effect_E945D1A7_FEC9_A303_41E7_D89B18C13B01",
 "easing": "cubic_in_out"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -161.33,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E98E915C_FEC9_A305_41E2_4BFD5B77D37E"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -4.34,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E85F5E07_FEC9_A103_41C7_49405DC5AD84"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -177.68,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB745CF1_FEC9_A11C_41EF_54C80CAD2E04"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 91.44,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8932DC3_FEC9_A37C_41D4_674CF49DD162"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 84.96,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EB09804F_FEC9_A104_41D8_CF255D62DC23"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -73.32,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA995F31_FEC9_BF1C_41E8_EEFA6C19DB93"
},
{
 "class": "PhotoAlbumPlayer",
 "viewerArea": "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
 "id": "ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9CPhotoAlbumPlayer",
 "buttonPrevious": "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
 "buttonNext": "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 172.8,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E8AD208D_FEC9_A104_41E8_055127187855"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 179.22,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9FA4E4E_FEC9_A105_41ED_BBC8ECC27162"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -85.16,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_EA22BF82_FEC9_BFFC_41E1_CBDC0AFA16E2"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": 106.68,
   "backwardYaw": -80.42,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 107.2,
   "backwardYaw": -80.42,
   "distance": 1,
   "panorama": "this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 4.5,
   "backwardYaw": -168.91,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": 5.05,
   "backwardYaw": -168.91,
   "distance": 1,
   "panorama": "this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B2415AC0_A205_E87C_41CB_D98931E9456A",
 "thumbnailUrl": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_t.jpg",
 "label": "Gerbang Depan",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_B7AF9320_A20D_F83D_41DE_E2C837ADCA41",
  "this.overlay_B45CA410_A23B_381C_41D7_28DBE4F2A72D",
  "this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_tcap0",
  "this.overlay_FD6AA64D_E7AE_4C3C_41B8_46BB10EE9ED4",
  "this.overlay_FD43F513_E7AA_4C24_41E9_D5B8EB500C46"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -126.03,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E809CE34_FEC9_A105_41D4_D3A6D4CCE3A0"
},
{
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "yaw": -165.71,
   "backwardYaw": 65.48,
   "distance": 1,
   "panorama": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706"
  },
  {
   "class": "AdjacentPanorama",
   "yaw": -162.85,
   "backwardYaw": 65.48,
   "distance": 1,
   "panorama": "this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706"
  }
 ],
 "hfov": 360,
 "partial": false,
 "id": "panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0",
 "thumbnailUrl": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_t.jpg",
 "label": "Kantin",
 "pitch": 0,
 "hfovMax": 130,
 "class": "Panorama",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/f/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/u/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/r/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/b/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/d/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 8,
      "tags": "ondemand",
      "colCount": 8,
      "width": 4096,
      "height": 4096
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0/l/3/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_t.jpg"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_8293B807_A207_2804_41C1_D99612DAF3D8",
  "this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_tcap0",
  "this.overlay_FBE33191_E79A_4424_41E2_5F3A6E08FFBB",
  "this.overlay_F86AFDA6_E799_FC6C_41A0_DA5A88F824F6",
  "this.overlay_FDFD1F33_EE53_0ADD_41E0_F3D07C7F92BD"
 ]
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 99.58,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9E32103_FEC9_A303_41E2_3B4C41A59FD4"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_camera"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -42.79,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E836A0E8_FEC9_A10D_41EE_10EBE0CE500F"
},
{
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 11.09,
  "pitch": 0
 },
 "initialSequence": {
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in",
    "yawDelta": 18.5
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear",
    "yawDelta": 323
   },
   {
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out",
    "yawDelta": 18.5
   }
  ]
 },
 "id": "camera_E9D2F129_FEC9_A30F_41EA_295D2B5ACB98"
},
{
 "progressBarBorderColor": "#0066FF",
 "progressBackgroundColorDirection": "vertical",
 "id": "MainViewer",
 "left": 0,
 "playbackBarBottom": 5,
 "paddingLeft": 0,
 "playbackBarHeadOpacity": 1,
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "width": "100%",
 "minHeight": 50,
 "toolTipFontSize": "12px",
 "toolTipOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "playbackBarRight": 0,
 "playbackBarHeight": 10,
 "minWidth": 100,
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipShadowColor": "#333333",
 "height": "100%",
 "playbackBarBorderRadius": 0,
 "playbackBarHeadBorderRadius": 0,
 "transitionMode": "blending",
 "class": "ViewerArea",
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadShadowHorizontalLength": 0,
 "shadow": false,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "toolTipTextShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "toolTipShadowHorizontalLength": 0,
 "propagateClick": true,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontFamily": "Arial",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#006600",
 "toolTipTextShadowOpacity": 0.21,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "toolTipTextShadowVerticalLength": 0,
 "vrPointerSelectionTime": 2000,
 "paddingRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressRight": 0,
 "borderSize": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "transparent",
 "toolTipFontColor": "#FFFFFF",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "top": 0,
 "playbackBarOpacity": 1,
 "displayTooltipInTouchScreens": true,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "vrPointerColor": "#FFFFFF",
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "toolTipBorderSize": 1,
 "toolTipPaddingTop": 4,
 "toolTipPaddingLeft": 6,
 "progressBorderRadius": 0,
 "paddingTop": 0,
 "toolTipDisplayTime": 600,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "paddingBottom": 0,
 "toolTipPaddingRight": 6,
 "toolTipBorderRadius": 1,
 "borderRadius": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "transitionDuration": 500,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "propagateClick": false,
 "scrollBarWidth": 10,
 "id": "Container_0C5F33A8_3BA0_A6FF_41C3_2A6652E2CE94",
 "left": 30,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "width": 271,
 "children": [
  "this.Label_0C5F23A8_3BA0_A6FF_419F_468451E37918"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "horizontalAlign": "left",
 "verticalAlign": "top",
 "bottom": 20,
 "contentOpaque": false,
 "minWidth": 1,
 "scrollBarMargin": 2,
 "height": 97,
 "scrollBarOpacity": 0.5,
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Container",
 "borderRadius": 0,
 "overflow": "visible",
 "data": {
  "name": "--STICKER"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "propagateClick": false,
 "data": {
  "name": "text 1"
 },
 "id": "Label_0C5F13A8_3BA0_A6FF_41BD_E3D21CFCE151",
 "left": 27,
 "paddingLeft": 0,
 "paddingRight": 0,
 "fontColor": "#FFFFFF",
 "width": 700,
 "borderSize": 0,
 "minHeight": 1,
 "textShadowOpacity": 1,
 "horizontalAlign": "left",
 "text": "SMK NUURUL MUTTAQIIN",
 "textShadowColor": "#000000",
 "textShadowHorizontalLength": 0,
 "verticalAlign": "top",
 "bottom": 50,
 "minWidth": 1,
 "fontSize": "48px",
 "height": 67,
 "textShadowVerticalLength": 0,
 "paddingTop": 0,
 "fontStyle": "normal",
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Label",
 "borderRadius": 0,
 "fontWeight": "bold",
 "textShadowBlurRadius": 10
},
{
 "backgroundColorRatios": [
  0
 ],
 "scrollBarWidth": 10,
 "id": "Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
 "left": "0%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Label_0E9CEE5D_36F3_E64E_419C_5A94FA5D3CA1",
  "this.Container_0542AAAA_3AA3_A6F3_41B2_0E208ADBBBE1"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 1,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "top": 0,
 "scrollBarOpacity": 0.5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#006600"
 ],
 "minWidth": 1,
 "height": 60,
 "shadowBlurRadius": 6,
 "gap": 10,
 "shadowVerticalLength": 3,
 "layout": "absolute",
 "paddingTop": 0,
 "shadowOpacity": 0.2,
 "shadow": true,
 "horizontalAlign": "left",
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "visible",
 "data": {
  "name": "--BUTTON SET"
 },
 "propagateClick": true
},
{
 "backgroundColorRatios": [
  0.02
 ],
 "scrollBarWidth": 10,
 "id": "Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4",
 "propagateClick": false,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": 3,
 "width": 60,
 "children": [
  "this.Button_485BFF41_598E_3DB2_41A9_33F36E014467",
  "this.Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
  "this.Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
  "this.Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "middle",
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "height": 243,
 "minWidth": 1,
 "horizontalAlign": "center",
 "scrollBarOpacity": 0.5,
 "top": 67,
 "gap": 0,
 "layout": "vertical",
 "backgroundColor": [
  "#006600"
 ],
 "paddingTop": 0,
 "backgroundOpacity": 1,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Container",
 "borderRadius": 0,
 "visible": false,
 "overflow": "scroll",
 "data": {
  "name": "-button set"
 }
},
{
 "propagateClick": true,
 "scrollBarWidth": 10,
 "id": "Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
 "left": "0%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 30,
 "children": [
  "this.IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52",
  "this.IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8",
  "this.IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0",
  "this.IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA",
  "this.IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "horizontalAlign": "right",
 "verticalAlign": "middle",
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "minWidth": 1,
 "bottom": "0%",
 "height": 62,
 "width": "100%",
 "gap": 3,
 "scrollBarMargin": 2,
 "layout": "horizontal",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "-button set container"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_062AB830_1140_E215_41AF_6C9D65345420",
 "left": "0%",
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Container_062A782F_1140_E20B_41AF_B3E5DE341773",
  "this.Container_062A9830_1140_E215_41A7_5F2BBE5C20E4"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "creationPolicy": "inAdvance",
 "top": "0%",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.6,
 "borderRadius": 0,
 "visible": false,
 "class": "Container",
 "data": {
  "name": "---INFO photo"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
 "left": "0%",
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Container_39A197B1_0C06_62AF_419A_D15E4DDD2528"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "creationPolicy": "inAdvance",
 "top": "0%",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.6,
 "borderRadius": 0,
 "visible": false,
 "class": "Container",
 "data": {
  "name": "---PANORAMA LIST"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7",
 "left": "0%",
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
  "this.Container_221B3648_0C06_E5FD_4199_FCE031AE003B"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "creationPolicy": "inAdvance",
 "top": "0%",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.6,
 "borderRadius": 0,
 "visible": false,
 "class": "Container",
 "data": {
  "name": "---LOCATION"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E",
 "left": "0%",
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "creationPolicy": "inAdvance",
 "top": "0%",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.6,
 "borderRadius": 0,
 "visible": false,
 "class": "Container",
 "data": {
  "name": "---PHOTOALBUM"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC",
 "left": "0%",
 "propagateClick": true,
 "paddingLeft": 0,
 "scrollBarColor": "#04A3E1",
 "paddingRight": 0,
 "right": "0%",
 "children": [
  "this.Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
  "this.Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "bottom": "0%",
 "contentOpaque": false,
 "minWidth": 1,
 "creationPolicy": "inAdvance",
 "top": "0%",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "horizontalAlign": "left",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "gap": 10,
 "layout": "absolute",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.6,
 "borderRadius": 0,
 "visible": false,
 "class": "Container",
 "data": {
  "name": "---VIDEO PROFIL"
 },
 "overflow": "scroll"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "show": "if(!this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD.get('visible')){ this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, 0, this.effect_F4250088_EE51_77CB_41D9_47D23EE42356, 'showEffect', false) } else { this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false, 0, this.effect_F4251088_EE51_77CB_41D9_00A7D0FF8616, 'hideEffect', false) }; this.playGlobalAudio(this.audio_F9252A8B_E7F9_C43B_41E2_25758556796E)",
 "id": "HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD",
 "width": "24.127%",
 "paddingLeft": 20,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Selamat Datang"
 },
 "paddingRight": 20,
 "right": "36.12%",
 "shadowHorizontalLength": 2,
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "top": "10.86%",
 "scrollBarOpacity": 0.5,
 "bottom": "76.33%",
 "minWidth": 1,
 "backgroundColor": [
  "#006600",
  "#006600"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 7,
 "shadowVerticalLength": 2,
 "paddingTop": 20,
 "shadowOpacity": 0.21,
 "shadow": true,
 "paddingBottom": 10,
 "backgroundOpacity": 0.91,
 "shadowSpread": 1,
 "borderRadius": 10,
 "visible": false,
 "class": "HTMLText",
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:center;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffcc00;font-size:18px;font-family:'Montserrat';\"><B><U>Selamat Datang</U></B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:18px;\"><BR STYLE=\"letter-spacing:0px;color:#000000;font-size:12px;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:center;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-size:12px;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-family:'Montserrat';\">Di Virtual Tour SMK Nuurul Muttaqiin Cisurupan</SPAN></SPAN></DIV></div>",
 "propagateClick": false
},
{
 "textDecoration": "none",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0
 ],
 "rollOverBackgroundColorRatios": [
  0
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A",
 "propagateClick": false,
 "paddingLeft": 0,
 "data": {
  "name": "Button Settings Fullscreen"
 },
 "paddingRight": 0,
 "fontFamily": "Arial",
 "fontColor": "#FFFFFF",
 "width": 60,
 "shadowColor": "#000000",
 "borderSize": 0,
 "iconHeight": 30,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "borderColor": "#000000",
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconBeforeLabel": true,
 "pressedIconHeight": 30,
 "height": 60,
 "mode": "toggle",
 "minWidth": 1,
 "fontSize": 12,
 "shadowBlurRadius": 6,
 "gap": 5,
 "backgroundColor": [
  "#006600"
 ],
 "paddingTop": 0,
 "fontStyle": "normal",
 "layout": "horizontal",
 "backgroundOpacity": 1,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "shadow": false,
 "paddingBottom": 0,
 "class": "Button",
 "borderRadius": 0,
 "pressedIconWidth": 30,
 "iconWidth": 30,
 "pressedIconURL": "skin/Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A_pressed.png",
 "cursor": "hand",
 "rollOverBackgroundOpacity": 1,
 "iconURL": "skin/Button_4CF1FD24_5A86_3DF2_41B3_7CDBA2E3D44A.png",
 "fontWeight": "normal"
},
{
 "textDecoration": "none",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0
 ],
 "rollOverBackgroundColorRatios": [
  0
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4C5C0864_5A8E_C472_41C4_7C0748488A41",
 "propagateClick": false,
 "paddingLeft": 0,
 "data": {
  "name": "Button Settings Mute"
 },
 "paddingRight": 0,
 "fontFamily": "Arial",
 "fontColor": "#FFFFFF",
 "width": 60,
 "shadowColor": "#000000",
 "borderSize": 0,
 "iconHeight": 30,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "borderColor": "#000000",
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconBeforeLabel": true,
 "pressedIconHeight": 30,
 "height": 60,
 "mode": "toggle",
 "minWidth": 1,
 "fontSize": 12,
 "shadowBlurRadius": 6,
 "gap": 5,
 "backgroundColor": [
  "#006600"
 ],
 "paddingTop": 0,
 "fontStyle": "normal",
 "layout": "horizontal",
 "backgroundOpacity": 1,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "shadow": false,
 "paddingBottom": 0,
 "class": "Button",
 "borderRadius": 0,
 "pressedIconWidth": 30,
 "iconWidth": 30,
 "pressedIconURL": "skin/Button_4C5C0864_5A8E_C472_41C4_7C0748488A41_pressed.png",
 "cursor": "hand",
 "rollOverBackgroundOpacity": 1,
 "iconURL": "skin/Button_4C5C0864_5A8E_C472_41C4_7C0748488A41.png",
 "fontWeight": "normal"
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63, this.camera_EA34AF94_FEC9_BF05_41BC_49201526C777); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.94,
   "image": "this.AnimatedImageResource_C4DA82C4_E79A_442C_41B5_9D5793A83584",
   "pitch": -7.71,
   "yaw": -1.89,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_83C29568_A20B_780D_41C8_A3D17D4B1ED6",
 "maps": [
  {
   "hfov": 6.94,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -7.71
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_EA22BF82_FEC9_BFFC_41E1_CBDC0AFA16E2); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Circle Point 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 4.74,
   "image": "this.AnimatedImageResource_F87402A6_E796_C46C_41D8_C8FC59B22F1B",
   "pitch": -4.03,
   "yaw": -76.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_83D96A4C_A20B_E804_41D7_F644C5B5D157",
 "maps": [
  {
   "hfov": 4.74,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -76.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -4.03
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23C076C_A205_1804_41D2_538D3D707E06_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_EA387F8B_FEC9_BF03_41CC_42517A017585); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Kampus 1"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 258,
      "height": 265
     }
    ]
   },
   "pitch": -2.75,
   "yaw": -75.9,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FA38878B_E7A9_CC24_41E7_B6512C7720F2",
 "maps": [
  {
   "hfov": 7.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -75.9,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -2.75
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63, this.camera_EA023F9D_FEC9_BF07_41D2_28A197DA5483); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "data": {
  "label": "Depan Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 15.74,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 526,
      "height": 267
     }
    ]
   },
   "pitch": -6.31,
   "yaw": -0.12,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FA4B80DE_E796_45DC_41C0_4194F1757CE3",
 "maps": [
  {
   "hfov": 15.74,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.12,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 31,
      "height": 16
     }
    ]
   },
   "pitch": -6.31
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F, this.camera_EB952010_FEC9_A11C_41CB_4A411F0513EB); this.mainPlayList.set('selectedIndex', 21)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.38,
   "image": "this.AnimatedImageResource_C5B13D15_E79E_3C2F_41CA_0E42A5A2B67E",
   "pitch": -16.14,
   "yaw": -93.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_87672E3F_A20B_2804_418A_1F2DE43A43EB",
 "maps": [
  {
   "hfov": 10.38,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -93.2,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -16.14
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 13.05,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 445,
      "height": 278
     }
    ]
   },
   "pitch": 12.93,
   "yaw": -10.25,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C5E8E561_E79E_4CE7_41E0_68C8CEEAC254",
 "data": {
  "label": "RPS Multimedia"
 },
 "maps": [
  {
   "hfov": 13.05,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -10.25,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": 12.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.15,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 141,
      "height": 119
     }
    ]
   },
   "pitch": 11.72,
   "yaw": -10.92
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C5CBE68B_E79E_4C24_41B3_051DA8A5E7BC",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 4.15,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -10.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 11.72
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F, this.camera_EB64C019_FEC9_A10C_41D5_91ECC1CF12F3); this.mainPlayList.set('selectedIndex', 21)"
  }
 ],
 "data": {
  "label": "Lapangan Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 15.83,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 547,
      "height": 318
     }
    ]
   },
   "pitch": -16.13,
   "yaw": -91.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_D32CFE46_F933_3C24_41D9_4BAC25D98379",
 "maps": [
  {
   "hfov": 15.83,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -91.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -16.13
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706, this.camera_EA777F5E_FEC9_BF04_41DC_FCC807424DF1); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "data": {
  "label": "Arrow 06c Left-Up"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.49,
   "image": "this.AnimatedImageResource_CC29E102_E7AA_4424_41DA_0F2677997BD0",
   "pitch": -16.63,
   "yaw": -40.36,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_BDF3D024_A27B_1804_41D3_1AF991436E54",
 "maps": [
  {
   "hfov": 8.49,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -40.36,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 41,
      "height": 16
     }
    ]
   },
   "pitch": -16.63
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2, this.camera_EA592F70_FEC9_BF1C_41DF_B1D58E3955DC); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "data": {
  "label": "Arrow 06c Right-Up"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.27,
   "image": "this.AnimatedImageResource_CC298102_E7AA_4424_41BD_548287D2E180",
   "pitch": -24.33,
   "yaw": 108.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_BD1667D9_A27B_180F_41D1_803B54372B73",
 "maps": [
  {
   "hfov": 9.27,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 108.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 41,
      "height": 16
     }
    ]
   },
   "pitch": -24.33
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706, this.camera_EA426F67_FEC9_BF04_41E0_4D7AC91D10B1); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "data": {
  "label": "Lapangan Belakang 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 17.61,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 608,
      "height": 268
     }
    ]
   },
   "pitch": -15.64,
   "yaw": -37.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C1B9AA4D_E7A9_C43C_41CC_F3316C4DAB73",
 "maps": [
  {
   "hfov": 17.61,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -37.13,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -15.64
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2, this.camera_EA574F79_FEC9_BF0C_41E7_E9B05DB83A6D); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "data": {
  "label": "Koridor Belakang 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.25,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 591,
      "height": 361
     }
    ]
   },
   "pitch": -24.03,
   "yaw": 110.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C2E2014C_E7AA_C43C_41CB_7A6F8E415521",
 "maps": [
  {
   "hfov": 16.25,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 110.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -24.03
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E86BF0B2_FEC9_A11C_41ED_5CE48D8E5C5B); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.47,
   "image": "this.AnimatedImageResource_8B14E45A_A205_180C_41D7_CB60F169F67A",
   "pitch": -7.73,
   "yaw": -94.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8518657C_A205_7804_41E2_D62A12D87ECE",
 "maps": [
  {
   "hfov": 7.47,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -94.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -7.73
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23F8790_A207_381C_418A_3897B760D4B0_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E87A10BB_FEC9_A103_41E1_96FE4A1E2113); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Keluar"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.18,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 307,
      "height": 361
     }
    ]
   },
   "pitch": -6.69,
   "yaw": -92.3,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C5818F2B_E79A_5C64_41CB_9B3071654C7C",
 "maps": [
  {
   "hfov": 9.18,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -92.3,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 18
     }
    ]
   },
   "pitch": -6.69
  }
 ]
},
{
 "class": "PhotoPlayList",
 "items": [
  {
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   },
   "class": "PhotoPlayListItem",
   "media": "this.photo_F314D1E4_EE31_197B_41E6_F8A4619FD11F"
  },
  {
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   },
   "class": "PhotoPlayListItem",
   "media": "this.photo_F3F942E2_EE31_1B7E_41E5_7E4F9151B451"
  },
  {
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   },
   "class": "PhotoPlayListItem",
   "media": "this.photo_F2DFE52C_EE31_1ECB_41C3_E944D663C8BE"
  },
  {
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   },
   "class": "PhotoPlayListItem",
   "media": "this.photo_F2F5F658_EE31_1B4B_41C0_B7EF4C530D14"
  },
  {
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   },
   "class": "PhotoPlayListItem",
   "media": "this.photo_F2F35797_EE31_19C5_41DC_AB21682D01DA"
  }
 ],
 "id": "album_FFA408F7_E079_3AC1_41E3_AFC59AAE56DF_AlbumPlayList"
},
{
 "textDecoration": "none",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0
 ],
 "rollOverBackgroundColorRatios": [
  0
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA",
 "rollOverIconWidth": 30,
 "propagateClick": false,
 "paddingLeft": 0,
 "data": {
  "name": "Button Settings HS"
 },
 "paddingRight": 0,
 "fontFamily": "Arial",
 "fontColor": "#FFFFFF",
 "width": 60,
 "shadowColor": "#000000",
 "borderSize": 0,
 "iconHeight": 30,
 "rollOverIconHeight": 30,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "borderColor": "#000000",
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconBeforeLabel": true,
 "pressedIconHeight": 30,
 "height": 60,
 "mode": "toggle",
 "minWidth": 1,
 "fontSize": 12,
 "shadowBlurRadius": 6,
 "gap": 5,
 "backgroundColor": [
  "#006600"
 ],
 "paddingTop": 0,
 "fontStyle": "normal",
 "layout": "horizontal",
 "backgroundOpacity": 1,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "shadow": false,
 "paddingBottom": 0,
 "class": "Button",
 "borderRadius": 0,
 "pressedIconWidth": 30,
 "iconWidth": 30,
 "pressedIconURL": "skin/Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA_pressed.png",
 "cursor": "hand",
 "rollOverBackgroundOpacity": 1,
 "iconURL": "skin/Button_4DE935B8_5A86_4CD2_41A9_D487E3DF3FBA.png",
 "fontWeight": "normal"
},
{
 "textDecoration": "none",
 "pressedRollOverBackgroundColorRatios": [
  0
 ],
 "shadowSpread": 1,
 "backgroundColorRatios": [
  0
 ],
 "rollOverBackgroundColorRatios": [
  0
 ],
 "pressedRollOverBackgroundColor": [
  "#CE6700"
 ],
 "id": "Button_485BFF41_598E_3DB2_41A9_33F36E014467",
 "rollOverIconWidth": 30,
 "propagateClick": false,
 "paddingLeft": 0,
 "data": {
  "name": "Button Settings Gyro"
 },
 "paddingRight": 0,
 "fontFamily": "Arial",
 "fontColor": "#FFFFFF",
 "width": 60,
 "shadowColor": "#000000",
 "borderSize": 0,
 "iconHeight": 30,
 "rollOverIconHeight": 30,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "borderColor": "#000000",
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconBeforeLabel": true,
 "pressedIconHeight": 30,
 "height": 60,
 "mode": "toggle",
 "minWidth": 1,
 "fontSize": 12,
 "shadowBlurRadius": 6,
 "gap": 5,
 "backgroundColor": [
  "#006600"
 ],
 "paddingTop": 0,
 "fontStyle": "normal",
 "layout": "horizontal",
 "backgroundOpacity": 1,
 "rollOverBackgroundColor": [
  "#CE6700"
 ],
 "shadow": false,
 "paddingBottom": 0,
 "class": "Button",
 "borderRadius": 0,
 "pressedIconWidth": 30,
 "iconWidth": 30,
 "pressedIconURL": "skin/Button_485BFF41_598E_3DB2_41A9_33F36E014467_pressed.png",
 "cursor": "hand",
 "rollOverBackgroundOpacity": 1,
 "iconURL": "skin/Button_485BFF41_598E_3DB2_41A9_33F36E014467.png",
 "fontWeight": "normal"
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8, this.camera_E836A0E8_FEC9_A10D_41EE_10EBE0CE500F); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.79,
   "image": "this.AnimatedImageResource_C0E75C73_E796_DCEB_41CD_B88622565052",
   "pitch": -23.3,
   "yaw": 15.75,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BE1FDB56_A21D_2804_41D0_2ACA16075ADA",
 "maps": [
  {
   "hfov": 9.79,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 15.75,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -23.3
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773, this.camera_E81080FA_FEC9_A10D_41ED_5E55BE721C99); this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.82,
   "image": "this.AnimatedImageResource_C0E4CC73_E796_DCEB_41C2_BA72B0B23B0C",
   "pitch": -16.73,
   "yaw": -169.77,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BED6064F_A21D_7803_41C8_5C66862E5F09",
 "maps": [
  {
   "hfov": 6.82,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -169.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -16.73
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Circle Point 01c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.39,
   "image": "this.AnimatedImageResource_C0E41C73_E796_DCEB_41B5_2058BD209E12",
   "pitch": -26.48,
   "yaw": 53.45,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BF257672_A27B_181C_41D9_F3369ACCE1AA",
 "maps": [
  {
   "hfov": 10.39,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 53.45,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 57,
      "height": 16
     }
    ]
   },
   "pitch": -26.48
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2462116_A207_3804_41DC_0D486FEED24E_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 14.41,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 501,
      "height": 362
     }
    ]
   },
   "pitch": -17.02,
   "yaw": -168.02,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C57CA241_E7EA_C424_41D5_C449CE531926",
 "data": {
  "label": "Koridor Atas 2"
 },
 "maps": [
  {
   "hfov": 14.41,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -168.02,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -17.02
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8, this.camera_E80050F2_FEC9_A11D_41E9_DCC8523B64FF); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "data": {
  "label": "Koridor Perpustakaan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 590,
      "height": 340
     }
    ]
   },
   "pitch": -21.82,
   "yaw": 16.76,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C58BB9B1_E7EA_4467_41E6_FC8A6D0BD5C5",
 "maps": [
  {
   "hfov": 16.5,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 16.76,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -21.82
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 9.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 314,
      "height": 195
     }
    ]
   },
   "pitch": 10.4,
   "yaw": 173.57,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C38CF098_E7EB_C424_41D6_4DCA14ADF956",
 "data": {
  "label": "RPS PBR"
 },
 "maps": [
  {
   "hfov": 9.32,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 173.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": 10.4
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.66,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 123,
      "height": 104
     }
    ]
   },
   "pitch": 8.9,
   "yaw": 172.73
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FF324CA6_EE31_126C_41EC_029F6461969D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.66,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 172.73,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_6_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 8.9
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Koridor Lapangan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.56,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 466,
      "height": 339
     }
    ]
   },
   "pitch": -26.47,
   "yaw": 54.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FFA3FDCC_EE31_F223_41D1_BDBE77064B90",
 "maps": [
  {
   "hfov": 12.56,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 54.2,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 21,
      "height": 16
     }
    ]
   },
   "pitch": -26.47
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 20.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 690,
      "height": 306
     }
    ]
   },
   "pitch": -1.26,
   "yaw": 4.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C23AD9B6_E7AE_446D_41E4_EA023D1DFE96",
 "data": {
  "label": "Lapangan Upacara"
 },
 "maps": [
  {
   "hfov": 20.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 4.65,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": -1.26
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.85,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 228,
      "height": 205
     }
    ]
   },
   "pitch": -2.93,
   "yaw": 2.64
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C59E7CC5_E7AA_3C2F_41C4_3F35F78DDB8B",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 6.85,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 2.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -2.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E96B6179_FEC9_A30F_41E3_00E8837BCB38); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.35,
   "image": "this.AnimatedImageResource_C7ECDC95_EEF3_0FC5_41D9_CCC4676109B3",
   "pitch": -10.24,
   "yaw": 166.94,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_CFE0097B_EED1_094D_41E0_33676C8E5642",
 "maps": [
  {
   "hfov": 13.35,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 166.94,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -10.24
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E97A2189_FEC9_A30F_41EE_33FF8C2E12F5); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Koridor Lapangan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 15.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 531,
      "height": 344
     }
    ]
   },
   "pitch": -9.45,
   "yaw": 168.86,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_CC8BD61F_EEEF_1AC5_41E1_8CCAD1F741E7",
 "maps": [
  {
   "hfov": 15.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 168.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 24,
      "height": 16
     }
    ]
   },
   "pitch": -9.45
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.36,
   "image": "this.AnimatedImageResource_E6A97050_F8EE_E43B_41D2_C69EA7D41F58",
   "pitch": -9.97,
   "yaw": -95.56,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_CC939879_EEF1_174D_41E5_E67355DE4E32",
 "maps": [
  {
   "hfov": 13.36,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -95.56,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_6_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -9.97
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Koridor Atas"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.09,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 340,
      "height": 359
     }
    ]
   },
   "pitch": -10.7,
   "yaw": -167.81,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_CC0B703F_EEF1_16C5_41E4_AC4D71F72B2F",
 "maps": [
  {
   "hfov": 10.09,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -167.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -10.7
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.32,
   "image": "this.AnimatedImageResource_E6A9F051_F8EE_E43D_41C9_F9DD6BFABC33",
   "pitch": -10.88,
   "yaw": -168.31,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_EFF03033_F8F5_247D_41D1_E0F83772AB50",
 "maps": [
  {
   "hfov": 13.32,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -168.31,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_8_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -10.88
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_E975B19D_FEC9_A307_41EC_9E35C3A8C9E6); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Koridor 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_9_0.png",
      "class": "ImageResourceLevel",
      "width": 259,
      "height": 240
     }
    ]
   },
   "pitch": -8.73,
   "yaw": -95.04,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_E0B6F48B_F8F5_2C2D_41DB_AD8335CF8E86",
 "maps": [
  {
   "hfov": 7.71,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -95.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_9_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -8.73
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E809CE34_FEC9_A105_41D4_D3A6D4CCE3A0); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Arrow 06a"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.9,
   "image": "this.AnimatedImageResource_8B1AB456_A205_1804_41D9_D09D0871ADAB",
   "pitch": -2.32,
   "yaw": 96.77,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_84F96453_A207_381C_41E1_8BB12CA67B12",
 "maps": [
  {
   "hfov": 10.9,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 96.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -2.32
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2415637_A205_1803_41E3_3257383F7728_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 15.82,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 528,
      "height": 262
     }
    ]
   },
   "pitch": 5.93,
   "yaw": -171.8,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F8B58A3A_E7EE_4464_41BA_229DE754E384",
 "data": {
  "label": "Ruang Tata Usaha Kampus 2"
 },
 "maps": [
  {
   "hfov": 15.82,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -171.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": 5.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.89,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 129,
      "height": 121
     }
    ]
   },
   "pitch": 4.02,
   "yaw": -173.44
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FA372CB6_EE71_0FC4_41D2_5640039168F3",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.89,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -173.44,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": 4.02
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E81BCE3D_FEC9_A107_41C0_F7EC584934B5); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Koridor 1 Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 17.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 584,
      "height": 362
     }
    ]
   },
   "pitch": -1.58,
   "yaw": 98.41,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FA92FBC2_EE71_09BF_41EA_8A8E3AA93E2E",
 "maps": [
  {
   "hfov": 17.57,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 98.41,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": -1.58
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 2.99,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 99,
      "height": 91
     }
    ]
   },
   "pitch": 4.77,
   "yaw": 133.69
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FB5380A2_EE77_37FE_41C8_68220920954B",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 2.99,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 133.69,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": 4.77
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 19.16,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 640,
      "height": 189
     }
    ]
   },
   "pitch": 5.78,
   "yaw": 135.14,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F8A03717_EE77_1AC5_41CC_5BE46DC9BBA4",
 "data": {
  "label": "Ruang Guru Kampus 2"
 },
 "maps": [
  {
   "hfov": 19.16,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 135.14,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 54,
      "height": 16
     }
    ]
   },
   "pitch": 5.78
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20, this.camera_EB52F035_FEC9_A104_41EF_D0FB301DCD75); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.55,
   "image": "this.AnimatedImageResource_C7F74FC3_E7EA_DC2B_41C4_F6D63C0279A1",
   "pitch": -24.68,
   "yaw": -85.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B585428E_A20D_1804_41A2_AEFE25BAA94F",
 "maps": [
  {
   "hfov": 8.55,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -85.42,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -24.68
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306, this.camera_EB714023_FEC9_A13C_41DC_8F3BF1C9BAC2); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.72,
   "image": "this.AnimatedImageResource_C7F0EFC3_E7EA_DC2B_41CE_1BDCF617D553",
   "pitch": -7.59,
   "yaw": -1.5,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BAA12A0A_A20D_680C_41E2_CF3FBF89BC78",
 "maps": [
  {
   "hfov": 10.72,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -7.59
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_EB188057_FEC9_A104_41E4_CDE9F71CCFBF); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.43,
   "image": "this.AnimatedImageResource_C62FE1B8_E7EA_4465_41E0_D35390B751BE",
   "pitch": -13.06,
   "yaw": 169.75,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BD483D08_A20B_E80C_41E1_95E54F87F0CC",
 "maps": [
  {
   "hfov": 10.43,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 169.75,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -13.06
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20, this.camera_EB2C003D_FEC9_A104_41C6_FF43BCF54EB4); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "data": {
  "label": "Koridor Belakang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.9,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 506,
      "height": 306
     }
    ]
   },
   "pitch": -24.12,
   "yaw": -83.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F960A755_E7EE_4C2C_41E3_B4282C3045DD",
 "maps": [
  {
   "hfov": 13.9,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -83.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 26,
      "height": 16
     }
    ]
   },
   "pitch": -24.12
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306, this.camera_EB40A02C_FEC9_A104_41D9_81BB885ADAD3); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "data": {
  "label": "Koridor 3"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.99,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 368,
      "height": 286
     }
    ]
   },
   "pitch": -7.27,
   "yaw": 0.59,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C792D79E_E7EE_4C5D_41DD_1AE67B480EA2",
 "maps": [
  {
   "hfov": 10.99,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 0.59,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -7.27
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_EB157060_FEC9_A13C_41B6_AFF9EC19AD3A); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Gerbang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.67,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 501,
      "height": 362
     }
    ]
   },
   "pitch": -13.56,
   "yaw": 173.21,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C6B62711_E7EA_4C24_41E9_3815E8CA3945",
 "maps": [
  {
   "hfov": 14.67,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 173.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -13.56
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053, this.camera_EB3EE046_FEC9_A105_41D7_944BDCBC916C); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Lapangan Upacara"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 542,
      "height": 189
     }
    ]
   },
   "pitch": -4.57,
   "yaw": 85.03,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_EE4CE8AC_F8F7_2464_41E2_009CCD2B6ACC",
 "maps": [
  {
   "hfov": 16.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 85.03,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 45,
      "height": 16
     }
    ]
   },
   "pitch": -4.57
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053, this.camera_EB09804F_FEC9_A104_41D8_CF255D62DC23); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.03,
   "image": "this.AnimatedImageResource_E6BD9049_F8EE_E42D_41E0_91DAE2AD41D4",
   "pitch": -6.15,
   "yaw": 83.46,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_EE9F32F7_F8F6_E5E5_41DF_CDC791D0FCEC",
 "maps": [
  {
   "hfov": 12.03,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 83.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_8_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -6.15
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_EABDEF03_FEC9_BF03_41DD_535B5B73D4DB); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.24,
   "image": "this.AnimatedImageResource_8B192453_A205_1803_41BD_17E2DED157C7",
   "pitch": -28.58,
   "yaw": -180,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_838072B8_A20D_380D_41DE_3400120438BF",
 "maps": [
  {
   "hfov": 13.24,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -180,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -28.58
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C076C_A205_1804_41D2_538D3D707E06, this.camera_EA8B5F15_FEC9_BF07_41E0_B4594D8D7B8B); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.77,
   "image": "this.AnimatedImageResource_8B186453_A205_1803_41DD_6D37B0AC1E79",
   "pitch": -12.5,
   "yaw": 80.77,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_80DAD73E_A20D_1805_41D5_E0EA5F7888C7",
 "maps": [
  {
   "hfov": 11.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 80.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -12.5
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F, this.camera_E95C8EB1_FEC9_A11C_41D6_718DFE6113C0); this.mainPlayList.set('selectedIndex', 21)"
  }
 ],
 "data": {
  "label": "Arrow 06a"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.05,
   "image": "this.AnimatedImageResource_8B180453_A205_1803_41BB_207E5481DE9C",
   "pitch": -15.01,
   "yaw": 5.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_80D07CF9_A20F_280C_41E1_9D02090FB4AE",
 "maps": [
  {
   "hfov": 10.05,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 5.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -15.01
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B306B14E_A205_1804_41E1_5A99D337EB63_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_EAB15F0C_FEC9_BF05_41C7_5C47A6CA3205); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Koridor 1 Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 591,
      "height": 423
     }
    ]
   },
   "pitch": -25.41,
   "yaw": -179.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FD3A034F_E7AA_443C_41DB_15CAB0C40196",
 "maps": [
  {
   "hfov": 16.08,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -179.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -25.41
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C076C_A205_1804_41D2_538D3D707E06, this.camera_EA8C9F1E_FEC9_BF05_41E2_3C72D67DDDE1); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "data": {
  "label": "Gerbang Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 564,
      "height": 296
     }
    ]
   },
   "pitch": -11.71,
   "yaw": 82.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FAE7E783_E7AB_CC24_41CB_BC8C024999FF",
 "maps": [
  {
   "hfov": 16.62,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 82.65,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 30,
      "height": 16
     }
    ]
   },
   "pitch": -11.71
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F, this.camera_EAB8AEFA_FEC9_A10D_41DA_BE0E4116984F); this.mainPlayList.set('selectedIndex', 21)"
  }
 ],
 "data": {
  "label": "Lapangan Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 17.11,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 585,
      "height": 423
     }
    ]
   },
   "pitch": -13.47,
   "yaw": 6.66,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FA2AC8D2_E7A9_C424_41BD_DFDEE5792D72",
 "maps": [
  {
   "hfov": 17.11,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 6.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -13.47
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E8A69D8C_FEC9_A305_41E3_483460E87B12); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Circle Arrow 07"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.05,
   "image": "this.AnimatedImageResource_CF0CA761_E799_CCE7_41E1_1F6A239A78AA",
   "pitch": -9.63,
   "yaw": -7.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_856B04B4_A205_1804_41D1_D9282F874FA1",
 "maps": [
  {
   "hfov": 10.05,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -7.2,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -9.63
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B24D4479_A207_180C_41D0_6032F439863E_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24ACD21_A205_683C_41E0_814E0FA9686B, this.camera_E8B12DA1_FEC9_A33C_41CA_0CAE960127F2); this.mainPlayList.set('selectedIndex', 22)"
  }
 ],
 "data": {
  "label": "Koridor 1 Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 17.02,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 571,
      "height": 361
     }
    ]
   },
   "pitch": -8.18,
   "yaw": -6.01,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C2A66E8B_E79A_FC24_41BE_7A5C4282BCDF",
 "maps": [
  {
   "hfov": 17.02,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -6.01,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": -8.18
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2462116_A207_3804_41DC_0D486FEED24E, this.camera_E990BE8E_FEC9_A104_41E5_C307942BD10A); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.92,
   "image": "this.AnimatedImageResource_C56D8350_E79E_4424_4181_5E3C5780E1EB",
   "pitch": -13.92,
   "yaw": 137.21,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BE780AE7_A21B_2804_41CB_888F7DFCE2AB",
 "maps": [
  {
   "hfov": 8.92,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 137.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -13.92
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 15.23,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 509,
      "height": 409
     }
    ]
   },
   "pitch": 5.84,
   "yaw": -11.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C5BF5866_E79B_C4ED_41E3_F2E6BE3AFD41",
 "data": {
  "label": "Perpustakaan"
 },
 "maps": [
  {
   "hfov": 15.23,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -11.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": 5.84
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Circle Point 01c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.72,
   "image": "this.AnimatedImageResource_C56D4351_E79E_4424_41E1_1721A8C97DA7",
   "pitch": -13.54,
   "yaw": 122.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_C5BC0537_E79A_CC6C_41E3_32AE3C1146A4",
 "maps": [
  {
   "hfov": 5.72,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 122.85,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 57,
      "height": 16
     }
    ]
   },
   "pitch": -13.54
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2462116_A207_3804_41DC_0D486FEED24E, this.camera_E9624E97_FEC9_A104_41EF_B74B63E53B99); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Koridor Atas 3"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 405,
      "height": 256
     }
    ]
   },
   "pitch": -13.23,
   "yaw": 138.36,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C58224F2_E79A_4DE4_41D4_C0A8208D8DAA",
 "maps": [
  {
   "hfov": 11.86,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 138.36,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": -13.23
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.88,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 296,
      "height": 250
     }
    ]
   },
   "pitch": 4.84,
   "yaw": -13
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C5885176_E79E_C4EC_41D9_FA3F546A523D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 8.88,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -13,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_5_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 4.84
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Koridor Lapangan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 280,
      "height": 259
     }
    ]
   },
   "pitch": -11.69,
   "yaw": 123.12,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F5399358_EE31_194A_41C7_4029F72CE04D",
 "maps": [
  {
   "hfov": 8.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 123.12,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -11.69
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24AD804_A204_E804_41BA_A341C831882D, this.camera_E9D63E69_FEC9_A10C_41C7_331FBF65631D); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "data": {
  "label": "Arrow 06b Right-Up"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.82,
   "image": "this.AnimatedImageResource_FD0CFD5E_E009_7BC0_41E4_F97C4C73B934",
   "pitch": -30.43,
   "yaw": 144.4,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_BF76D938_A21D_680C_41D3_C33A52E91760",
 "maps": [
  {
   "hfov": 11.82,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 144.4,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 34,
      "height": 16
     }
    ]
   },
   "pitch": -30.43
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2462116_A207_3804_41DC_0D486FEED24E, this.camera_E9B02E7B_FEC9_A10C_41EB_F101364AA8F4); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.02,
   "image": "this.AnimatedImageResource_C0E65C72_E796_DCE5_41B1_E2E4E9C16473",
   "pitch": -17.88,
   "yaw": -88.61,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B8C9880D_A21F_2804_41CA_E8F8733C58CB",
 "maps": [
  {
   "hfov": 13.02,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -88.61,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -17.88
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24AD804_A204_E804_41BA_A341C831882D, this.camera_E9A65E72_FEC9_A11C_41ED_79421E8C02F0); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "data": {
  "label": "Koridor Atas 1"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.53,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 475,
      "height": 362
     }
    ]
   },
   "pitch": -28.82,
   "yaw": 145.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C30886A6_E7EE_CC6C_41E8_9A8519144DA7",
 "maps": [
  {
   "hfov": 12.53,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 145.63,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -28.82
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2462116_A207_3804_41DC_0D486FEED24E, this.camera_E9806E85_FEC9_A104_41EF_DC6700681ECD); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "data": {
  "label": "Koridor Atas 3"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 433,
      "height": 335
     }
    ]
   },
   "pitch": -17.35,
   "yaw": -87.24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C02E7BD0_E7EE_4424_41BC_FDC9B46BC083",
 "maps": [
  {
   "hfov": 12.46,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -87.24,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -17.35
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A, this.camera_EBD25FDA_FEC9_BF0D_41EA_935280B0A9B1); this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "data": {
  "label": "Circle Arrow 07"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.58,
   "image": "this.AnimatedImageResource_C461831F_E79E_445B_41E9_39E185D6F00B",
   "pitch": -8.7,
   "yaw": -168.91,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B59E6C3A_A23F_280C_41E1_13B335FF1955",
 "maps": [
  {
   "hfov": 8.58,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -168.91,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -8.7
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_EB8F2FFE_FEC9_BF04_41E1_43C77171CA81); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Arrow 06b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.59,
   "image": "this.AnimatedImageResource_C4606320_E79E_4465_41B7_259C16556041",
   "pitch": -11.45,
   "yaw": 8.57,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B49E9DAA_A23C_E80C_41C5_D009F8C60C32",
 "maps": [
  {
   "hfov": 6.59,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 8.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -11.45
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CC998_A205_680C_41E2_17008DAD1429, this.camera_EBA46FEC_FEC9_BF04_41DB_9028E1723D2A); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "data": {
  "label": "Arrow 06b Right"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.51,
   "image": "this.AnimatedImageResource_C4602320_E79E_4465_41E6_160D1FF5B386",
   "pitch": -13.33,
   "yaw": 33.32,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_BF40954D_A204_F807_41D3_3CCD6117F2B7",
 "maps": [
  {
   "hfov": 7.51,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 33.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -13.33
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2408419_A205_380C_41DE_2316E8BCC36C_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A, this.camera_EBA83FE3_FEC9_BF03_41E3_470F386DCE0F); this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "data": {
  "label": "Gerbang Depan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.87,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 431,
      "height": 364
     }
    ]
   },
   "pitch": -7.8,
   "yaw": -167.97,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F9493667_E796_4CEB_41E7_E5F77621E3B8",
 "maps": [
  {
   "hfov": 12.87,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -167.97,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -7.8
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CC998_A205_680C_41E2_17008DAD1429, this.camera_EBB22FF5_FEC9_BF04_41DF_EA964ECC1D72); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "data": {
  "label": "Koridor 1"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.41,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 287,
      "height": 235
     }
    ]
   },
   "pitch": -13.21,
   "yaw": 33.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F8126633_E796_CC64_41E4_003C9C208AD4",
 "maps": [
  {
   "hfov": 8.41,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 33.85,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": -13.21
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_EB988007_FEC9_A104_41E3_FFF2C7DBCDEE); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Koridor 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 258,
      "height": 239
     }
    ]
   },
   "pitch": -11.06,
   "yaw": 9,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F9F32AF6_E796_45ED_41CF_CD0230218725",
 "maps": [
  {
   "hfov": 7.64,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 9,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 15
     }
    ]
   },
   "pitch": -11.06
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24AD804_A204_E804_41BA_A341C831882D, this.camera_EB62CCDF_FEC9_A104_41DA_745F2E370E53); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "data": {
  "label": "Arrow 03"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.93,
   "image": "this.AnimatedImageResource_8B15A457_A205_1804_41CB_3F302EE4DC28",
   "pitch": -7.46,
   "yaw": -95.35,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BB69DFC4_A204_E804_41E3_C7C0BF8BEDA5",
 "maps": [
  {
   "hfov": 12.93,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -95.35,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": -7.46
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, true, 0, this.effect_C2609D2C_E7FE_3C7C_41DE_907CADFD7F15, 'showEffect', false); this.setComponentVisibility(this.HTMLText_FFF88566_E009_0BC0_41C4_D5924F3C24BD, false, 3300, this.effect_C260FD2C_E7FE_3C7C_41EA_0CDC69C99569, 'hideEffect', false); var src = this.playGlobalAudioWhilePlay(this.mainPlayList, 7, this.audio_F9252A8B_E7F9_C43B_41E2_25758556796E)"
  }
 ],
 "data": {
  "label": "Image"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.68,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 262,
      "height": 200
     }
    ]
   },
   "pitch": 13.88,
   "yaw": 1.07
  }
 ],
 "id": "overlay_FFBC3B97_E009_1F4F_41E6_3CB4040F831C",
 "maps": [
  {
   "hfov": 7.68,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 1.07,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": 13.88
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24AD804_A204_E804_41BA_A341C831882D, this.camera_EB791CE8_FEC9_A10C_41EF_35A4426C27A8); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "data": {
  "label": "Koridor Atas 1"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 417,
      "height": 362
     }
    ]
   },
   "pitch": -5.6,
   "yaw": -94.04,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F8A87CD1_E7FA_DC24_41C2_E78F85EC0985",
 "maps": [
  {
   "hfov": 12.5,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -94.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -5.6
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 14.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 501,
      "height": 361
     }
    ]
   },
   "pitch": -18.8,
   "yaw": 179.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C763AAD1_E7FE_4427_41E3_C379DE8B3772",
 "data": {
  "label": "Koridor 3"
 },
 "maps": [
  {
   "hfov": 14.28,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 179.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -18.8
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B248CF12_A205_281C_41D3_DA122CA9F306, this.camera_EB745CF1_FEC9_A11C_41EF_54C80CAD2E04); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "data": {
  "label": "Arrow 06b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.14,
   "image": "this.AnimatedImageResource_C4CF8A7F_E7F6_44DC_41E4_E139B0835158",
   "pitch": -18.08,
   "yaw": 175.66,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_F9FF86DA_E7FF_CC25_41C6_D9A58C022A55",
 "maps": [
  {
   "hfov": 8.14,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 175.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_5_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -18.08
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 29.6,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 1025,
      "height": 354
     }
    ]
   },
   "pitch": 16.28,
   "yaw": 1.97,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FE2B78F4_EE31_F3EC_41A8_2A5A09797AF7",
 "data": {
  "label": "Ruang Guru Wanita"
 },
 "maps": [
  {
   "hfov": 29.6,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 1.97,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 46,
      "height": 16
     }
    ]
   },
   "pitch": 16.28
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_E9EA7E45_FEC9_A107_41D7_FB95B6FEA794); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.94,
   "image": "this.AnimatedImageResource_C28E5D49_E7AA_3C24_41A0_1F8A2562C6EC",
   "pitch": -8.56,
   "yaw": 162.15,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BE70AA05_A205_6807_41CF_CD545B7F59E1",
 "maps": [
  {
   "hfov": 7.94,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 162.15,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -8.56
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E9F42E57_FEC9_A103_41D2_E83698923E5C); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.53,
   "image": "this.AnimatedImageResource_96E24410_A20B_381C_41D2_09F7DC805691",
   "pitch": -1.44,
   "yaw": 28.26,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8F6181EC_A205_F804_41E0_F3C780DF2734",
 "maps": [
  {
   "hfov": 7.53,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 28.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -1.44
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E9C4BE60_FEC9_A13C_41DF_5698E87E529E); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Koridor Lapangan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 453,
      "height": 361
     }
    ]
   },
   "pitch": -0.41,
   "yaw": 28.25,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C256526B_E7A9_C4E4_41D7_83CFD8FF8513",
 "maps": [
  {
   "hfov": 13.64,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 28.25,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -0.41
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.8,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 159,
      "height": 160
     }
    ]
   },
   "pitch": 2.47,
   "yaw": -94.47
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C23B6D27_E7AE_3C6B_41D4_3753A1AD8825",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 4.8,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -94.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 2.47
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.06,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 238,
      "height": 200
     }
    ]
   },
   "pitch": 10.01,
   "yaw": 103.82
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C2FCE644_E7AE_CC2D_41C5_7373CACA2727",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 7.06,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 103.82,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": 10.01
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_E9FA4E4E_FEC9_A105_41ED_BBC8ECC27162); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Depan Sekolah"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.78,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 461,
      "height": 361
     }
    ]
   },
   "pitch": -6.47,
   "yaw": 163.54,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C21E260F_E7AF_CC3C_41E7_48FE43D12BCB",
 "maps": [
  {
   "hfov": 13.78,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 163.54,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -6.47
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 18.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 629,
      "height": 233
     }
    ]
   },
   "pitch": 3.88,
   "yaw": -92.69,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F750E6BA_EE57_1BCF_41C2_77ECCBC3C461",
 "data": {
  "label": "Ruang Tata Usaha"
 },
 "maps": [
  {
   "hfov": 18.89,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -92.69,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 43,
      "height": 16
     }
    ]
   },
   "pitch": 3.88
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 17.34,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 588,
      "height": 290
     }
    ]
   },
   "pitch": 11.54,
   "yaw": 105.62,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F72E77FE_EE51_F947_4180_FE73B2FD1B30",
 "data": {
  "label": "Ruang Kurikulum"
 },
 "maps": [
  {
   "hfov": 17.34,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 105.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": 11.54
  }
 ]
},
{
 "progressBarBorderColor": "#0066FF",
 "data": {
  "name": "Viewer 4"
 },
 "progressBackgroundColorDirection": "vertical",
 "id": "ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9E",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "paddingLeft": 0,
 "playbackBarHeadOpacity": 1,
 "progressBorderColor": "#FFFFFF",
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "width": "100.034%",
 "minHeight": 1,
 "toolTipFontSize": 12,
 "toolTipOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "playbackBarRight": 0,
 "playbackBarHeight": 10,
 "minWidth": 1,
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "playbackBarBorderRadius": 0,
 "height": "100%",
 "toolTipShadowColor": "#333333",
 "playbackBarHeadBorderRadius": 0,
 "transitionMode": "blending",
 "class": "ViewerArea",
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadShadowHorizontalLength": 0,
 "shadow": false,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "show": "this.setMediaBehaviour(this.playList_EBE4ECAC_FEC9_A105_41EC_04C72FDD5BD5, 0); this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9EVideoPlayer.play()",
 "playbackBarBorderSize": 0,
 "toolTipShadowHorizontalLength": 0,
 "propagateClick": false,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontFamily": "Arial",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#006600",
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "paddingRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressRight": 0,
 "borderSize": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "toolTipFontColor": "#606060",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "displayTooltipInTouchScreens": true,
 "vrPointerColor": "#FFFFFF",
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "toolTipBorderSize": 1,
 "toolTipPaddingTop": 4,
 "toolTipPaddingLeft": 6,
 "progressBorderRadius": 0,
 "paddingTop": 0,
 "toolTipDisplayTime": 600,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "paddingBottom": 0,
 "toolTipPaddingRight": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadHeight": 15,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "transitionDuration": 500,
 "progressBackgroundColorRatios": [
  0.01
 ]
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81.jpg",
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, false, 0, null, null, false)",
 "height": "75%",
 "width": "25%",
 "rollOverIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_rollover.jpg",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81_pressed.jpg",
 "class": "IconButton",
 "data": {
  "name": "X"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B248CF12_A205_281C_41D3_DA122CA9F306_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_E82FEE1B_FEC9_A103_41CF_B4C8D6DB5CD2); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Koridor 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.88,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 292,
      "height": 261
     }
    ]
   },
   "pitch": -26.32,
   "yaw": 172.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C708ECB3_E7EA_5C6B_41A9_8C3DB358396A",
 "maps": [
  {
   "hfov": 7.88,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 172.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -26.32
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F, this.camera_E84F2DF8_FEC9_A30D_41D6_9E2908077F9F); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "data": {
  "label": "Koridor 4"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 377,
      "height": 355
     }
    ]
   },
   "pitch": -21.57,
   "yaw": 2.32,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F835EAF3_E7EA_C5E4_41DC_94134FC0FCE8",
 "maps": [
  {
   "hfov": 10.55,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 2.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -21.57
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_E839EE2B_FEC9_A103_41D5_971674A0D0C1); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.3,
   "image": "this.AnimatedImageResource_C2485FEB_E7FE_DBE4_4194_50117B994B48",
   "pitch": -27.02,
   "yaw": 172.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_F9C8BE2B_E7F6_7C64_41C8_49D91C25E5A3",
 "maps": [
  {
   "hfov": 7.3,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 172.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -27.02
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.25,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 219,
      "height": 185
     }
    ]
   },
   "pitch": 18.33,
   "yaw": -86.46
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F9F82401_E7FA_4C24_41E8_73D152CB01D4",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 6.25,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -86.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_5_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 18.33
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F, this.camera_E85F5E07_FEC9_A103_41C7_49405DC5AD84); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.27,
   "image": "this.AnimatedImageResource_F7B2F19D_EE31_19C5_41E0_AAD2304537F1",
   "pitch": -22.6,
   "yaw": 0.23,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_F7A0DD56_EE51_0946_41D1_2E679082C97F",
 "maps": [
  {
   "hfov": 12.27,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 0.23,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_6_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -22.6
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 19.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 688,
      "height": 293
     }
    ]
   },
   "pitch": 19.61,
   "yaw": -85.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F6C3BA20_EE51_0AFA_41D7_7B0926ED47F6",
 "data": {
  "label": "Ruang Guru Laki Laki"
 },
 "maps": [
  {
   "hfov": 19.51,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -85.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 37,
      "height": 16
     }
    ]
   },
   "pitch": 19.61
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178, this.camera_EA931F3A_FEC9_BF0C_41CF_60C8D79B1885); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "data": {
  "label": "Circle Door 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.39,
   "image": "this.AnimatedImageResource_8B182454_A205_1805_41CD_7BDC5EED9EBE",
   "pitch": 1.46,
   "yaw": -0.78,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B6583EC1_A21D_687C_41B3_41F06A05AA71",
 "maps": [
  {
   "hfov": 9.39,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.78,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 1.46
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C076C_A205_1804_41D2_538D3D707E06, this.camera_EA639F4C_FEC9_BF04_41E8_FFF4E0887B70); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "data": {
  "label": "Circle Point 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.52,
   "image": "this.AnimatedImageResource_8B1BF454_A205_1805_41C4_9D94244CA223",
   "pitch": -3.33,
   "yaw": 94.84,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_836FDD7C_A205_E804_41A6_3EC2A7585207",
 "maps": [
  {
   "hfov": 6.52,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 94.84,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -3.33
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A, this.camera_EA864F27_FEC9_BF04_41E9_AA72CB6053F7); this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.96,
   "image": "this.AnimatedImageResource_FCED004C_E4BE_C43D_41DE_97E9E5F02230",
   "pitch": -13.78,
   "yaw": -80.42,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_906748ED_A21D_6804_41C7_33343DD77563",
 "maps": [
  {
   "hfov": 8.96,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -80.42,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -13.78
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178, this.camera_EA6B1F43_FEC9_BF7C_41EA_F1BD6C8C400B); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "data": {
  "label": "Lobby"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.49,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 215,
      "height": 423
     }
    ]
   },
   "pitch": 2.3,
   "yaw": 0.09,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F1AEFACB_E4B6_4424_4194_3B3F2C05609E",
 "maps": [
  {
   "hfov": 6.49,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 0.09,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 31
     }
    ]
   },
   "pitch": 2.3
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C076C_A205_1804_41D2_538D3D707E06, this.camera_EA7EAF55_FEC9_BF04_41E9_97C782A45289); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "data": {
  "label": "Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.97,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 265,
      "height": 308
     }
    ]
   },
   "pitch": -2.01,
   "yaw": 95.21,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F2E680E6_E4BB_C5ED_41E3_32FF7732D059",
 "maps": [
  {
   "hfov": 7.97,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 95.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 18
     }
    ]
   },
   "pitch": -2.01
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415AC0_A205_E87C_41CB_D98931E9456A, this.camera_EA995F31_FEC9_BF1C_41E8_EEFA6C19DB93); this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "data": {
  "label": "Gerbang Depan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.77,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 400,
      "height": 247
     }
    ]
   },
   "pitch": -12.32,
   "yaw": -80.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F1E64C00_E4BA_5C25_41E9_A3B7E2953E39",
 "maps": [
  {
   "hfov": 11.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -80.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 25,
      "height": 16
     }
    ]
   },
   "pitch": -12.32
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24D4479_A207_180C_41D0_6032F439863E, this.camera_E8AD208D_FEC9_A104_41E8_055127187855); this.mainPlayList.set('selectedIndex', 26)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.54,
   "image": "this.AnimatedImageResource_8B1AD456_A205_1804_41CB_4B08D39DF9DB",
   "pitch": 0.31,
   "yaw": 113.68,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_86B3F3D6_A205_3805_41CE_3D79175BFE4E",
 "maps": [
  {
   "hfov": 7.54,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 113.68,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 0.31
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F8790_A207_381C_418A_3897B760D4B0, this.camera_E8C1E07B_FEC9_A10C_41C2_C27D52C6911A); this.mainPlayList.set('selectedIndex', 24)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 5.88,
   "image": "this.AnimatedImageResource_C26B52C1_E7EA_C424_41E0_CCB449099490",
   "pitch": -3.06,
   "yaw": -21.81,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_873902D4_A205_1804_41B1_F19845EAD1C4",
 "maps": [
  {
   "hfov": 5.88,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -21.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -3.06
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415637_A205_1803_41E3_3257383F7728, this.camera_E8E44069_FEC9_A10C_41D2_6C6BEC9A67A9); this.mainPlayList.set('selectedIndex', 23)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.75,
   "image": "this.AnimatedImageResource_C26AE2C1_E7EA_C424_41C2_9F1E06E0FDF4",
   "pitch": -15.58,
   "yaw": 53.97,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_87E93EA1_A205_283C_41D4_D80DFA43A4BA",
 "maps": [
  {
   "hfov": 8.75,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 53.97,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -15.58
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63, this.camera_E88EA09F_FEC9_A104_41EC_A9839B64E6F6); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.99,
   "image": "this.AnimatedImageResource_C26A02C1_E7EA_C424_41E7_CB097CDE6BEC",
   "pitch": -7.98,
   "yaw": -131.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_919CA55E_A205_7804_41D3_D8AC14805511",
 "maps": [
  {
   "hfov": 7.99,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -131.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -7.98
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63, this.camera_E89940A8_FEC9_A10C_41EC_282FAF25AA74); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "data": {
  "label": "Depan Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 501,
      "height": 362
     }
    ]
   },
   "pitch": -8.88,
   "yaw": -129.95,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F8164CEC_E796_5DFD_41B6_6A4EE730088D",
 "maps": [
  {
   "hfov": 14.93,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -129.95,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -8.88
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F8790_A207_381C_418A_3897B760D4B0, this.camera_E8D23084_FEC9_A104_41E8_9EB0B4D4B4EC); this.mainPlayList.set('selectedIndex', 24)"
  }
 ],
 "data": {
  "label": "Labkom"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 274,
      "height": 362
     }
    ]
   },
   "pitch": -2.64,
   "yaw": -20.95,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C6418E75_E796_3CEC_41AC_522464474459",
 "maps": [
  {
   "hfov": 8.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -20.95,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 21
     }
    ]
   },
   "pitch": -2.64
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B24D4479_A207_180C_41D0_6032F439863E, this.camera_E8BDD095_FEC9_A104_41E3_4D858C9B36BB); this.mainPlayList.set('selectedIndex', 26)"
  }
 ],
 "data": {
  "label": "RPS Otomotif"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.37,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 444,
      "height": 362
     }
    ]
   },
   "pitch": 1.22,
   "yaw": 115.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C4A41619_E797_CC24_41E5_938C2E7F42B0",
 "maps": [
  {
   "hfov": 13.37,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 115.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 19,
      "height": 16
     }
    ]
   },
   "pitch": 1.22
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2415637_A205_1803_41E3_3257383F7728, this.camera_E8F69072_FEC9_A11C_41E3_B56978B66B8A); this.mainPlayList.set('selectedIndex', 23)"
  }
 ],
 "data": {
  "label": "Koridor 2 Kampus 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 17.58,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 605,
      "height": 303
     }
    ]
   },
   "pitch": -15.17,
   "yaw": 56.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F9BB6ABF_E796_C45B_4191_96D04C3D29F7",
 "maps": [
  {
   "hfov": 17.58,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 56.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 31,
      "height": 16
     }
    ]
   },
   "pitch": -15.17
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0, this.camera_EB2FCD0B_FEC9_A30C_41E9_DE767576AA47); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "data": {
  "label": "Circle Arrow 07"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.39,
   "image": "this.AnimatedImageResource_CC279101_E7AA_4424_41D2_860592E4E1CD",
   "pitch": 1.9,
   "yaw": 65.48,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8225220E_A205_1804_41DE_9D68AB58BDF9",
 "maps": [
  {
   "hfov": 6.39,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 65.48,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 1.9
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C, this.camera_EB403CF9_FEC9_A10C_41E6_59D24B3F9492); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 10.61,
   "image": "this.AnimatedImageResource_CC273101_E7AA_4424_41E6_998E4E93A4D1",
   "pitch": -16.34,
   "yaw": 161.63,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_82D29182_A205_18FC_41E0_3F3D7C72F4A1",
 "maps": [
  {
   "hfov": 10.61,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 161.63,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -16.34
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C, this.camera_EB5C8D02_FEC9_A0FD_41E8_B7677F6CE0F5); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "data": {
  "label": "Lapangan Belakang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.67,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 507,
      "height": 361
     }
    ]
   },
   "pitch": -16.18,
   "yaw": 161.86,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C25F7778_E796_4CE5_41CF_1773F7D45FF3",
 "maps": [
  {
   "hfov": 14.67,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 161.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 22,
      "height": 16
     }
    ]
   },
   "pitch": -16.18
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 26.67,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 892,
      "height": 211
     }
    ]
   },
   "pitch": 6.76,
   "yaw": -7.17,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C2921B4F_E796_C43C_41E6_85638395B69B",
 "data": {
  "label": "Masjid SMK Nuurul Muttaqiin"
 },
 "maps": [
  {
   "hfov": 26.67,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -7.17,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 67,
      "height": 16
     }
    ]
   },
   "pitch": 6.76
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.77,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 125,
      "height": 117
     }
    ]
   },
   "pitch": 4.99,
   "yaw": -9.16
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C58ACC34_E796_DC6D_41E5_E6BB05A20A2B",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.77,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -9.16,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": 4.99
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0, this.camera_EB398D14_FEC9_A304_41D7_3427A4C4888A); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "data": {
  "label": "Kantin"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.29,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 209,
      "height": 319
     }
    ]
   },
   "pitch": 2.22,
   "yaw": 66.03,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_CF8B540D_EED1_1EC5_41C7_CAC0F9CE0359",
 "maps": [
  {
   "hfov": 6.29,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 66.03,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 24
     }
    ]
   },
   "pitch": 2.22
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_E8F86D48_FEC9_A30D_41DC_8F152A364A2C); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.25,
   "image": "this.AnimatedImageResource_8B17C459_A205_180C_41B1_912C844B6D52",
   "pitch": -35.61,
   "yaw": -160.66,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BFE0DEAC_A27D_2805_41DB_71E51D6474D0",
 "maps": [
  {
   "hfov": 12.25,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -160.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -35.61
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2, this.camera_E8C59D6A_FEC9_A30D_41C7_17892000FBEE); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.31,
   "image": "this.AnimatedImageResource_C56DF350_E79E_4424_41DB_8F0C804B8C19",
   "pitch": -22.93,
   "yaw": 18.67,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BC4E621F_A27D_1804_41DD_587BD2558F14",
 "maps": [
  {
   "hfov": 9.31,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 18.67,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -22.93
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2425D36_A207_6804_41D0_FBE91881AE20_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE, this.camera_E8CA4D56_FEC9_A305_41E4_304B8014F3A5); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Koridor  2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 334,
      "height": 295
     }
    ]
   },
   "pitch": -34.37,
   "yaw": -159.56,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C551CB9D_E79A_C45C_41D9_A72E1404D97A",
 "maps": [
  {
   "hfov": 8.32,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -159.56,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -34.37
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2, this.camera_E8D7CD7D_FEC9_A307_41E3_4036698E2083); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "data": {
  "label": "Koridor Belakang 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 591,
      "height": 295
     }
    ]
   },
   "pitch": -22.29,
   "yaw": 21.1,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_D155F009_F92F_642D_41D1_F4C72F4F2BD4",
 "maps": [
  {
   "hfov": 16.47,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 21.1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -22.29
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB, this.camera_EB081D1C_FEC9_A304_41BF_2DC82D849A56); this.mainPlayList.set('selectedIndex', 25)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.14,
   "image": "this.AnimatedImageResource_C28D5D48_E7AA_3C24_41E8_DBAE6674F7DF",
   "pitch": -16.68,
   "yaw": -72.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8109868C_A20D_3805_41D1_C119BFAF19DD",
 "maps": [
  {
   "hfov": 9.14,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -72.43,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -16.68
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B306B14E_A205_1804_41E1_5A99D337EB63, this.camera_E8EA0D2E_FEC9_A305_41AB_4F01E38EAABA); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.68,
   "image": "this.AnimatedImageResource_C28D1D48_E7AA_3C24_419B_D60D00562CE0",
   "pitch": -17.18,
   "yaw": 23.84,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8696B881_A20D_28FC_41DC_6B0A29F7FFAE",
 "maps": [
  {
   "hfov": 7.68,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 23.84,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -17.18
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B244E9DE_A207_2804_41CB_B4E326521BEB, this.camera_EB186D25_FEC9_A304_41DE_D02D1ABAA903); this.mainPlayList.set('selectedIndex', 25)"
  }
 ],
 "data": {
  "label": "RPS Multimedia"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.07,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 486,
      "height": 285
     }
    ]
   },
   "pitch": -15.98,
   "yaw": -70.88,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C26AE0FD_E7AA_45DC_41E8_22478E6D4DA5",
 "maps": [
  {
   "hfov": 14.07,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -70.88,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -15.98
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 17.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 615,
      "height": 360
     }
    ]
   },
   "pitch": -17.74,
   "yaw": 26.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C386F0B5_E7AA_446F_4192_D4664EA20C51",
 "data": {
  "label": "Depan Kampus 2"
 },
 "maps": [
  {
   "hfov": 17.62,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 26.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -17.74
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773, this.camera_E854A0D6_FEC9_A105_41BC_4446B8D36274); this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.96,
   "image": "this.AnimatedImageResource_C32FBD57_E7EE_3C2C_41E9_8B1D60E5CB3E",
   "pitch": -10.59,
   "yaw": -3.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B86DEA7A_A21B_680C_41D8_74EC2348F3E4",
 "maps": [
  {
   "hfov": 6.96,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -10.59
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F, this.camera_E87420C4_FEC9_A105_41EB_2235D71C8626); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "data": {
  "label": "Circle Point 01c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.99,
   "image": "this.AnimatedImageResource_C5EA7A2A_E7E9_C465_41D5_6C24A45DA766",
   "pitch": -29.21,
   "yaw": 88.1,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BEA62286_A27B_1805_41B8_823E08B81DA8",
 "maps": [
  {
   "hfov": 8.99,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 88.1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 57,
      "height": 16
     }
    ]
   },
   "pitch": -29.21
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B24AD804_A204_E804_41BA_A341C831882D_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F, this.camera_E84470CD_FEC9_A107_41E4_7D16A4FFE38C); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "data": {
  "label": "Koridor 4"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 9.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 349,
      "height": 270
     }
    ]
   },
   "pitch": -28.41,
   "yaw": 89.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C49ADA83_E7EA_4424_41B1_6389FE9D3F17",
 "maps": [
  {
   "hfov": 9.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 89.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": -28.41
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 25.74,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 877,
      "height": 204
     }
    ]
   },
   "pitch": 12.76,
   "yaw": 153.52,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C4AF7431_E7E9_CC64_41E0_F98691FA630B",
 "data": {
  "label": "Ruang Sarana Pra sarana"
 },
 "maps": [
  {
   "hfov": 25.74,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 153.52,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 68,
      "height": 16
     }
    ]
   },
   "pitch": 12.76
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.32,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 110,
      "height": 96
     }
    ]
   },
   "pitch": 5.49,
   "yaw": 8.79
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FEE91720_EE3F_1E64_41D4_52D474E7229C",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.32,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 8.79,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_5_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 5.49
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23FA49A_A207_180C_41C8_67F0ADE92773, this.camera_E82670DF_FEC9_A103_41B7_F63CFEB1F8C1); this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "data": {
  "label": "Koridor Atas 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 491,
      "height": 236
     }
    ]
   },
   "pitch": -10.11,
   "yaw": -0.58,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FF27E27B_EE31_16E4_41EC_5D4B2B36E491",
 "maps": [
  {
   "hfov": 14.57,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.58,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 33,
      "height": 16
     }
    ]
   },
   "pitch": -10.11
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 9.44,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 320,
      "height": 295
     }
    ]
   },
   "pitch": 11.94,
   "yaw": -153.79,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F72D90C8_EE2F_374B_41EA_2DAAD5D4EEE2",
 "data": {
  "label": "Ruang BK"
 },
 "maps": [
  {
   "hfov": 9.44,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -153.79,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": 11.94
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.64,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_8_0.png",
      "class": "ImageResourceLevel",
      "width": 191,
      "height": 150
     }
    ]
   },
   "pitch": 10.99,
   "yaw": -154.13
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F7FA2990_EE2F_09DB_41EB_EA7C24DC328A",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 5.64,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -154.13,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_8_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 20,
      "height": 16
     }
    ]
   },
   "pitch": 10.99
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.32,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_9_0.png",
      "class": "ImageResourceLevel",
      "width": 110,
      "height": 96
     }
    ]
   },
   "pitch": 5.49,
   "yaw": 64.51
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F46A5105_EE31_36C5_41E7_6EB27D476C8D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.32,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 64.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_9_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 5.49
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 13.59,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_10_0.png",
      "class": "ImageResourceLevel",
      "width": 454,
      "height": 192
     }
    ]
   },
   "pitch": 6.68,
   "yaw": 10.41,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F545FCDE_EE33_0F46_41E8_264E6A94C094",
 "data": {
  "label": "RPS MPLB"
 },
 "maps": [
  {
   "hfov": 13.59,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 10.41,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_10_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 37,
      "height": 16
     }
    ]
   },
   "pitch": 6.68
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 15.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_11_0.png",
      "class": "ImageResourceLevel",
      "width": 510,
      "height": 192
     }
    ]
   },
   "pitch": 6.77,
   "yaw": 66.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F76CCBC0_EE33_09BB_41C3_EA3E42DBB8E6",
 "data": {
  "label": "Ruang Server"
 },
 "maps": [
  {
   "hfov": 15.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 66.2,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_11_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 42,
      "height": 16
     }
    ]
   },
   "pitch": 6.77
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 3.26,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_12_0.png",
      "class": "ImageResourceLevel",
      "width": 110,
      "height": 96
     }
    ]
   },
   "pitch": 11.42,
   "yaw": 150.93
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F4513572_EE33_395F_41C2_3A16994587EE",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 3.26,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 150.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_12_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 11.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178, this.camera_EA1EBFA6_FEC9_BF05_41E4_622EA6F8D1AA); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.31,
   "image": "this.AnimatedImageResource_96E3A411_A20B_381C_41BD_630966889A05",
   "pitch": -14.01,
   "yaw": -178.24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8E6DE4BC_A205_3805_41E0_F712426AAD11",
 "maps": [
  {
   "hfov": 7.31,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -178.24,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -14.01
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053, this.camera_EBE01FB7_FEC9_BF03_41DE_B6D27EC72204); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.92,
   "image": "this.AnimatedImageResource_E72523E1_E9CD_F36C_41D3_7F8DE9E0FCFC",
   "pitch": -9.84,
   "yaw": -12.89,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8CCBD247_A20F_1803_41DF_07790845613D",
 "maps": [
  {
   "hfov": 11.92,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -12.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -9.84
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CC998_A205_680C_41E2_17008DAD1429, this.camera_EBCBCFC9_FEC9_BF0F_41E8_7696B09C7E21); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.21,
   "image": "this.AnimatedImageResource_E726B3E1_E9CD_F36C_41E4_22E46F7BFB2C",
   "pitch": -14.13,
   "yaw": -88.56,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_90B45926_A207_2804_41C3_9FCA743C7424",
 "maps": [
  {
   "hfov": 11.21,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -88.56,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -14.13
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.65,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 254,
      "height": 225
     }
    ]
   },
   "pitch": 1.95,
   "yaw": 103.94
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C268AF3E_E7AA_3C5D_41C4_DD896DC694AC",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 7.65,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 103.94,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 1.95
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178, this.camera_EBEA5FAE_FEC9_BF05_41E5_E62C48E2796B); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "data": {
  "label": "Lobby"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 251,
      "height": 359
     }
    ]
   },
   "pitch": -12.93,
   "yaw": -176.72,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C2BE94EF_E7AB_CDFC_41DB_2206EECEDF3A",
 "maps": [
  {
   "hfov": 7.38,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -176.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 22
     }
    ]
   },
   "pitch": -12.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 22.11,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 736,
      "height": 319
     }
    ]
   },
   "pitch": 3.17,
   "yaw": 105.57,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_C060CB3A_E7AA_4465_41BB_FEAFE6043EC4",
 "data": {
  "label": "Unit Kesehatan Sekolah"
 },
 "maps": [
  {
   "hfov": 22.11,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 105.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 36,
      "height": 16
     }
    ]
   },
   "pitch": 3.17
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CE99D_A207_6804_41CE_B029CBD3C053, this.camera_EBFC4FC0_FEC9_BF7D_41E9_0B2BFF7F2669); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Lapangan Upacara"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.02,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 540,
      "height": 354
     }
    ]
   },
   "pitch": -9.91,
   "yaw": -11.49,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C3FF9BD5_E7AA_442F_41EA_5631BE14F2AA",
 "maps": [
  {
   "hfov": 16.02,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -11.49,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 24,
      "height": 16
     }
    ]
   },
   "pitch": -9.91
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23CC998_A205_680C_41E2_17008DAD1429, this.camera_EBC60FD1_FEC9_BF1F_41EE_27953DCE9A83); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "data": {
  "label": "Koridor 1"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 288,
      "height": 281
     }
    ]
   },
   "pitch": -12.51,
   "yaw": -87.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FB3E6913_EE77_16DD_41C8_83D0497F2FAA",
 "maps": [
  {
   "hfov": 8.46,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -87.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -12.51
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_E8628DD7_FEC9_A304_41E8_B6D88D5A8AC9); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Arrow 06c Left"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 20,
   "image": "this.AnimatedImageResource_F7393BFA_EE77_094F_41D5_F668833959F9",
   "pitch": -22.26,
   "yaw": -107.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_8E9FFF53_A20B_281C_41D2_91D7A579159F",
 "maps": [
  {
   "hfov": 20,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -107.65,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -22.26
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E8808DB0_FEC9_A31C_41CC_E0C029ADC170); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.96,
   "image": "this.AnimatedImageResource_C26CB2C2_E7EA_C424_41E9_E8E2D95930ED",
   "pitch": -17.15,
   "yaw": 93.32,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8F0753D5_A20B_1807_41E2_7E04039388E6",
 "maps": [
  {
   "hfov": 12.96,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 93.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -17.15
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23CC998_A205_680C_41E2_17008DAD1429_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_898A1349_A207_180F_41AA_D8DE1B48C20A, this.camera_E8932DC3_FEC9_A37C_41D4_674CF49DD162); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "data": {
  "label": "Koridor Lapangan"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 16.01,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 556,
      "height": 362
     }
    ]
   },
   "pitch": -16.93,
   "yaw": 95.8,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_F95BC10E_E7EB_C43C_41E6_ECAEA8EFFA28",
 "maps": [
  {
   "hfov": 16.01,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 95.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 24,
      "height": 16
     }
    ]
   },
   "pitch": -16.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_E87D6DE5_FEC9_A304_41D8_5D8C6DF3DF5C); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Gerbang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.67,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 417,
      "height": 361
     }
    ]
   },
   "pitch": -21.79,
   "yaw": -103.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C6076213_E7EA_4424_4193_F6F3F672933A",
 "maps": [
  {
   "hfov": 11.67,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -103.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": -21.79
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Arrow 06c Right"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 19.56,
   "image": "this.AnimatedImageResource_F7385BFA_EE77_094F_41D1_C9D1533BFE5F",
   "pitch": -22.48,
   "yaw": -79.34,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FDA30A40_EE6F_0ABB_41E9_0F77A01C08F2",
 "maps": [
  {
   "hfov": 19.56,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -79.34,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -22.48
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "data": {
  "label": "Koridor 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.13,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 400,
      "height": 360
     }
    ]
   },
   "pitch": -22.3,
   "yaw": -78.22,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FA8BD14E_EE71_1947_41CB_801D82B45455",
 "maps": [
  {
   "hfov": 11.13,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -78.22,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 17,
      "height": 16
     }
    ]
   },
   "pitch": -22.3
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.97,
   "image": "this.AnimatedImageResource_E6C03048_F8EE_E42B_41CB_A8C16DCD27BF",
   "pitch": -8.33,
   "yaw": 30.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_EE6A7D26_F8F5_3C67_41D4_366C954C9FA5",
 "maps": [
  {
   "hfov": 11.97,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 30.06,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_6_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -8.33
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "data": {
  "label": "Lapangan Upacara"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 13.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_7_0.png",
      "class": "ImageResourceLevel",
      "width": 453,
      "height": 253
     }
    ]
   },
   "pitch": -7.52,
   "yaw": 30.27,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_EE24161D_F8F6_EC25_41E0_B601F7B573D5",
 "maps": [
  {
   "hfov": 13.51,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 30.27,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_7_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 28,
      "height": 15
     }
    ]
   },
   "pitch": -7.52
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C, this.camera_E9AD5138_FEC9_A30D_41EA_4FF6BC7D0A42); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.16,
   "image": "this.AnimatedImageResource_C1A461B8_E799_C465_41E9_41EF707263C6",
   "pitch": -17.27,
   "yaw": 179.75,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_BD6011E1_A27D_183F_41C0_488C9BE51D47",
 "maps": [
  {
   "hfov": 8.16,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 179.75,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -17.27
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20, this.camera_E98E915C_FEC9_A305_41E2_4BFD5B77D37E); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "data": {
  "label": "Koridor Belakang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 14.84,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 532,
      "height": 286
     }
    ]
   },
   "pitch": -22.11,
   "yaw": 0.09,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C219B1F9_E7E9_C7E4_41EC_8C63FA0705A5",
 "maps": [
  {
   "hfov": 14.84,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 0.09,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -22.11
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C, this.camera_E9BFA147_FEC9_A303_41AF_244ACA27B0D6); this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "data": {
  "label": "Lapangan Belakang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 15.63,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 544,
      "height": 362
     }
    ]
   },
   "pitch": -17.52,
   "yaw": 179.09,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C498965F_E796_4CDC_41BB_15F25684DC14",
 "maps": [
  {
   "hfov": 15.63,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 179.09,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 24,
      "height": 16
     }
    ]
   },
   "pitch": -17.52
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2425D36_A207_6804_41D0_FBE91881AE20, this.camera_E999016B_FEC9_A303_41C6_8A33651FB216); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "data": {
  "label": "Arrow 06c Left"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 8.22,
   "image": "this.AnimatedImageResource_C56C3350_E79E_4424_41DF_71ED15354C41",
   "pitch": -22.11,
   "yaw": -1.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_C57CDDDD_E797_DFDC_41C6_DA09AF1EACBE",
 "maps": [
  {
   "hfov": 8.22,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -22.11
  }
 ]
},
{
 "progressBarBorderColor": "#0066FF",
 "data": {
  "name": "Viewer photoalbum 1"
 },
 "progressBackgroundColorDirection": "vertical",
 "id": "ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
 "left": "0%",
 "playbackBarBottom": 0,
 "paddingLeft": 0,
 "playbackBarHeadOpacity": 1,
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "width": "100%",
 "minHeight": 1,
 "toolTipFontSize": "12px",
 "toolTipOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "playbackBarRight": 0,
 "playbackBarHeight": 10,
 "minWidth": 1,
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "playbackBarBorderRadius": 0,
 "height": "100%",
 "toolTipShadowColor": "#333333",
 "playbackBarHeadBorderRadius": 0,
 "transitionMode": "blending",
 "class": "ViewerArea",
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadShadowHorizontalLength": 0,
 "shadow": false,
 "toolTipShadowOpacity": 1,
 "progressLeft": 0,
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipFontStyle": "normal",
 "toolTipTextShadowHorizontalLength": 0,
 "show": "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C.bind('hide', function(e){ e.source.unbind('hide', arguments.callee, this); this.playList_EBE62CAB_FEC9_A103_41CA_E47BCE5577A1.set('selectedIndex', -1); }, this); this.playList_EBE62CAB_FEC9_A103_41CA_E47BCE5577A1.set('selectedIndex', 0)",
 "playbackBarBorderSize": 0,
 "toolTipShadowHorizontalLength": 0,
 "propagateClick": false,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontFamily": "Arial",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#006600",
 "toolTipTextShadowOpacity": 0.21,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "toolTipTextShadowVerticalLength": 0,
 "vrPointerSelectionTime": 2000,
 "paddingRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "progressRight": 0,
 "borderSize": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "transparent",
 "toolTipFontColor": "#FFFFFF",
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "top": "0%",
 "playbackBarOpacity": 1,
 "displayTooltipInTouchScreens": true,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "vrPointerColor": "#FFFFFF",
 "playbackBarHeadShadowVerticalLength": 0,
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "toolTipBorderSize": 1,
 "toolTipPaddingTop": 4,
 "toolTipPaddingLeft": 6,
 "progressBorderRadius": 0,
 "paddingTop": 0,
 "toolTipDisplayTime": 600,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "paddingBottom": 0,
 "toolTipPaddingRight": 6,
 "toolTipBorderRadius": 1,
 "borderRadius": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadHeight": 15,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "transitionDuration": 500,
 "progressBackgroundColorRatios": [
  0.01
 ]
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
 "left": 10,
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482.png",
 "bottom": "20%",
 "mode": "push",
 "minWidth": 50,
 "horizontalAlign": "center",
 "width": "14.22%",
 "top": "20%",
 "rollOverIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_rollover.png",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482_pressed.png",
 "class": "IconButton",
 "data": {
  "name": "IconButton <"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
 "paddingRight": 0,
 "right": 10,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510.png",
 "bottom": "20%",
 "mode": "push",
 "minWidth": 50,
 "horizontalAlign": "center",
 "width": "14.22%",
 "top": "20%",
 "rollOverIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_rollover.png",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510_pressed.png",
 "class": "IconButton",
 "data": {
  "name": "IconButton >"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_E9E32103_FEC9_A303_41E2_3B4C41A59FD4); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Arrow 06b"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.81,
   "image": "this.AnimatedImageResource_F877C2A5_E796_C46C_41E5_D3CD2F5D6141",
   "pitch": -10.92,
   "yaw": 106.68,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B7AF9320_A20D_F83D_41DE_E2C837ADCA41",
 "maps": [
  {
   "hfov": 6.81,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 106.68,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -10.92
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_E9CD5116_FEC9_A305_41E5_1949520A088C); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Circle Arrow 07"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 6.72,
   "image": "this.AnimatedImageResource_F87722A5_E796_C46C_41C3_733E535ABAA4",
   "pitch": 2.73,
   "yaw": 4.5,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_B45CA410_A23B_381C_41D7_28DBE4F2A72D",
 "maps": [
  {
   "hfov": 6.72,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 4.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 2.73
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B2408419_A205_380C_41DE_2316E8BCC36C, this.camera_E9D2F129_FEC9_A30F_41EA_295D2B5ACB98); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "data": {
  "label": "Gerbang"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 7.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 249,
      "height": 330
     }
    ]
   },
   "pitch": 3.38,
   "yaw": 5.05,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FD6AA64D_E7AE_4C3C_41B8_46BB10EE9ED4",
 "maps": [
  {
   "hfov": 7.5,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 5.05,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 21
     }
    ]
   },
   "pitch": 3.38
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC, this.camera_E9FD210D_FEC9_A307_41D2_E11F5E0BCD94); this.mainPlayList.set('selectedIndex', 0)"
  }
 ],
 "data": {
  "label": "Depan Sekolah"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 11.58,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 390,
      "height": 266
     }
    ]
   },
   "pitch": -9.93,
   "yaw": 107.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FD43F513_E7AA_4C24_41E9_D5B8EB500C46",
 "maps": [
  {
   "hfov": 11.58,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 107.2,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 23,
      "height": 16
     }
    ]
   },
   "pitch": -9.93
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706, this.camera_E972EEA0_FEC9_A13C_41E6_32B8FFB0B6F2); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "data": {
  "label": "Arrow 06c"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 12.86,
   "image": "this.AnimatedImageResource_C4FD23A1_E79A_4464_41E1_147244D144B1",
   "pitch": -33.91,
   "yaw": -165.71,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 100
  }
 ],
 "id": "overlay_8293B807_A207_2804_41C1_D99612DAF3D8",
 "maps": [
  {
   "hfov": 12.86,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -165.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -33.91
  }
 ]
},
{
 "rotate": false,
 "class": "TripodCapPanoramaOverlay",
 "angle": 0,
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_tcap0.png",
    "class": "ImageResourceLevel",
    "width": 500,
    "height": 500
   }
  ]
 },
 "hfov": 30,
 "id": "panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_tcap0",
 "distance": 50,
 "inertia": false
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "items": [
  {
   "hfov": 9.69,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 330,
      "height": 388
     }
    ]
   },
   "pitch": 13.42,
   "yaw": -3.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_FBE33191_E79A_4424_41E2_5F3A6E08FFBB",
 "data": {
  "label": "Kantin"
 },
 "maps": [
  {
   "hfov": 9.69,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_1_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 18
     }
    ]
   },
   "pitch": 13.42
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.76,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 296,
      "height": 250
     }
    ]
   },
   "pitch": 10.77,
   "yaw": -3.43
  }
 ],
 "useHandCursor": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "id": "overlay_F86AFDA6_E799_FC6C_41A0_DA5A88F824F6",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "hfov": 8.76,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.43,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 18,
      "height": 16
     }
    ]
   },
   "pitch": 10.77
  }
 ]
},
{
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_B23F91E9_A207_F80F_41A6_480D6F52A706, this.camera_E94C0EA8_FEC9_A10C_41D0_8EF1D4573038); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "data": {
  "label": "Lapangan Belakang 2"
 },
 "useHandCursor": true,
 "items": [
  {
   "hfov": 15.68,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 614,
      "height": 363
     }
    ]
   },
   "pitch": -31.91,
   "yaw": -162.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50
  }
 ],
 "id": "overlay_FDFD1F33_EE53_0ADD_41E0_F3D07C7F92BD",
 "maps": [
  {
   "hfov": 15.68,
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -162.85,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 27,
      "height": 16
     }
    ]
   },
   "pitch": -31.91
  }
 ]
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "propagateClick": false,
 "data": {
  "name": "text 2"
 },
 "id": "Label_0C5F23A8_3BA0_A6FF_419F_468451E37918",
 "left": 0,
 "paddingRight": 0,
 "fontColor": "#FFFFFF",
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 236,
 "textShadowOpacity": 1,
 "horizontalAlign": "left",
 "text": "CISURUPAN",
 "minHeight": 1,
 "textShadowHorizontalLength": 0,
 "verticalAlign": "top",
 "top": 66,
 "minWidth": 1,
 "fontSize": 18,
 "textShadowColor": "#000000",
 "height": 32,
 "textShadowVerticalLength": 0,
 "paddingTop": 0,
 "fontStyle": "normal",
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Label",
 "borderRadius": 0,
 "fontWeight": "normal",
 "textShadowBlurRadius": 10
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "propagateClick": false,
 "data": {
  "name": "Label Company Name"
 },
 "id": "Label_0E9CEE5D_36F3_E64E_419C_5A94FA5D3CA1",
 "left": 20,
 "paddingRight": 0,
 "fontColor": "#FFFFFF",
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 450,
 "horizontalAlign": "left",
 "text": "VIRTUAL TOUR",
 "minHeight": 1,
 "verticalAlign": "middle",
 "top": "0%",
 "minWidth": 1,
 "fontSize": 31,
 "height": 60,
 "paddingTop": 0,
 "fontStyle": "normal",
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Label",
 "borderRadius": 0,
 "fontWeight": "bold"
},
{
 "propagateClick": true,
 "scrollBarWidth": 10,
 "id": "Container_0542AAAA_3AA3_A6F3_41B2_0E208ADBBBE1",
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "0%",
 "paddingLeft": 0,
 "children": [
  "this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09",
  "this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE",
  "this.Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "width": 1199.05,
 "minHeight": 1,
 "horizontalAlign": "right",
 "verticalAlign": "middle",
 "scrollBarOpacity": 0.5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "height": 60,
 "top": "0%",
 "gap": 3,
 "layout": "horizontal",
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "Container",
 "borderRadius": 0,
 "overflow": "scroll",
 "data": {
  "name": "-button set container"
 }
},
{
 "transparencyActive": true,
 "maxHeight": 101,
 "propagateClick": false,
 "id": "IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 44,
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_7B212C50_3AA0_A1AF_41C5_F659ED22BD52.png",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, true, 0, null, null, false)",
 "height": 44,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "IconButton",
 "borderRadius": 0,
 "cursor": "hand",
 "maxWidth": 101,
 "data": {
  "name": "IconButton Info"
 }
},
{
 "transparencyActive": true,
 "maxHeight": 101,
 "propagateClick": false,
 "id": "IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 44,
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_7B21DC51_3AA0_A251_41B1_CEAABC2475F8.png",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, true, 0, null, null, false)",
 "height": 44,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "IconButton",
 "borderRadius": 0,
 "cursor": "hand",
 "maxWidth": 101,
 "data": {
  "name": "IconButton Thumblist"
 }
},
{
 "transparencyActive": true,
 "maxHeight": 101,
 "propagateClick": false,
 "id": "IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 44,
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_7B21CC51_3AA0_A251_41C9_1ABF5F74EDA0.png",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, true, 0, null, null, false)",
 "height": 44,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "IconButton",
 "borderRadius": 0,
 "cursor": "hand",
 "maxWidth": 101,
 "data": {
  "name": "IconButton Location"
 }
},
{
 "transparencyActive": true,
 "maxHeight": 101,
 "propagateClick": false,
 "id": "IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 44,
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_7B21FC51_3AA0_A251_41CC_46CDE74591EA.png",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, true, 0, null, null, false)",
 "height": 44,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "IconButton",
 "borderRadius": 0,
 "cursor": "hand",
 "maxWidth": 101,
 "data": {
  "name": "IconButton Photoalbum"
 }
},
{
 "transparencyActive": true,
 "maxHeight": 101,
 "propagateClick": false,
 "id": "IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "width": 44,
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_7B200C51_3AA0_A251_41CC_7E57609B3C93.png",
 "minWidth": 1,
 "mode": "push",
 "click": "this.setComponentVisibility(this.Container_06C41BA5_1140_A63F_41AE_B0CBD78DEFDC, true, 0, null, null, false)",
 "height": 44,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "paddingBottom": 0,
 "class": "IconButton",
 "borderRadius": 0,
 "cursor": "hand",
 "maxWidth": 101,
 "data": {
  "name": "IconButton Video"
 }
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_062A782F_1140_E20B_41AF_B3E5DE341773",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "15%",
 "children": [
  "this.Image_EA2A0536_F8F5_6C67_41E7_F559E023A49C"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 0,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "left",
 "verticalAlign": "top",
 "top": "22.88%",
 "scrollBarOpacity": 0.5,
 "bottom": "16.28%",
 "contentOpaque": false,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 25,
 "gap": 0,
 "shadowVerticalLength": 0,
 "layout": "horizontal",
 "paddingTop": 0,
 "shadowOpacity": 0.3,
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "propagateClick": false
},
{
 "propagateClick": false,
 "scrollBarWidth": 10,
 "id": "Container_062A9830_1140_E215_41A7_5F2BBE5C20E4",
 "left": "15%",
 "scrollBarColor": "#000000",
 "paddingRight": 20,
 "right": "15%",
 "paddingLeft": 0,
 "children": [
  "this.IconButton_062A8830_1140_E215_419D_3439F16CCB3E"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "horizontalAlign": "right",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "height": "10%",
 "top": "22.77%",
 "gap": 10,
 "layout": "vertical",
 "paddingTop": 20,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_39A197B1_0C06_62AF_419A_D15E4DDD2528",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "15%",
 "children": [
  "this.Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
  "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 0,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "center",
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "10%",
 "contentOpaque": false,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 25,
 "gap": 10,
 "shadowVerticalLength": 0,
 "layout": "absolute",
 "paddingTop": 0,
 "shadowOpacity": 0.3,
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "visible",
 "data": {
  "name": "Global"
 },
 "propagateClick": false
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_221C1648_0C06_E5FD_4180_8A2E8B66315E",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "15%",
 "children": [
  "this.WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 0,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "left",
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "10%",
 "contentOpaque": false,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 25,
 "gap": 10,
 "shadowVerticalLength": 0,
 "layout": "horizontal",
 "paddingTop": 0,
 "shadowOpacity": 0.3,
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "propagateClick": false
},
{
 "propagateClick": false,
 "scrollBarWidth": 10,
 "id": "Container_221B3648_0C06_E5FD_4199_FCE031AE003B",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 20,
 "right": "15%",
 "children": [
  "this.IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "horizontalAlign": "right",
 "minHeight": 1,
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "80%",
 "contentOpaque": false,
 "minWidth": 1,
 "scrollBarMargin": 2,
 "layout": "vertical",
 "gap": 10,
 "paddingTop": 20,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible"
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_2A193C4C_0D3B_DFF0_4161_A2CD128EF536",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "15%",
 "children": [
  "this.Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 0,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "center",
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "10%",
 "contentOpaque": false,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 25,
 "gap": 10,
 "shadowVerticalLength": 0,
 "layout": "vertical",
 "paddingTop": 0,
 "shadowOpacity": 0.3,
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "visible",
 "data": {
  "name": "Global"
 },
 "propagateClick": false
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_06C5DBA5_1140_A63F_41AD_1D83A33F1255",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "right": "15%",
 "children": [
  "this.ViewerAreaLabeled_F616E7F4_F8EF_6BFB_41E4_119E6C344B9E"
 ],
 "shadowColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "shadowHorizontalLength": 0,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "left",
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "10%",
 "contentOpaque": false,
 "minWidth": 1,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarMargin": 2,
 "shadowBlurRadius": 25,
 "gap": 0,
 "shadowVerticalLength": 0,
 "layout": "horizontal",
 "paddingTop": 0,
 "shadowOpacity": 0.3,
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "Container",
 "overflow": "scroll",
 "data": {
  "name": "Global"
 },
 "propagateClick": false
},
{
 "propagateClick": false,
 "scrollBarWidth": 10,
 "id": "Container_06C43BA5_1140_A63F_41A1_96DC8F4CAD2F",
 "left": "15%",
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 20,
 "right": "15%",
 "children": [
  "this.IconButton_06C40BA5_1140_A63F_41AC_FA560325FD81"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "horizontalAlign": "right",
 "minHeight": 1,
 "verticalAlign": "top",
 "top": "10%",
 "scrollBarOpacity": 0.5,
 "bottom": "80%",
 "contentOpaque": false,
 "minWidth": 1,
 "scrollBarMargin": 2,
 "layout": "vertical",
 "gap": 10,
 "paddingTop": 20,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "Container X global"
 },
 "overflow": "visible"
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C4DA82C4_E79A_442C_41B5_9D5793A83584",
 "levels": [
  {
   "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 22,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F87402A6_E796_C46C_41D8_C8FC59B22F1B",
 "levels": [
  {
   "url": "media/panorama_B23C076C_A205_1804_41D2_538D3D707E06_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1000,
   "height": 1500
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C5B13D15_E79E_3C2F_41CA_0E42A5A2B67E",
 "levels": [
  {
   "url": "media/panorama_B244E9DE_A207_2804_41CB_B4E326521BEB_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_CC29E102_E7AA_4424_41DA_0F2677997BD0",
 "levels": [
  {
   "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_CC298102_E7AA_4424_41BD_548287D2E180",
 "levels": [
  {
   "url": "media/panorama_B2450EDB_A207_E80C_41E3_04A3F78CF87C_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B14E45A_A205_180C_41D7_CB60F169F67A",
 "levels": [
  {
   "url": "media/panorama_B23F8790_A207_381C_418A_3897B760D4B0_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C0E75C73_E796_DCEB_41CD_B88622565052",
 "levels": [
  {
   "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C0E4CC73_E796_DCEB_41C2_BA72B0B23B0C",
 "levels": [
  {
   "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 22,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C0E41C73_E796_DCEB_41B5_2058BD209E12",
 "levels": [
  {
   "url": "media/panorama_B2462116_A207_3804_41DC_0D486FEED24E_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1000,
   "height": 420
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C7ECDC95_EEF3_0FC5_41D9_CCC4676109B3",
 "levels": [
  {
   "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_4_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E6A97050_F8EE_E43B_41D2_C69EA7D41F58",
 "levels": [
  {
   "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_6_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E6A9F051_F8EE_E43D_41C9_F9DD6BFABC33",
 "levels": [
  {
   "url": "media/panorama_B23CE99D_A207_6804_41CE_B029CBD3C053_0_HS_8_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B1AB456_A205_1804_41D9_D09D0871ADAB",
 "levels": [
  {
   "url": "media/panorama_B2415637_A205_1803_41E3_3257383F7728_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 420
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C7F74FC3_E7EA_DC2B_41C4_F6D63C0279A1",
 "levels": [
  {
   "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C7F0EFC3_E7EA_DC2B_41CE_1BDCF617D553",
 "levels": [
  {
   "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C62FE1B8_E7EA_4465_41E0_D35390B751BE",
 "levels": [
  {
   "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E6BD9049_F8EE_E42D_41E0_91DAE2AD41D4",
 "levels": [
  {
   "url": "media/panorama_B23C42CA_A205_380D_41E0_E50AC6A7F5CE_0_HS_8_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B192453_A205_1803_41BD_17E2DED157C7",
 "levels": [
  {
   "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B186453_A205_1803_41DD_6D37B0AC1E79",
 "levels": [
  {
   "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B180453_A205_1803_41BB_207E5481DE9C",
 "levels": [
  {
   "url": "media/panorama_B306B14E_A205_1804_41E1_5A99D337EB63_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 420
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_CF0CA761_E799_CCE7_41E1_1F6A239A78AA",
 "levels": [
  {
   "url": "media/panorama_B24D4479_A207_180C_41D0_6032F439863E_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C56D8350_E79E_4424_4181_5E3C5780E1EB",
 "levels": [
  {
   "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 22,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C56D4351_E79E_4424_41E1_1721A8C97DA7",
 "levels": [
  {
   "url": "media/panorama_B23F9B34_A207_6804_41D4_F82DFD4C19A8_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 1000,
   "height": 420
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_FD0CFD5E_E009_7BC0_41E4_F97C4C73B934",
 "levels": [
  {
   "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C0E65C72_E796_DCE5_41B1_E2E4E9C16473",
 "levels": [
  {
   "url": "media/panorama_B23FA49A_A207_180C_41C8_67F0ADE92773_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C461831F_E79E_445B_41E9_39E185D6F00B",
 "levels": [
  {
   "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C4606320_E79E_4465_41B7_259C16556041",
 "levels": [
  {
   "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C4602320_E79E_4465_41E6_160D1FF5B386",
 "levels": [
  {
   "url": "media/panorama_B2408419_A205_380C_41DE_2316E8BCC36C_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B15A457_A205_1804_41CB_3F302EE4DC28",
 "levels": [
  {
   "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 780
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C4CF8A7F_E7F6_44DC_41E4_E139B0835158",
 "levels": [
  {
   "url": "media/panorama_B23C5B98_A204_E80C_41C5_EA58FC1ADF9F_0_HS_5_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C28E5D49_E7AA_3C24_41A0_1F8A2562C6EC",
 "levels": [
  {
   "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_96E24410_A20B_381C_41D2_09F7DC805691",
 "levels": [
  {
   "url": "media/panorama_B23CB99D_A207_2804_41E0_CF0ADFAB3178_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C2485FEB_E7FE_DBE4_4194_50117B994B48",
 "levels": [
  {
   "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_4_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F7B2F19D_EE31_19C5_41E0_AAD2304537F1",
 "levels": [
  {
   "url": "media/panorama_B248CF12_A205_281C_41D3_DA122CA9F306_0_HS_6_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B182454_A205_1805_41CD_7BDC5EED9EBE",
 "levels": [
  {
   "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 22,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B1BF454_A205_1805_41C4_9D94244CA223",
 "levels": [
  {
   "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 1000,
   "height": 1500
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_FCED004C_E4BE_C43D_41DE_97E9E5F02230",
 "levels": [
  {
   "url": "media/panorama_B23F4E3F_A205_E804_41AB_495035EC8DAC_0_HS_4_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B1AD456_A205_1804_41CB_4B08D39DF9DB",
 "levels": [
  {
   "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C26B52C1_E7EA_C424_41E0_CCB449099490",
 "levels": [
  {
   "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C26AE2C1_E7EA_C424_41C2_9F1E06E0FDF4",
 "levels": [
  {
   "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C26A02C1_E7EA_C424_41E7_CB097CDE6BEC",
 "levels": [
  {
   "url": "media/panorama_B24ACD21_A205_683C_41E0_814E0FA9686B_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_CC279101_E7AA_4424_41D2_860592E4E1CD",
 "levels": [
  {
   "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_CC273101_E7AA_4424_41E6_998E4E93A4D1",
 "levels": [
  {
   "url": "media/panorama_B23F91E9_A207_F80F_41A6_480D6F52A706_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_8B17C459_A205_180C_41B1_912C844B6D52",
 "levels": [
  {
   "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C56DF350_E79E_4424_41DB_8F0C804B8C19",
 "levels": [
  {
   "url": "media/panorama_B2425D36_A207_6804_41D0_FBE91881AE20_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C28D5D48_E7AA_3C24_41E8_DBAE6674F7DF",
 "levels": [
  {
   "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C28D1D48_E7AA_3C24_419B_D60D00562CE0",
 "levels": [
  {
   "url": "media/panorama_B23C9C17_A207_2803_41B4_F6DCD7E48E6F_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C32FBD57_E7EE_3C2C_41E9_8B1D60E5CB3E",
 "levels": [
  {
   "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 22,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C5EA7A2A_E7E9_C465_41D5_6C24A45DA766",
 "levels": [
  {
   "url": "media/panorama_B24AD804_A204_E804_41BA_A341C831882D_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1000,
   "height": 420
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_96E3A411_A20B_381C_41BD_630966889A05",
 "levels": [
  {
   "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E72523E1_E9CD_F36C_41D3_7F8DE9E0FCFC",
 "levels": [
  {
   "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E726B3E1_E9CD_F36C_41E4_22E46F7BFB2C",
 "levels": [
  {
   "url": "media/panorama_898A1349_A207_180F_41AA_D8DE1B48C20A_0_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F7393BFA_EE77_094F_41D5_F668833959F9",
 "levels": [
  {
   "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C26CB2C2_E7EA_C424_41E9_E8E2D95930ED",
 "levels": [
  {
   "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F7385BFA_EE77_094F_41D1_C9D1533BFE5F",
 "levels": [
  {
   "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_4_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_E6C03048_F8EE_E42B_41CB_A8C16DCD27BF",
 "levels": [
  {
   "url": "media/panorama_B23CC998_A205_680C_41E2_17008DAD1429_0_HS_6_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C1A461B8_E799_C465_41E9_41EF707263C6",
 "levels": [
  {
   "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C56C3350_E79E_4424_41DF_71ED15354C41",
 "levels": [
  {
   "url": "media/panorama_B23FDE7F_A207_2804_41CA_DD3A4EF554B2_0_HS_4_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F877C2A5_E796_C46C_41E5_D3CD2F5D6141",
 "levels": [
  {
   "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_F87722A5_E796_C46C_41C3_733E535ABAA4",
 "levels": [
  {
   "url": "media/panorama_B2415AC0_A205_E87C_41CB_D98931E9456A_0_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ]
},
{
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "frameCount": 24,
 "frameDuration": 41,
 "colCount": 4,
 "id": "AnimatedImageResource_C4FD23A1_E79A_4464_41E1_147244D144B1",
 "levels": [
  {
   "url": "media/panorama_B23C30BE_A205_1804_41D7_56158FFAA4B0_0_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ]
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "backgroundColorRatios": [
  0
 ],
 "arrowColor": "#FFFFFF",
 "id": "DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09",
 "popUpBackgroundColor": "#006600",
 "pressedBackgroundColor": [
  "#006600"
 ],
 "popUpShadowHorizontalLength": -2,
 "paddingLeft": 15,
 "rollOverBackgroundColorRatios": [
  0.01
 ],
 "popUpFontColor": "#FFFFFF",
 "paddingRight": 15,
 "selectedPopUpBackgroundColor": "#003300",
 "fontColor": "#FFFFFF",
 "width": 125,
 "shadowHorizontalLength": -2,
 "shadowColor": "#000000",
 "borderSize": 0,
 "popUpBackgroundOpacity": 1,
 "rollOverPopUpBackgroundColor": "#003300",
 "popUpShadow": true,
 "minHeight": 1,
 "popUpGap": 2,
 "backgroundColorDirection": "vertical",
 "popUpPaddingBottom": 10,
 "playList": "this.DropDown_057B3A27_3AA3_A1F2_41C0_6BB995D79A09_playlist",
 "pressedBackgroundColorRatios": [
  0
 ],
 "data": {
  "name": "DropDown 5"
 },
 "height": 60,
 "popUpPaddingTop": 10,
 "minWidth": 1,
 "fontSize": 12,
 "label": "KAMPUS 1",
 "shadowVerticalLength": 2,
 "shadowBlurRadius": 6,
 "gap": 0,
 "backgroundColor": [
  "#006600"
 ],
 "popUpShadowBlurRadius": 6,
 "fontStyle": "normal",
 "popUpBorderRadius": 0,
 "popUpShadowVerticalLength": 2,
 "popUpShadowOpacity": 0.2,
 "paddingTop": 0,
 "shadowOpacity": 0.2,
 "rollOverBackgroundColor": [
  "#003300"
 ],
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "popUpPaddingLeft": 15,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "DropDown",
 "fontWeight": "bold",
 "arrowBeforeLabel": false,
 "popUpShadowColor": "#000000",
 "popUpShadowSpread": 1,
 "propagateClick": false
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "backgroundColorRatios": [
  0
 ],
 "arrowColor": "#FFFFFF",
 "id": "DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE",
 "popUpBackgroundColor": "#006600",
 "pressedBackgroundColor": [
  "#006600"
 ],
 "popUpShadowHorizontalLength": -2,
 "paddingLeft": 15,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "popUpFontColor": "#FFFFFF",
 "paddingRight": 15,
 "selectedPopUpBackgroundColor": "#003300",
 "fontColor": "#FFFFFF",
 "width": 128,
 "shadowHorizontalLength": -2,
 "shadowColor": "#000000",
 "borderSize": 0,
 "popUpBackgroundOpacity": 1,
 "rollOverPopUpBackgroundColor": "#006600",
 "popUpShadow": true,
 "minHeight": 1,
 "popUpGap": 2,
 "backgroundColorDirection": "vertical",
 "popUpPaddingBottom": 10,
 "playList": "this.DropDown_05784A29_3AA3_A1FE_41B1_E2305F2F53BE_playlist",
 "pressedBackgroundColorRatios": [
  0
 ],
 "data": {
  "name": "DropDown 6"
 },
 "minWidth": 1,
 "popUpPaddingTop": 10,
 "fontSize": 12,
 "label": "KAMPUS 2",
 "shadowVerticalLength": 2,
 "backgroundColor": [
  "#006600"
 ],
 "shadowBlurRadius": 6,
 "gap": 0,
 "height": "100%",
 "popUpShadowBlurRadius": 6,
 "fontStyle": "normal",
 "popUpBorderRadius": 0,
 "popUpShadowVerticalLength": 2,
 "popUpShadowOpacity": 0.2,
 "paddingTop": 0,
 "shadowOpacity": 0.2,
 "rollOverBackgroundColor": [
  "#003300"
 ],
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "popUpPaddingLeft": 15,
 "shadowSpread": 1,
 "borderRadius": 0,
 "class": "DropDown",
 "fontWeight": "bold",
 "arrowBeforeLabel": false,
 "popUpShadowColor": "#000000",
 "popUpShadowSpread": 1,
 "propagateClick": false
},
{
 "textDecoration": "none",
 "fontFamily": "Arial",
 "backgroundColorRatios": [
  0
 ],
 "id": "Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89",
 "paddingLeft": 0,
 "rollOverBackgroundColorRatios": [
  0
 ],
 "data": {
  "name": "Button Settings"
 },
 "paddingRight": 0,
 "fontColor": "#FFFFFF",
 "width": 65,
 "shadowHorizontalLength": -2,
 "shadowColor": "#000000",
 "borderSize": 0,
 "iconHeight": 17,
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "borderColor": "#000000",
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "height": 60,
 "fontWeight": "normal",
 "mode": "toggle",
 "minWidth": 1,
 "fontSize": 12,
 "shadowVerticalLength": 2,
 "shadowBlurRadius": 6,
 "gap": 5,
 "rollOverBackgroundOpacity": 1,
 "backgroundColor": [
  "#006600"
 ],
 "click": "if(!this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4.get('visible')){ this.setComponentVisibility(this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4, true, 0, null, null, false) } else { this.setComponentVisibility(this.Container_0A760F11_3BA1_BFAE_41CD_32268FCAF8B4, false, 0, null, null, false) }",
 "fontStyle": "normal",
 "layout": "horizontal",
 "paddingTop": 0,
 "shadowOpacity": 0.2,
 "rollOverBackgroundColor": [
  "#003300"
 ],
 "shadow": true,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "shadowSpread": 1,
 "borderRadius": 0,
 "pressedIconURL": "skin/Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89_pressed.png",
 "class": "Button",
 "iconWidth": 17,
 "cursor": "hand",
 "iconBeforeLabel": true,
 "iconURL": "skin/Button_4CC5476E_5ABB_CC4E_41D1_A04ABE17DA89.png",
 "propagateClick": false
},
{
 "maxHeight": 774,
 "propagateClick": false,
 "id": "Image_EA2A0536_F8F5_6C67_41E7_F559E023A49C",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "url": "skin/Image_EA2A0536_F8F5_6C67_41E7_F559E023A49C.png",
 "minHeight": 1,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "width": "100%",
 "minWidth": 1,
 "height": "100%",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "borderRadius": 0,
 "class": "Image",
 "data": {
  "name": "Image4326"
 },
 "maxWidth": 1549
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_062A8830_1140_E215_419D_3439F16CCB3E",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E.jpg",
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_062AB830_1140_E215_41AF_6C9D65345420, false, 0, null, null, false)",
 "height": "75%",
 "width": "25%",
 "rollOverIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_rollover.jpg",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_062A8830_1140_E215_419D_3439F16CCB3E_pressed.jpg",
 "class": "IconButton",
 "data": {
  "name": "X"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
 "propagateClick": false,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "children": [
  "this.IconButton_38922473_0C06_2593_4199_C585853A1AB3"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "minWidth": 1,
 "horizontalAlign": "left",
 "width": "100%",
 "gap": 10,
 "layout": "absolute",
 "height": 140,
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.3,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "header"
 },
 "overflow": "scroll"
},
{
 "itemThumbnailWidth": 220,
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0",
 "left": 0,
 "paddingLeft": 70,
 "scrollBarColor": "#006600",
 "horizontalAlign": "center",
 "itemLabelFontStyle": "normal",
 "itemLabelHorizontalAlign": "center",
 "itemMode": "normal",
 "scrollBarVisible": "rollOver",
 "rollOverItemThumbnailShadowColor": "#006600",
 "scrollBarOpacity": 0.5,
 "itemPaddingRight": 3,
 "itemMaxHeight": 1000,
 "itemThumbnailOpacity": 1,
 "minHeight": 1,
 "verticalAlign": "middle",
 "width": "100%",
 "selectedItemThumbnailShadowBlurRadius": 16,
 "itemBorderRadius": 0,
 "itemLabelFontFamily": "Montserrat",
 "minWidth": 1,
 "itemPaddingLeft": 3,
 "itemMaxWidth": 1000,
 "itemHorizontalAlign": "center",
 "itemLabelPosition": "bottom",
 "height": "90.681%",
 "rollOverItemThumbnailShadowBlurRadius": 0,
 "rollOverItemThumbnailShadowHorizontalLength": 8,
 "selectedItemLabelFontColor": "#006600",
 "itemOpacity": 1,
 "itemBackgroundOpacity": 0,
 "rollOverItemThumbnailShadowVerticalLength": 0,
 "backgroundOpacity": 0,
 "shadow": false,
 "class": "ThumbnailGrid",
 "itemBackgroundColor": [],
 "itemPaddingTop": 3,
 "itemBackgroundColorRatios": [],
 "itemThumbnailBorderRadius": 0,
 "propagateClick": false,
 "itemWidth": 220,
 "selectedItemThumbnailShadowHorizontalLength": 0,
 "selectedItemThumbnailShadow": true,
 "paddingRight": 70,
 "itemMinHeight": 50,
 "selectedItemThumbnailShadowVerticalLength": 0,
 "borderSize": 0,
 "selectedItemLabelFontWeight": "bold",
 "itemLabelFontWeight": "normal",
 "itemLabelTextDecoration": "none",
 "rollOverItemLabelFontColor": "#006600",
 "rollOverItemThumbnailShadow": true,
 "playList": "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "bottom": -0.2,
 "itemLabelFontSize": 13,
 "itemMinWidth": 50,
 "scrollBarMargin": 2,
 "itemVerticalAlign": "top",
 "itemLabelFontColor": "#666666",
 "itemThumbnailScaleMode": "fit_outside",
 "itemHeight": 160,
 "gap": 26,
 "itemBackgroundColorDirection": "vertical",
 "itemThumbnailHeight": 125,
 "paddingTop": 10,
 "itemThumbnailShadow": false,
 "paddingBottom": 70,
 "borderRadius": 5,
 "itemPaddingBottom": 3,
 "data": {
  "name": "ThumbnailList"
 },
 "itemLabelGap": 7,
 "scrollBarWidth": 10
},
{
 "backgroundColorRatios": [
  0
 ],
 "id": "WebFrame_22F9EEFF_0C1A_2293_4165_411D4444EFEA",
 "propagateClick": false,
 "paddingLeft": 0,
 "paddingRight": 0,
 "borderSize": 0,
 "url": "https://maps.google.com/maps?output=embed&center=-7.3132269,107.7904453&z=17&q=SMK+Nurull+Mutaqin+Cisurupan",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "scrollEnabled": true,
 "width": "100%",
 "minWidth": 1,
 "insetBorder": false,
 "backgroundColor": [
  "#FFFFFF"
 ],
 "height": "100%",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "class": "WebFrame",
 "data": {
  "name": "WebFrame48191"
 }
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF",
 "paddingRight": 0,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "horizontalAlign": "center",
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF.jpg",
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_221B1648_0C06_E5FD_417F_E6FCCCB4A6D7, false, 0, null, null, false)",
 "height": "75%",
 "width": "25%",
 "rollOverIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_rollover.jpg",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_221B2648_0C06_E5FD_41A6_F9E27CDB95AF_pressed.jpg",
 "class": "IconButton",
 "data": {
  "name": "X"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "backgroundColorRatios": [
  0,
  1
 ],
 "scrollBarWidth": 10,
 "id": "Container_2A19EC4C_0D3B_DFF0_414D_37145C22C5BC",
 "propagateClick": false,
 "paddingLeft": 0,
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "children": [
  "this.ViewerAreaLabeled_2A198C4C_0D3B_DFF0_419F_C9A785406D9C",
  "this.IconButton_2A19BC4C_0D3B_DFF0_419F_D0DCB12FF482",
  "this.IconButton_2A19AC4C_0D3B_DFF0_4181_A2C230C2E510",
  "this.IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1"
 ],
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "minHeight": 1,
 "backgroundColorDirection": "vertical",
 "verticalAlign": "top",
 "scrollBarOpacity": 0.5,
 "scrollBarMargin": 2,
 "contentOpaque": false,
 "minWidth": 1,
 "horizontalAlign": "left",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "width": "100%",
 "gap": 10,
 "layout": "absolute",
 "height": "100%",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0.3,
 "borderRadius": 0,
 "class": "Container",
 "data": {
  "name": "Container photo"
 },
 "overflow": "visible"
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_38922473_0C06_2593_4199_C585853A1AB3",
 "paddingRight": 0,
 "right": 20,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "horizontalAlign": "right",
 "verticalAlign": "top",
 "iconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3.jpg",
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "height": "36.14%",
 "width": "100%",
 "top": 20,
 "rollOverIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_rollover.jpg",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_pressed.jpg",
 "class": "IconButton",
 "data": {
  "name": "IconButton X"
 },
 "cursor": "hand",
 "maxWidth": 60
},
{
 "transparencyActive": false,
 "maxHeight": 60,
 "propagateClick": false,
 "id": "IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1",
 "paddingRight": 0,
 "right": 20,
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 50,
 "horizontalAlign": "right",
 "verticalAlign": "top",
 "iconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1.jpg",
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_2A1A5C4D_0D3B_DFF0_41A9_8FC811D03C8E, false, 0, null, null, false)",
 "height": "10%",
 "width": "10%",
 "top": 20,
 "rollOverIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_rollover.jpg",
 "paddingTop": 0,
 "shadow": false,
 "paddingBottom": 0,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "pressedIconURL": "skin/IconButton_2A19CC4C_0D3B_DFF0_41AA_D2AC34177CF1_pressed.jpg",
 "class": "IconButton",
 "data": {
  "name": "IconButton X"
 },
 "cursor": "hand",
 "maxWidth": 60
}],
 "width": "100%"
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
