# Group

A group is a collection of users. Users can inherit a group's role permissions by joining it. Groups also make it easier to grant permissions to multiple users at once and manage those users and their permissions.

## Use cases

When a user's permissions change, move the user to the appropriate group without affecting other users.

When a group's permissions change, update its role permissions to apply the changes to all group members.

## Create group

Prerequisite: Admin or IAM Owner.

1. The administrator opens __Access Control__ > __Groups__ and clicks __Create a group__ in the upper-right corner of the group list.

    ![group button](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group00.png)

2. Fill in the group information on the __Create group__ page.

    ![fill](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group01.png)

3. Click __OK__ to create the group. You will return to the group list, where the new group appears in the first row.

## Add permissions to a group

Prerequisite: The group already exists.

1. In the group list, the administrator clicks __┇__ -> __Add permissions__ next to a group.

    ![add permissions](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group02.png)

2. On the __Add permissions__ page, select the required role permissions. You can select more than one.

    ![button](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group03.png)

3. Click __OK__ to grant the selected permissions. You will be returned automatically to the group list; click a group to view its granted permissions.

    ![view](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group04.png)

## Add users to a group

1. In the group list, the administrator clicks __┇__ -> __Add Members__ next to a group.

    ![members](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group05.png)

2. On the __Add Group Members__ page, select the users to add (you can select more than one). If no users are available, click __Create a new user__ to create one. Then return to this page and click the refresh icon to display the newly created user.

    ![new user](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/group06.png)

3. Click __OK__ to add the selected users to the group.

!!! note

    Group members inherit the group's permissions. You can view the members in the group details.

## Delete group

Note: Deleting a group will not delete the users in the group, but the users in the group will no longer be able to inherit the permissions of the group

1. In the group list, the administrator clicks __┇__ -> __Delete__ next to a group.

    ![delete](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/deletegroup01.png)

2. Click __Delete__ to delete the group.

    ![confirm](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/deletegroup02.png)

3. After returning to the group list, a success message appears at the top of the screen.

    ![success](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/ghippo/images/deletegroup03.png)

!!! note

    Deleting a group will not delete the users in the group, but the users in the group will no longer be able to inherit the permissions from the group.
