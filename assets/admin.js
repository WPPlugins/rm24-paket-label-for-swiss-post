/* RM24 Paket-Label for Swiss Post – start position and print button */
( function () {
	'use strict';
	var cfg = window.RM24SPL || {};

	function buildGrid( box ) {
		var sel = box.querySelector( '.rm24-spl-sheet' );
		var grid = box.querySelector( '.rm24-spl-grid' );
		var input = box.querySelector( '.rm24-spl-start' );
		if ( ! sel || ! grid || ! input ) {
			return;
		}
		var opt = sel.options[ sel.selectedIndex ];
		var cols = parseInt( opt.getAttribute( 'data-cols' ), 10 ) || 2;
		var rows = parseInt( opt.getAttribute( 'data-rows' ), 10 ) || 4;
		var current = Math.min( parseInt( input.value, 10 ) || 1, cols * rows );
		grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
		grid.setAttribute( 'data-rows', rows );
		grid.innerHTML = '';
		for ( var i = 1; i <= cols * rows; i++ ) {
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.textContent = i;
			b.setAttribute( 'role', 'radio' );
			b.setAttribute( 'aria-checked', i === current ? 'true' : 'false' );
			b.className = 'rm24-spl-cell' + ( i < current ? ' is-used' : '' ) + ( i === current ? ' is-start' : '' );
			b.setAttribute( 'data-pos', i );
			grid.appendChild( b );
		}
		input.value = current;
	}

	document.querySelectorAll( '.rm24-spl-print' ).forEach( function ( box ) {
		buildGrid( box );
		box.addEventListener( 'change', function ( e ) {
			if ( e.target.classList.contains( 'rm24-spl-sheet' ) ) {
				box.querySelector( '.rm24-spl-start' ).value = 1;
				buildGrid( box );
			}
		} );
		box.addEventListener( 'click', function ( e ) {
			var cell = e.target.closest( '.rm24-spl-cell' );
			if ( cell ) {
				box.querySelector( '.rm24-spl-start' ).value = cell.getAttribute( 'data-pos' );
				buildGrid( box );
				return;
			}
			if ( e.target.closest( '.rm24-spl-go' ) ) {
				var params = new URLSearchParams();
				params.set( 'action', 'rm24_spl_print' );
				params.set( '_wpnonce', cfg.nonce );
				params.set( 'orders', box.getAttribute( 'data-orders' ) );
				box.querySelectorAll( 'input[name], select[name]' ).forEach( function ( el ) {
					if ( ( 'checkbox' === el.type || 'radio' === el.type ) && ! el.checked ) {
						return;
					}
					if ( 0 === el.name.indexOf( 'rm24_spl_' ) || 'sheet' === el.name || 'start' === el.name ) {
						params.set( el.name, el.value );
					}
				} );
				window.open( cfg.printUrl + '?' + params.toString(), '_blank' );
			}
		} );
	} );
}() );
