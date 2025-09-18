$(document).ready(function(){

    // Load users initially
    loadUsers();

    // Add User with AJAX
    $("#userForm").submit(function(e){
        e.preventDefault();

        $.ajax({
            url: "add_user.php",
            type: "POST",
            data: $(this).serialize(),
            success: function(response){
                alert(response);
                $("#userForm")[0].reset();
                loadUsers(); // reload user list
            }
        });
    });

    // Delete User (event delegation)
    $(document).on("click", ".deleteBtn", function(){
        var id = $(this).data("id");

        if(confirm("Are you sure to delete?")){
            $.ajax({
                url: "delete_user.php",
                type: "POST",
                data: { id: id },
                success: function(response){
                    alert(response);
                    loadUsers(); // reload user list
                }
            });
        }
    });

    // Function to load users
    function loadUsers(){
        $.ajax({
            url: "fetch_users.php",
            type: "GET",
            success: function(data){
                $("#userTable").html(data);
            }
        });
    }

});
