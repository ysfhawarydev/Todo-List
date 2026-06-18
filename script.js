let list = [] ;

function add(  ) {
    let task = document.getElementById( 'task' ).value ;

    if ( task === '' )
        alert( 'Please enter your task!' )

    tasks = {
        task : task
    } ;

    list.push( tasks ) ;
    display(  ) ;
    document.getElementById( 'task' ).value = '' ;
}

function display(  ) {
    let output = '' ;

    for( let i = 0 ; i < list.length ; i++ ) {
        output += `
        <p class="style-p">Task${ i + 1 } : ${ list[ i ].task }</p>
        <button class="style-button" onclick="deleteList(${i})">Delete</button>
        `
    }

    document.getElementById( 'output' ).innerHTML = output ;
}

function deleteList( index ) {
    list.splice( index , 1 ) ;
    display(  ) ;
}